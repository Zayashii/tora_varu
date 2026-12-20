import { ensureSchema, sql } from '../../../../lib/tv/db';
import { dbError, json, requireAdmin } from '../../../../lib/tv/auth';
import { FORMATS, addTrainingToCalendar, listTrainings } from '../../../../lib/tv/trainings';

export const dynamic = 'force-dynamic';

// Сургалтын өдрүүд ба бүх бүртгэл
export async function GET(request) {
  const { error } = requireAdmin(request);
  if (error) return error;
  try {
    await ensureSchema();
    const trainings = await listTrainings({ includeAll: true });
    const regs = await sql(
      `SELECT id, training_id, org, contact, position, phone, email, participants, format, preferred, message, lang, status, note,
              to_char(created_at AT TIME ZONE 'Asia/Ulaanbaatar', 'YYYY-MM-DD HH24:MI') AS created
         FROM tv_training_regs ORDER BY created_at DESC LIMIT 1000`
    );
    return json({
      ok: true,
      trainings,
      regs: regs.map((r) => ({
        ...r,
        id: Number(r.id),
        training_id: r.training_id ? Number(r.training_id) : null,
        participants: Number(r.participants),
      })),
    });
  } catch (e) {
    return dbError('admin/trainings', e);
  }
}

// { date: '2027-01-15', time: '09:00', format: '4h'|'8h', location, seats, note }
export async function POST(request) {
  const { error } = requireAdmin(request);
  if (error) return error;
  let b;
  try {
    b = await request.json();
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }
  const date = String(b.date || '');
  const time = String(b.time || '');
  const format = FORMATS[b.format] ? b.format : null;
  const seats = Math.min(200, Math.max(1, Number.parseInt(b.seats, 10) || 20));
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time) || !format) {
    return json({ ok: false, error: 'missing_fields' }, 422);
  }
  const startMs = Date.parse(`${date}T${time}:00+08:00`);
  if (!(startMs > Date.now())) return json({ ok: false, error: 'past_date' }, 422);

  try {
    await ensureSchema();
    const [row] = await sql(
      `INSERT INTO tv_trainings (starts_at, format, location, seats, note)
       VALUES (to_timestamp($1 / 1000.0), $2, $3, $4, $5) RETURNING id`,
      [startMs, format, String(b.location || '').slice(0, 200), seats, String(b.note || '').slice(0, 500)]
    );
    try {
      await addTrainingToCalendar(Number(row.id), startMs, format, b.location);
    } catch (e) {
      console.error('[admin/trainings] calendar failed', e);
    }
    return json({ ok: true, id: Number(row.id) });
  } catch (e) {
    return dbError('admin/trainings/post', e);
  }
}
