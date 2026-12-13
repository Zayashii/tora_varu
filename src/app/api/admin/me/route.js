import { hasDb } from '../../../../lib/tv/db';
import { COOKIE, json, readSession, secretReady } from '../../../../lib/tv/auth';
import { gcalStatus } from '../../../../lib/tv/gcal';

export const dynamic = 'force-dynamic';

// Нэвтэрсэн эсэх, тохиргоо бүрэн эсэхийг админ хуудсанд мэдээлнэ.
export async function GET(request) {
  const admin = readSession(request.cookies.get(COOKIE)?.value);
  // Календарийн төлөвийг зөвхөн нэвтэрсэн админд харуулна
  const gcal = admin ? await gcalStatus() : undefined;
  return json({
    gcal,
    ok: true,
    admin: admin ? { id: admin.id, email: admin.email, name: admin.name } : null,
    config: { database: hasDb(), secret: secretReady(), setup: Boolean(process.env.ADMIN_SETUP_KEY) },
  });
}
