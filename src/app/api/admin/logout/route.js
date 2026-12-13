import { clearSessionCookie, json } from '../../../../lib/tv/auth';

export const dynamic = 'force-dynamic';

export async function POST() {
  return clearSessionCookie(json({ ok: true }));
}
