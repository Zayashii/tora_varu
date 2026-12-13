import { hasDb } from '../../../../lib/tv/db';
import { COOKIE, json, readSession, secretReady } from '../../../../lib/tv/auth';

export const dynamic = 'force-dynamic';

// Нэвтэрсэн эсэх, тохиргоо бүрэн эсэхийг админ хуудсанд мэдээлнэ.
export async function GET(request) {
  const admin = readSession(request.cookies.get(COOKIE)?.value);
  return json({
    ok: true,
    admin: admin ? { id: admin.id, email: admin.email, name: admin.name } : null,
    config: { database: hasDb(), secret: secretReady(), setup: Boolean(process.env.ADMIN_SETUP_KEY) },
  });
}
