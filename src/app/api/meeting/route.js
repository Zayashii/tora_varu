import { NextResponse } from 'next/server';
import { ensureSchema, hasDb, sql } from '../../../lib/tv/db';
import { SlotTaken, addToCalendar, resolveSlot } from '../../../lib/tv/availability';
import { ubParts } from '../../../lib/tv/gcal';

// /contact хуудасны "Уулзалт товлох" маягтын хүсэлтийг хүлээн авна.
//
// 1) Имэйл: MEETING_EMAIL_TO жагсаалтын хаяг руу Resend (https://resend.com)
//    үйлчилгээгээр илгээнэ. RESEND_API_KEY, MEETING_EMAIL_FROM шаардлагатай.
// 2) Өгөгдлийн сан: DATABASE_URL (Neon) тохируулсан бол хүсэлтийг хадгалж,
//    сонгосон сул цагийг (slotId) захиална. Админ хэсэгт (/admin) харагдана.
// 3) Webhook (заавал биш): MEETING_WEBHOOK_URL тохируулсан бол JSON-оор давхар
//    дамжуулна (Make/Zapier, Google Sheets гэх мэт).
//
// Аль нь ч тохируулагдаагүй эсвэл бүгд амжилтгүй бол алдаа буцааж, маягт
// хэрэглэгчид имэйл, утсаар холбогдох сонголт харуулна — хүсэлт чимээгүй
// алга болохгүй.

export const dynamic = 'force-dynamic';

const DEFAULT_TO = ['munkhzaya@toravaru.mn', 'baldandorj.v@gmail.com'];

const clean = (v, max = 500) => String(v ?? '').trim().slice(0, max);

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function recipients() {
  const list = (process.env.MEETING_EMAIL_TO || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return list.length ? list : DEFAULT_TO;
}

function buildEmail(data) {
  const who = data.kind === 'person' ? 'Хувь хүн' : 'Байгууллага';
  const rows = [
    ['Төрөл', who],
    [data.kind === 'person' ? 'Овог, нэр' : 'Байгууллагын нэр', data.name],
    ['Регистрийн дугаар', data.regno || '—'],
    ['Утас', data.phone],
    ['Имэйл', data.email],
    ['Сонирхож буй үйлчилгээ', data.service || '—'],
    ['Сонгосон цаг', data.slotLabel || 'Сонгоогүй — холбогдож тохирно'],
    ['Асуудал, зорилго', data.message || '—'],
    ['Илгээсэн', new Date(data.submittedAt).toLocaleString('mn-MN', { timeZone: 'Asia/Ulaanbaatar' })],
  ];

  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#0d1b2a">
<h2 style="margin:0 0 16px;font-size:20px">Шинэ уулзалтын хүсэлт</h2>
<table style="border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#586477;vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(String(v))}</td></tr>`
    )
    .join('')}</table>
<p style="margin:20px 0 0;color:#586477;font-size:13px">toravaru.mn сайтын "Уулзалт товлох" маягтаас ирсэн. Энэ имэйлд хариулахад хүсэлт гаргагч руу очно.</p>
</div>`;

  return {
    subject: `Уулзалтын хүсэлт: ${data.name}${data.slotLabel ? ` · ${data.slotLabel}` : ''}${data.service ? ` · ${data.service}` : ''}`,
    text,
    html,
  };
}

async function sendEmail(data) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return 'skipped';

  const { subject, text, html } = buildEmail(data);
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.MEETING_EMAIL_FROM || 'Тора Вару сайт <noreply@toravaru.mn>',
      to: recipients(),
      reply_to: data.email,
      subject,
      text,
      html,
    }),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`resend ${res.status}: ${await res.text()}`);
  return 'sent';
}

async function sendWebhook(data) {
  const target = process.env.MEETING_WEBHOOK_URL;
  if (!target) return 'skipped';

  const res = await fetch(target, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`webhook ${res.status}`);
  return 'sent';
}

// Хүсэлтийг хадгалж, цаг сонгосон бол тэр цагийг захиална (гараар нэмсэн
// эсвэл Google Calendar-ийн автомат цаг). Цаг боломжгүй бол SlotTaken шиднэ.
async function saveToDb(data, slotId) {
  if (!hasDb()) return 'skipped';
  await ensureSchema();
  const slot = slotId ? await resolveSlot(slotId) : null;

  let row;
  try {
    [row] = await sql(
      `INSERT INTO tv_meetings (kind, name, regno, phone, email, service, message, lang, status, slot_start, slot_minutes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, to_timestamp($10 / 1000.0), $11) RETURNING id`,
      [
        data.kind, data.name, data.regno, data.phone, data.email, data.service, data.message, data.lang,
        slot ? 'scheduled' : 'new', slot ? slot.start : null, slot ? slot.minutes : null,
      ]
    );
  } catch (e) {
    if (slot && /duplicate key|unique/i.test(String(e.message))) throw SlotTaken; // зэрэг захиалсан
    throw e;
  }
  const meetingId = row.id;

  if (slot && slot.manualId) {
    const claimed = await sql(
      'UPDATE tv_slots SET meeting_id = $1 WHERE id = $2 AND meeting_id IS NULL RETURNING id',
      [meetingId, slot.manualId]
    );
    if (!claimed.length) {
      await sql('DELETE FROM tv_meetings WHERE id = $1', [meetingId]);
      throw SlotTaken;
    }
    await sql('UPDATE tv_meetings SET slot_id = $1 WHERE id = $2', [slot.manualId, meetingId]);
  }

  if (slot) {
    const p = ubParts(slot.start);
    data.slot = { date: p.date, time: p.time, duration: slot.minutes };
    data.slotLabel = `${p.date} ${p.time} (${slot.minutes} мин)`;
    try {
      await addToCalendar(meetingId, data, slot.start, slot.minutes);
    } catch (e) {
      console.error('[meeting] calendar event failed', e);
    }
  }
  return 'sent';
}

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }

  const data = {
    kind: payload.kind === 'person' ? 'person' : 'company',
    regno: clean(payload.regno, 20),
    name: clean(payload.name, 120),
    phone: clean(payload.phone, 30),
    email: clean(payload.email, 120),
    service: clean(payload.service, 120),
    message: clean(payload.message, 2000),
    lang: payload.lang === 'en' ? 'en' : 'mn',
    submittedAt: new Date().toISOString(),
    source: 'toravaru.mn',
  };

  // Хувь хүнд регистрийн дугаар заавал биш
  const regnoMissing = data.kind === 'company' && !data.regno;
  if (!data.name || regnoMissing || !data.phone || !/^\S+@\S+\.\S+$/.test(data.email)) {
    return NextResponse.json({ ok: false, error: 'missing_fields' }, { status: 422 });
  }

  // Эхлээд сан руу хадгална (сонгосон цаг имэйлд орохын тулд)
  const slotId = payload.slotId ? String(payload.slotId).slice(0, 40) : null;
  let saved;
  try {
    saved = { status: 'fulfilled', value: await saveToDb(data, slotId) };
  } catch (e) {
    if (e === SlotTaken) return NextResponse.json({ ok: false, error: 'slot_taken' }, { status: 409 });
    saved = { status: 'rejected', reason: e };
  }

  const results = [saved, ...(await Promise.allSettled([sendEmail(data), sendWebhook(data)]))];
  results.forEach((r) => {
    if (r.status === 'rejected') console.error('[meeting] delivery failed:', r.reason);
  });

  const delivered = results.some((r) => r.status === 'fulfilled' && r.value === 'sent');
  if (delivered) return NextResponse.json({ ok: true, slot: data.slot || null });

  const configured = results.some((r) => r.status === 'rejected' || r.value === 'sent');
  return configured
    ? NextResponse.json({ ok: false, error: 'upstream_failed' }, { status: 502 })
    : NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 });
}
