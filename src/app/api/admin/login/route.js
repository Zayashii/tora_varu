import { ensureSchema, sql } from '../../../../lib/tv/db';
import { dbError, json, secretReady, setSessionCookie, verifyPassword } from '../../../../lib/tv/auth';

export const dynamic = 'force-dynamic';

const pause = (ms) => new Promise((r) => setTimeout(r, ms));

export async function POST(request) {
  if (!secretReady()) return json({ ok: false, error: 'admin_secret_missing' }, 503);
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }
  const email = String(body.email || '').trim().toLowerCase().slice(0, 120);
  const password = String(body.password || '').slice(0, 200);
  if (!email || !password) return json({ ok: false, error: 'missing_fields' }, 422);

  try {
    await ensureSchema();
    const [admin] = await sql('SELECT id, email, name, pass_hash FROM tv_admins WHERE lower(email) = $1', [email]);
    if (!admin || !verifyPassword(password, admin.pass_hash)) {
      await pause(600); // нууц үг таахыг удаашруулна
      return json({ ok: false, error: 'bad_credentials' }, 401);
    }
    return setSessionCookie(json({ ok: true, admin: { id: Number(admin.id), email: admin.email, name: admin.name } }), admin);
  } catch (e) {
    return dbError('admin/login', e);
  }
}
