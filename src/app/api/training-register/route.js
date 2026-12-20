import { NextResponse } from 'next/server';
import { ensureSchema, hasDb, sql } from '../../../lib/tv/db';
import { sendTeamEmail } from '../../../lib/tv/mail';
import { FORMATS, listTrainings } from '../../../lib/tv/trainings';

export const dynamic = 'force-dynamic';

// Үнэгүй сургалтын бүртгэл. Сургалтын өдөр сонгосон бол суудал хүрэлцэх эсэхийг
// шалгана; "өөр өдөр тохиролцох" бол training_id хоосон үлдэнэ.
const clean = (v, max = 300) => String(v ?? '').trim().slice(0, max);

export async function POST(request) {
  let p;
  try {
    p = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }
  if (p.website) return NextResponse.json({ ok: true }); // спам бот

  const data = {
    org: clean(p.org, 160),
    contact: clean(p.contact, 120),
    position: clean(p.position, 120),
    phone: clean(p.phone, 40),
    email: clean(p.email, 160),
    participants: Math.min(60, Math.max(1, Number.parseInt(p.participants, 10) || 1)),
    format: FORMATS[p.format] ? p.format : '',
    preferred: clean(p.preferred, 300),
    message: clean(p.message, 2000),
    lang: p.lang === 'en' ? 'en' : 'mn',
  };
  const trainingId = Number.parseInt(p.trainingId, 10) || null;
  if (!data.org || !data.contact || !data.phone || !/^\S+@\S+\.\S+$/.test(data.email)) {
    return NextResponse.json({ ok: false, error: 'missing_fields' }, { status: 422 });
  }
  if (!hasDb()) return NextResponse.json({ ok: false, error: 'no_database' }, { status: 503 });

  try {
    await ensureSchema();
    let session = null;
    if (trainingId) {
      session = (await listTrainings()).find((t) => t.id === trainingId);
      if (!session) return NextResponse.json({ ok: false, error: 'training_closed' }, { status: 409 });
      if (session.seatsLeft < data.participants) {
        return NextResponse.json({ ok: false, error: 'not_enough_seats', seatsLeft: session.seatsLeft }, { status: 409 });
      }
      data.format = session.format;
    }

    const [row] = await sql(
      `INSERT INTO tv_training_regs (training_id, org, contact, position, phone, email, participants, format, preferred, message, lang)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING id`,
      [trainingId, data.org, data.contact, data.position, data.phone, data.email, data.participants, data.format,
        data.preferred, data.message, data.lang]
    );

    const when = session
      ? `${session.date} ${session.time}–${session.endTime} · ${session.location || '—'}`
      : `Өөр өдөр тохиролцоно${data.preferred ? `: ${data.preferred}` : ''}`;
    try {
      await sendTeamEmail({
        subject: `Сургалтын бүртгэл: ${data.org} · ${data.participants} хүн${session ? ` · ${session.date}` : ''}`,
        title: 'Үнэгүй сургалтын шинэ бүртгэл',
        rows: [
          ['Байгууллага', data.org],
          ['Холбогдох хүн', `${data.contact}${data.position ? `, ${data.position}` : ''}`],
          ['Утас', data.phone],
          ['Имэйл', data.email],
          ['Оролцох хүн', data.participants],
          ['Хувилбар', data.format ? FORMATS[data.format].mn : 'Сонгоогүй'],
          ['Сургалтын өдөр', when],
          ['Хүлээлт, тайлбар', data.message || '—'],
        ],
        footer: 'toravaru.mn/training хуудаснаас ирсэн. Бүртгэлүүдийг toravaru.mn/admin → Сургалт хэсгээс харна.',
        replyTo: data.email,
      });
    } catch (e) {
      console.error('[training-register] email failed', e);
    }
    return NextResponse.json({ ok: true, id: Number(row.id), session: session ? { date: session.date, time: session.time } : null });
  } catch (e) {
    console.error('[training-register]', e);
    return NextResponse.json({ ok: false, error: 'db_error' }, { status: 500 });
  }
}
