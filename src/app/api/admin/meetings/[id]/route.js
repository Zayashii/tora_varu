import { ensureSchema, sql } from '../../../../../lib/tv/db';
import { dbError, json, requireAdmin } from '../../../../../lib/tv/auth';
import { deleteEvents } from '../../../../../lib/tv/gcal';

export const dynamic = 'force-dynamic';

const STATUSES = new Set(['new', 'scheduled', 'done', 'cancelled']);

// Хүсэлтийн төлөв, тэмдэглэлийг өөрчилнө. Цуцалбал сонгосон цагийг суллана.
export async function PATCH(request, { params }) {
  const { error } = requireAdmin(request);
  if (error) return error;
  const id = Number.parseInt(params.id, 10);
  if (!Number.isFinite(id)) return json({ ok: false, error: 'bad_id' }, 400);

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }
  const status = body.status === undefined ? null : String(body.status);
  if (status !== null && !STATUSES.has(status)) return json({ ok: false, error: 'bad_status' }, 422);
  const note = body.note === undefined ? null : String(body.note).slice(0, 2000);

  try {
    await ensureSchema();
    let row;
    try {
      [row] = await sql(
        `UPDATE tv_meetings
            SET status = COALESCE($2, status), note = COALESCE($3, note), updated_at = now()
          WHERE id = $1
          RETURNING id, status, note, slot_id, gcal_events`,
        [id, status, note]
      );
    } catch (e) {
      // Цуцалсан уулзалтыг сэргээхэд тэр цагт өөр уулзалт товлогдсон байж болно
      if (/duplicate key|unique/i.test(String(e.message))) return json({ ok: false, error: 'slot_conflict' }, 409);
      throw e;
    }
    if (!row) return json({ ok: false, error: 'not_found' }, 404);

    if (status === 'cancelled') {
      if (row.slot_id) {
        await sql('UPDATE tv_slots SET meeting_id = NULL WHERE id = $1 AND meeting_id = $2', [row.slot_id, id]);
        await sql('UPDATE tv_meetings SET slot_id = NULL WHERE id = $1', [id]);
      }
      if (row.gcal_events) {
        let events = {};
        try {
          events = JSON.parse(row.gcal_events);
        } catch {
          events = {};
        }
        await deleteEvents(events);
        await sql(`UPDATE tv_meetings SET gcal_events = '' WHERE id = $1`, [id]);
      }
    }
    return json({ ok: true, meeting: { id, status: row.status, note: row.note } });
  } catch (e) {
    return dbError('admin/meetings/patch', e);
  }
}
