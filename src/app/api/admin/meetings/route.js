import { ensureSchema, localDate, localTime, sql } from '../../../../lib/tv/db';
import { dbError, json, requireAdmin } from '../../../../lib/tv/auth';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const { error } = requireAdmin(request);
  if (error) return error;
  try {
    await ensureSchema();
    const rows = await sql(
      `SELECT m.id, m.kind, m.name, m.regno, m.phone, m.email, m.service, m.message, m.lang, m.status, m.note,
              to_char(m.created_at AT TIME ZONE 'Asia/Ulaanbaatar', 'YYYY-MM-DD HH24:MI') AS created,
              s.id AS slot_id, ${localDate('COALESCE(m.slot_start, s.starts_at)')} AS slot_date,
              ${localTime('COALESCE(m.slot_start, s.starts_at)')} AS slot_time,
              COALESCE(m.slot_minutes, s.duration_min) AS slot_duration, (m.gcal_events <> '') AS in_calendar
         FROM tv_meetings m
         LEFT JOIN tv_slots s ON s.id = m.slot_id
        ORDER BY m.created_at DESC
        LIMIT 500`
    );
    return json({
      ok: true,
      meetings: rows.map((r) => ({
        ...r,
        id: Number(r.id),
        slot_id: r.slot_id ? Number(r.slot_id) : null,
        slot_duration: r.slot_duration ? Number(r.slot_duration) : null,
        in_calendar: r.in_calendar === 't',
      })),
    });
  } catch (e) {
    return dbError('admin/meetings', e);
  }
}
