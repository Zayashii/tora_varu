import { ensureSchema, sql } from '../../../../../lib/tv/db';
import { dbError, json, requireAdmin } from '../../../../../lib/tv/auth';
import { removeTrainingFromCalendar } from '../../../../../lib/tv/trainings';

export const dynamic = 'force-dynamic';

const STATUSES = new Set(['open', 'closed', 'cancelled']);

// Бүртгэлийг хаах/нээх, суудлын тоо, байршил өөрчлөх. Цуцалбал календараас устгана.
export async function PATCH(request, { params }) {
  const { error } = requireAdmin(request);
  if (error) return error;
  const id = Number.parseInt(params.id, 10);
  let b;
  try {
    b = await request.json();
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }
  const status = b.status === undefined ? null : String(b.status);
  if (status !== null && !STATUSES.has(status)) return json({ ok: false, error: 'bad_status' }, 422);
  const seats = b.seats === undefined ? null : Math.min(200, Math.max(1, Number.parseInt(b.seats, 10) || 1));
  const location = b.location === undefined ? null : String(b.location).slice(0, 200);
  try {
    await ensureSchema();
    const rows = await sql(
      `UPDATE tv_trainings SET status = COALESCE($2, status), seats = COALESCE($3, seats), location = COALESCE($4, location)
        WHERE id = $1 RETURNING id`,
      [id, status, seats, location]
    );
    if (!rows.length) return json({ ok: false, error: 'not_found' }, 404);
    if (status === 'cancelled') await removeTrainingFromCalendar(id);
    return json({ ok: true });
  } catch (e) {
    return dbError('admin/trainings/patch', e);
  }
}

// Бүртгэлгүй сургалтыг бүрмөсөн устгана; бүртгэлтэй бол цуцлахыг санал болгоно.
export async function DELETE(request, { params }) {
  const { error } = requireAdmin(request);
  if (error) return error;
  const id = Number.parseInt(params.id, 10);
  try {
    await ensureSchema();
    const [c] = await sql('SELECT count(*) AS n FROM tv_training_regs WHERE training_id = $1', [id]);
    if (Number(c.n) > 0) return json({ ok: false, error: 'has_registrations' }, 409);
    await removeTrainingFromCalendar(id);
    await sql('DELETE FROM tv_trainings WHERE id = $1', [id]);
    return json({ ok: true });
  } catch (e) {
    return dbError('admin/trainings/delete', e);
  }
}
