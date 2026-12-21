import { sql } from './db';
import { createEvents, deleteEvents, gcalReady, ubParts } from './gcal';

// Үнэгүй сургалт «Программаас өмнө бизнес процесс»: 4 цагийн (удирдлагын баг) ба
// 8 цагийн (удирдлага + IT баг, 1 цагийн үдийн цайтай) хоёр хувилбар.

export const FORMATS = {
  '4h': { minutes: 240, mn: '4 цагийн хувилбар', en: '4-hour format' },
  '8h': { minutes: 540, mn: '8 цагийн хувилбар', en: '8-hour format' }, // 480 мин + 60 мин үдийн цай
};

export const endOf = (startMs, format) => startMs + (FORMATS[format] || FORMATS['4h']).minutes * 60000;

const toMs = (v) => Number(v);

/** Ирээдүйн сургалтууд, үлдсэн суудалтай. includeAll=false бол зөвхөн бүртгэл нээлттэй. */
export async function listTrainings({ includeAll = false } = {}) {
  const rows = await sql(
    `SELECT t.id, (extract(epoch from t.starts_at) * 1000)::bigint AS s, t.format, t.location, t.seats, t.note, t.status,
            (t.gcal_events <> '') AS in_calendar,
            COALESCE((SELECT sum(r.participants) FROM tv_training_regs r
                       WHERE r.training_id = t.id AND r.status <> 'cancelled'), 0) AS taken,
            (SELECT count(*) FROM tv_training_regs r WHERE r.training_id = t.id AND r.status <> 'cancelled') AS regs
       FROM tv_trainings t
      WHERE ${includeAll ? "t.starts_at > now() - interval '60 days'" : "t.status = 'open' AND t.starts_at > now() + interval '12 hours'"}
      ORDER BY t.starts_at
      LIMIT 200`
  );
  return rows.map((r) => {
    const start = toMs(r.s);
    const p = ubParts(start);
    const e = ubParts(endOf(start, r.format));
    const seats = Number(r.seats);
    const taken = Number(r.taken);
    return {
      id: Number(r.id),
      date: p.date,
      time: p.time,
      endTime: e.time,
      dow: p.dow,
      format: r.format,
      location: r.location,
      note: r.note,
      status: r.status,
      seats,
      taken,
      seatsLeft: Math.max(0, seats - taken),
      regs: Number(r.regs),
      past: start < Date.now(),
      inCalendar: r.in_calendar === 't',
    };
  });
}

/** Сургалтын өдрийг календарт нэмж (уулзалтын сул цагаас хасагдана) дугаарыг хадгална. */
export async function addTrainingToCalendar(id, startMs, format, location) {
  if (!gcalReady()) return;
  const events = await createEvents({
    start: startMs,
    end: endOf(startMs, format),
    summary: `Сургалт: Программаас өмнө бизнес процесс (${format === '8h' ? '8' : '4'} цаг)`,
    description: `Сургалт (шинэ харилцагчид 80% хямдралтай). Байршил: ${location || '—'}\nБүртгэл: https://www.toravaru.mn/admin`,
  });
  if (Object.keys(events).length) {
    await sql('UPDATE tv_trainings SET gcal_events = $1 WHERE id = $2', [JSON.stringify(events), id]);
  }
}

export async function removeTrainingFromCalendar(id) {
  const [row] = await sql('SELECT gcal_events FROM tv_trainings WHERE id = $1', [id]);
  if (!row || !row.gcal_events) return;
  let events = {};
  try {
    events = JSON.parse(row.gcal_events);
  } catch {
    events = {};
  }
  await deleteEvents(events);
  await sql(`UPDATE tv_trainings SET gcal_events = '' WHERE id = $1`, [id]);
}
