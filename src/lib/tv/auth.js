import crypto from 'crypto';
import { NextResponse } from 'next/server';

// Админ нэвтрэлт: нууц үгийг scrypt-ээр хэшилж хадгална. Нэвтэрсний дараа
// ADMIN_SECRET-ээр гарын үсэг зурсан session-ийг httpOnly cookie-д хадгална.

export const COOKIE = 'tv_admin';
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(String(password), salt, 64);
  return `scrypt$${salt.toString('hex')}$${hash.toString('hex')}`;
}

export function verifyPassword(password, stored) {
  const [alg, saltHex, hashHex] = String(stored || '').split('$');
  if (alg !== 'scrypt' || !saltHex || !hashHex) return false;
  const actual = crypto.scryptSync(String(password), Buffer.from(saltHex, 'hex'), 64);
  const expected = Buffer.from(hashHex, 'hex');
  return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
}

export const secretReady = () => String(process.env.ADMIN_SECRET || '').length >= 16;

function sign(body) {
  return crypto.createHmac('sha256', process.env.ADMIN_SECRET).update(body).digest('base64url');
}

export function createSession(admin) {
  const body = Buffer.from(
    JSON.stringify({ id: Number(admin.id), email: admin.email, name: admin.name || '', exp: Date.now() + WEEK_MS })
  ).toString('base64url');
  return `${body}.${sign(body)}`;
}

export function readSession(token) {
  if (!secretReady() || !token) return null;
  try {
    const [body, sig] = String(token).split('.');
    if (!body || !sig) return null;
    const expected = sign(body);
    if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
    const data = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (!data.exp || data.exp < Date.now()) return null;
    return data;
  } catch {
    return null;
  }
}

export function setSessionCookie(response, admin) {
  response.cookies.set(COOKIE, createSession(admin), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: WEEK_MS / 1000,
  });
  return response;
}

export function clearSessionCookie(response) {
  response.cookies.set(COOKIE, '', { httpOnly: true, path: '/', maxAge: 0 });
  return response;
}

export const json = (body, status = 200) => NextResponse.json(body, { status });

/**
 * Админ эрх шалгана. Өөрчлөлт хийх хүсэлтүүдэд (POST/PATCH/DELETE) манай
 * админ хуудасны илгээдэг толгойг шаардана — өөр сайтаас cookie ашиглан
 * хүсэлт илгээхээс (CSRF) хамгаална.
 * Амжилттай бол { admin }, үгүй бол { error: NextResponse } буцаана.
 */
export function requireAdmin(request) {
  if (!secretReady()) return { error: json({ ok: false, error: 'admin_secret_missing' }, 503) };
  const admin = readSession(request.cookies.get(COOKIE)?.value);
  if (!admin) return { error: json({ ok: false, error: 'unauthorized' }, 401) };
  if (request.method !== 'GET' && request.headers.get('x-tv-admin') !== '1') {
    return { error: json({ ok: false, error: 'forbidden' }, 403) };
  }
  return { admin };
}

/** DB алдааг лог руу бичээд хэрэглэгчид товч алдаа буцаана. */
export function dbError(scope, e) {
  console.error(`[${scope}]`, e);
  if (String(e && e.message) === 'no_database') return json({ ok: false, error: 'no_database' }, 503);
  return json({ ok: false, error: 'db_error' }, 500);
}
