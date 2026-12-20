import { ensureSchema, sql } from '../../../../../lib/tv/db';
import { dbError, json, requireAdmin } from '../../../../../lib/tv/auth';

export const dynamic = 'force-dynamic';

const STATUSES = new Set(['new', 'confirmed', 'attended', 'cancelled']);

// Бүртгэлийн төлөв, тэмдэглэл, сургалтын өдөр (training_id) өөрчлөх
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
  const note = b.note === undefined ? null : String(b.note).slice(0, 2000);
  const moveTo = b.trainingId === undefined ? undefined : Number.parseInt(b.trainingId, 10) || null;
  try {
    await ensureSchema();
    const rows = await sql(
      `UPDATE tv_training_regs SET status = COALESCE($2, status), note = COALESCE($3, note)
        WHERE id = $1 RETURNING id, status, note, training_id`,
      [id, status, note]
    );
    if (!rows.length) return json({ ok: false, error: 'not_found' }, 404);
    if (moveTo !== undefined) {
      await sql('UPDATE tv_training_regs SET training_id = $2 WHERE id = $1', [id, moveTo]);
    }
    const [r] = await sql('SELECT id, status, note, training_id FROM tv_training_regs WHERE id = $1', [id]);
    return json({ ok: true, reg: { id, status: r.status, note: r.note, training_id: r.training_id ? Number(r.training_id) : null } });
  } catch (e) {
    return dbError('admin/training-regs/patch', e);
  }
}
