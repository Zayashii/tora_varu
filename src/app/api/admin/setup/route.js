import crypto from 'crypto';
import { ensureSchema, sql } from '../../../../lib/tv/db';
import { dbError, hashPassword, json, secretReady } from '../../../../lib/tv/auth';

export const dynamic = 'force-dynamic';

// Админ бүртгэл үүсгэх, нууц үг сэргээх. Vercel-ийн ADMIN_SETUP_KEY түлхүүрийг
// мэддэг хүн л ашиглана. Бүртгэлүүдээ үүсгэсний дараа энэ түлхүүрийг
// Vercel-ээс устгавал энэ зам бүрэн хаагдана.
export async function POST(request) {
  const key = process.env.ADMIN_SETUP_KEY || '';
  if (!key) return json({ ok: false, error: 'setup_disabled' }, 403);
  if (!secretReady()) return json({ ok: false, error: 'admin_secret_missing' }, 503);

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }
  const given = Buffer.from(String(body.key || ''));
  const expected = Buffer.from(key);
  if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) {
    await new Promise((r) => setTimeout(r, 800));
    return json({ ok: false, error: 'bad_key' }, 403);
  }

  const email = String(body.email || '').trim().toLowerCase().slice(0, 120);
  const name = String(body.name || '').trim().slice(0, 80);
  const password = String(body.password || '');
  if (!/^\S+@\S+\.\S+$/.test(email) || !name) return json({ ok: false, error: 'missing_fields' }, 422);
  if (password.length < 8) return json({ ok: false, error: 'weak_password' }, 422);

  try {
    await ensureSchema();
    const rows = await sql(
      `INSERT INTO tv_admins (email, name, pass_hash) VALUES ($1, $2, $3)
       ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name, pass_hash = EXCLUDED.pass_hash
       RETURNING id, (xmax = 0) AS created`,
      [email, name, hashPassword(password)]
    );
    return json({ ok: true, created: rows[0] && rows[0].created === 't' });
  } catch (e) {
    return dbError('admin/setup', e);
  }
}
