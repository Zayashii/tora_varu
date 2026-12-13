import { ensureSchema, sql } from './db';
import { busyIntervals, createEvents, gcalReady, isWorkSlot, overlaps, ubParts, workSlots } from './gcal';

// Сул цагийн нэгдсэн тооцоо:
//   • админ гараар нэмсэн сул цагууд (tv_slots)                      → id "m:<дугаар>"
//   • Google Calendar холбогдсон бол ажлын цагийн автомат нүднүүд     → id "g:<эхлэх цаг, ms>"
// Хоёулангаас нь календарийн завгүй цаг болон аль хэдийн товлогдсон уулзалтуудыг хасна.

export const SlotTaken = new Error('slot_taken');

const MIN_LEAD_MS = 2 * 3600 * 1000; // одоогоос 2 цагийн дараахаас
const AUTO_DAYS = 21; // автомат цагийг 3 долоо хоног урагш
const MANUAL_DAYS = 45;

async function bookedIntervals(fromMs, toMs) {
  const rows = await sql(
    `SELECT (extract(epoch from slot_start) * 1000)::bigint AS s, COALESCE(slot_minutes, 60) AS m
       FROM tv_meetings
      WHERE slot_start IS NOT NULL AND status <> 'cancelled'
        AND slot_start > to_timestamp($1 / 1000.0) - interval '1 day' AND slot_start < to_timestamp($2 / 1000.0)`,
    [fromMs, toMs]
  );
  return rows.map((r) => ({ start: Number(r.s), end: Number(r.s) + Number(r.m) * 60000 }));
}

async function manualFree(fromMs, toMs) {
  const rows = await sql(
    `SELECT id, (extract(epoch from starts_at) * 1000)::bigint AS s, duration_min
       FROM tv_slots
      WHERE meeting_id IS NULL AND starts_at >= to_timestamp($1 / 1000.0) AND starts_at < to_timestamp($2 / 1000.0)
      ORDER BY starts_at`,
    [fromMs, toMs]
  );
  return rows.map((r) => ({ id: `m:${r.id}`, start: Number(r.s), end: Number(r.s) + Number(r.duration_min) * 60000 }));
}

const present = (slot) => {
  const p = ubParts(slot.start);
  return { id: slot.id, date: p.date, time: p.time, dow: p.dow, duration: Math.round((slot.end - slot.start) / 60000) };
};

/** "Уулзалт товлох" хуудсанд харуулах сул цагууд */
export async function availableSlots() {
  await ensureSchema();
  const from = Date.now() + MIN_LEAD_MS;
  const manualTo = Date.now() + MANUAL_DAYS * 86400000;
  const autoTo = Date.now() + AUTO_DAYS * 86400000;

  const [manual, booked] = await Promise.all([manualFree(from, manualTo), bookedIntervals(from, manualTo)]);

  let busy = booked;
  let auto = [];
  if (gcalReady()) {
    try {
      busy = busy.concat(await busyIntervals(from, manualTo));
      auto = workSlots(from, autoTo).map((s) => ({ ...s, id: `g:${s.start}` }));
    } catch (e) {
      // Календарь уншиж чадахгүй бол автомат цаг харуулахгүй, гараар нэмсэн цаг үлдэнэ
      console.error('[availability] gcal busy failed', e);
    }
  }

  const manualStarts = new Set(manual.map((s) => s.start));
  const all = [...manual, ...auto.filter((s) => !manualStarts.has(s.start))]
    .filter((s) => !overlaps(s.start, s.end, busy))
    .sort((a, b) => a.start - b.start)
    .slice(0, 120);
  return all.map(present);
}

/**
 * Захиалах гэж буй цагийг шалгана. { start, minutes, manualId|null } буцаана,
 * боломжгүй бол SlotTaken шиднэ.
 */
export async function resolveSlot(slotId) {
  const id = String(slotId || '');
  const now = Date.now();

  if (id.startsWith('g:')) {
    if (!gcalReady()) throw SlotTaken;
    const start = Number(id.slice(2));
    const minutes = isWorkSlot(start);
    if (!Number.isFinite(start) || !minutes || start < now + 30 * 60000 || start > now + (AUTO_DAYS + 1) * 86400000) {
      throw SlotTaken;
    }
    await assertCalendarFree(start, start + minutes * 60000);
    return { start, minutes, manualId: null };
  }

  const manualId = Number.parseInt(id.startsWith('m:') ? id.slice(2) : id, 10);
  if (!Number.isFinite(manualId)) throw SlotTaken;
  const [row] = await sql(
    `SELECT (extract(epoch from starts_at) * 1000)::bigint AS s, duration_min
       FROM tv_slots WHERE id = $1 AND meeting_id IS NULL AND starts_at > now()`,
    [manualId]
  );
  if (!row) throw SlotTaken;
  const start = Number(row.s);
  const minutes = Number(row.duration_min);
  await assertCalendarFree(start, start + minutes * 60000);
  return { start, minutes, manualId };
}

async function assertCalendarFree(start, end) {
  if (!gcalReady()) return;
  let busy;
  try {
    busy = await busyIntervals(start, end, { fresh: true });
  } catch (e) {
    // Календарь түр уншигдахгүй бол захиалгыг зогсоохгүй (сан дахь давхцлын хамгаалалт хэвээр)
    console.error('[availability] gcal check failed', e);
    return;
  }
  if (overlaps(start, end, busy)) throw SlotTaken;
}

/** Товлогдсон уулзалтыг календарт нэмж, үүссэн уулзалтуудын дугаарыг санд хадгална. */
export async function addToCalendar(meetingId, data, start, minutes) {
  if (!gcalReady()) return;
  const lines = [
    `${data.kind === 'person' ? 'Хувь хүн' : 'Байгууллага'}: ${data.name}${data.regno ? ` (РД ${data.regno})` : ''}`,
    `Утас: ${data.phone}`,
    `Имэйл: ${data.email}`,
    `Үйлчилгээ: ${data.service || '—'}`,
    '',
    data.message || '',
    '',
    'toravaru.mn сайтаар товлосон. Админ: https://www.toravaru.mn/admin',
  ];
  const events = await createEvents({
    start,
    end: start + minutes * 60000,
    summary: `Уулзалт: ${data.name}`,
    description: lines.join('\n'),
  });
  if (Object.keys(events).length) {
    await sql('UPDATE tv_meetings SET gcal_events = $1 WHERE id = $2', [JSON.stringify(events), meetingId]);
  }
}
