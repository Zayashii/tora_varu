import { ensureSchema, localDate, localDow, localTime, sql } from '../../../../lib/tv/db';
import { dbError, json, requireAdmin } from '../../../../lib/tv/auth';

export const dynamic = 'force-dynamic';

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
const DURATIONS = new Set([30, 45, 60, 90, 120]);

// Өчигдрөөс хойшхи бүх цаг (сул болон захиалсан)
export async function GET(request) {
  const { error } = requireAdmin(request);
  if (error) return error;
  try {
    await ensureSchema();
    const rows = await sql(
      `SELECT s.id, ${localDate('s.starts_at')} AS date, ${localTime('s.starts_at')} AS time, ${localDow('s.starts_at')} AS dow,
              s.duration_min, s.meeting_id, m.name AS meeting_name, (s.starts_at < now()) AS past
         FROM tv_slots s
         LEFT JOIN tv_meetings m ON m.id = s.meeting_id
        WHERE s.starts_at > now() - interval '1 day'
        ORDER BY s.starts_at
        LIMIT 500`
    );
    return json({
      ok: true,
      slots: rows.map((r) => ({
        id: Number(r.id),
        date: r.date,
        time: r.time,
        dow: Number(r.dow),
        duration: Number(r.duration_min),
        meetingId: r.meeting_id ? Number(r.meeting_id) : null,
        meetingName: r.meeting_name || '',
        past: r.past === 't',
      })),
    });
  } catch (e) {
    return dbError('admin/slots', e);
  }
}

// { date: '2026-12-15', times: ['10:00', '14:00'], duration: 60 } — Улаанбаатарын цагаар
export async function POST(request) {
  const { error } = requireAdmin(request);
  if (error) return error;
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }
  const date = String(body.date || '');
  const times = [...new Set((Array.isArray(body.times) ? body.times : []).map(String))].filter((t) => TIME_RE.test(t));
  const duration = Number(body.duration) || 60;
  if (!DATE_RE.test(date) || !times.length || times.length > 24 || !DURATIONS.has(duration)) {
    return json({ ok: false, error: 'missing_fields' }, 422);
  }

  try {
    await ensureSchema();
    let added = 0;
    for (const t of times) {
      // eslint-disable-next-line no-await-in-loop
      const rows = await sql(
        `INSERT INTO tv_slots (starts_at, duration_min)
         SELECT $1::timestamptz, $2 WHERE $1::timestamptz > now()
         ON CONFLICT (starts_at) DO NOTHING RETURNING id`,
        [`${date} ${t}:00+08`, duration]
      );
      added += rows.length;
    }
    return json({ ok: true, added, skipped: times.length - added });
  } catch (e) {
    return dbError('admin/slots/post', e);
  }
}
