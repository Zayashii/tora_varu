import { ensureSchema, sql } from '../../../../../lib/tv/db';
import { dbError, json, requireAdmin } from '../../../../../lib/tv/auth';

export const dynamic = 'force-dynamic';

// Зөвхөн сул (захиалгагүй) цагийг устгана.
export async function DELETE(request, { params }) {
  const { error } = requireAdmin(request);
  if (error) return error;
  const id = Number.parseInt(params.id, 10);
  if (!Number.isFinite(id)) return json({ ok: false, error: 'bad_id' }, 400);
  try {
    await ensureSchema();
    const rows = await sql('DELETE FROM tv_slots WHERE id = $1 AND meeting_id IS NULL RETURNING id', [id]);
    if (!rows.length) return json({ ok: false, error: 'booked_or_missing' }, 409);
    return json({ ok: true });
  } catch (e) {
    return dbError('admin/slots/delete', e);
  }
}
