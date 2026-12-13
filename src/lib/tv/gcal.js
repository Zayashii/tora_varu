import crypto from 'crypto';

// Google Calendar холболт (service account). Нэмэлт сан суулгахгүй.
//
// Орчны хувьсагч:
//   GOOGLE_SERVICE_ACCOUNT_JSON — Google Cloud-оос татсан service account-ийн JSON түлхүүр (бүтнээр нь)
//   GCAL_CALENDAR_IDS          — завгүй цагийг шалгаж, уулзалт нэмэх календарууд (Gmail хаягууд), таслалаар
// Календарь бүрийг service account-ийн имэйлтэй "Make changes to events" эрхтэйгээр хуваалцсан байх ёстой.
//
// Ажлын цаг (заавал биш):
//   GCAL_WORK_DAYS  — 1=Даваа … 7=Ням, анхдагч "1,2,3,4,5"
//   GCAL_WORK_HOURS — уулзалт эхлэх цагууд, анхдагч "9,10,11,13,14,15,16,17" (12:00–13:00 үдийн цай)
//   GCAL_SLOT_MINUTES — анхдагч 60

const UB_OFFSET_MS = 8 * 3600 * 1000; // Улаанбаатар UTC+8, зуны цаггүй
const SCOPE = 'https://www.googleapis.com/auth/calendar';

function serviceAccount() {
  const raw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  if (!raw) return null;
  try {
    const sa = JSON.parse(raw);
    if (!sa.client_email || !sa.private_key) return null;
    return { email: sa.client_email, key: sa.private_key.replace(/\\n/g, '\n') };
  } catch {
    return null;
  }
}

export const calendarIds = () =>
  (process.env.GCAL_CALENDAR_IDS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

export const gcalReady = () => Boolean(serviceAccount() && calendarIds().length);
export const gcalAccountEmail = () => (serviceAccount() || {}).email || null;

export function workConfig() {
  const nums = (v, d) =>
    String(v || d)
      .split(',')
      .map((x) => Number.parseInt(x, 10))
      .filter((n) => Number.isFinite(n));
  return {
    days: new Set(nums(process.env.GCAL_WORK_DAYS, '1,2,3,4,5')),
    hours: nums(process.env.GCAL_WORK_HOURS, '9,10,11,13,14,15,16,17').filter((h) => h >= 0 && h < 24),
    minutes: Number.parseInt(process.env.GCAL_SLOT_MINUTES, 10) || 60,
  };
}

// ---------------------------------------------------------------- токен

let cached = { token: null, exp: 0 };

async function accessToken() {
  const sa = serviceAccount();
  if (!sa) throw new Error('gcal_not_configured');
  if (cached.token && cached.exp > Date.now() + 60_000) return cached.token;

  const now = Math.floor(Date.now() / 1000);
  const enc = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const unsigned = `${enc({ alg: 'RS256', typ: 'JWT' })}.${enc({
    iss: sa.email,
    scope: SCOPE,
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  })}`;
  const signature = crypto.createSign('RSA-SHA256').update(unsigned).sign(sa.key).toString('base64url');

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${unsigned}.${signature}`,
    }),
    cache: 'no-store',
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) throw new Error(`gcal token ${res.status}: ${data.error || ''}`);
  cached = { token: data.access_token, exp: Date.now() + (data.expires_in || 3600) * 1000 };
  return cached.token;
}

async function gfetch(path, { method = 'GET', body } = {}) {
  const token = await accessToken();
  const res = await fetch(`https://www.googleapis.com/calendar/v3${path}`, {
    method,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
    cache: 'no-store',
  });
  if (res.status === 204) return {};
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`gcal ${method} ${path} ${res.status}: ${(data.error && data.error.message) || ''}`);
  return data;
}

// ---------------------------------------------------------------- завгүй цаг

let busyCache = { key: '', at: 0, value: null };

/** [{ start, end }] (ms) — бүх календарийн завгүй цаг. Календарь уншиж чадахгүй бол алдаа шиднэ. */
export async function busyIntervals(fromMs, toMs, { fresh = false } = {}) {
  const ids = calendarIds();
  const key = `${ids.join(',')}|${Math.floor(fromMs / 60000)}|${Math.floor(toMs / 60000)}`;
  if (!fresh && busyCache.key === key && Date.now() - busyCache.at < 60_000) return busyCache.value;

  const data = await gfetch('/freeBusy', {
    method: 'POST',
    body: {
      timeMin: new Date(fromMs).toISOString(),
      timeMax: new Date(toMs).toISOString(),
      items: ids.map((id) => ({ id })),
    },
  });
  const out = [];
  ids.forEach((id) => {
    const cal = (data.calendars || {})[id] || {};
    if (cal.errors && cal.errors.length) throw new Error(`gcal calendar ${id}: ${cal.errors[0].reason}`);
    (cal.busy || []).forEach((b) => out.push({ start: Date.parse(b.start), end: Date.parse(b.end) }));
  });
  busyCache = { key, at: Date.now(), value: out };
  return out;
}

export const overlaps = (start, end, list) => list.some((b) => b.start < end && b.end > start);

// ---------------------------------------------------------------- ажлын цагийн нүднүүд

/** Улаанбаатарын цагийн огноо/цаг/гараг */
export function ubParts(ms) {
  const d = new Date(ms + UB_OFFSET_MS);
  const iso = d.toISOString();
  return { date: iso.slice(0, 10), time: iso.slice(11, 16), dow: d.getUTCDay() || 7 };
}

/** 'YYYY-MM-DDTHH:MM' (Улаанбаатар) → ms */
export const ubToMs = (local) => Date.parse(`${local}:00+08:00`);

/** fromMs-ээс toMs хүртэлх ажлын цагийн нүднүүд: [{ start, end }] */
export function workSlots(fromMs, toMs) {
  const { days, hours, minutes } = workConfig();
  const out = [];
  const firstDay = Math.floor((fromMs + UB_OFFSET_MS) / 86400000);
  const lastDay = Math.floor((toMs + UB_OFFSET_MS) / 86400000);
  for (let day = firstDay; day <= lastDay; day += 1) {
    const dow = new Date(day * 86400000).getUTCDay() || 7;
    if (days.has(dow)) {
      hours.forEach((h) => {
        const start = day * 86400000 + h * 3600000 - UB_OFFSET_MS;
        const end = start + minutes * 60000;
        if (start >= fromMs && start < toMs) out.push({ start, end });
      });
    }
  }
  return out.sort((a, b) => a.start - b.start);
}

/** Тухайн эхлэх цаг ажлын цагийн нүд мөн эсэх */
export function isWorkSlot(startMs) {
  const { days, hours, minutes } = workConfig();
  const { time, dow } = ubParts(startMs);
  const [h, m] = time.split(':').map(Number);
  return days.has(dow) && m === 0 && hours.includes(h) ? minutes : 0;
}

// ---------------------------------------------------------------- уулзалт нэмэх, устгах

/** Бүх календарт уулзалт нэмнэ. { calendarId: eventId } буцаана (амжилтгүйг алгасна). */
export async function createEvents({ start, end, summary, description }) {
  const ids = {};
  for (const calId of calendarIds()) {
    try {
      // eslint-disable-next-line no-await-in-loop
      const ev = await gfetch(`/calendars/${encodeURIComponent(calId)}/events`, {
        method: 'POST',
        body: {
          summary,
          description,
          start: { dateTime: new Date(start).toISOString(), timeZone: 'Asia/Ulaanbaatar' },
          end: { dateTime: new Date(end).toISOString(), timeZone: 'Asia/Ulaanbaatar' },
          location: 'Гаруда бизнес төв, 5 давхар, 506 тоот',
        },
      });
      ids[calId] = ev.id;
    } catch (e) {
      console.error('[gcal] create event failed', calId, e);
    }
  }
  busyCache = { key: '', at: 0, value: null };
  return ids;
}

export async function deleteEvents(map) {
  const entries = Object.entries(map || {});
  for (const [calId, eventId] of entries) {
    try {
      // eslint-disable-next-line no-await-in-loop
      await gfetch(`/calendars/${encodeURIComponent(calId)}/events/${encodeURIComponent(eventId)}`, { method: 'DELETE' });
    } catch (e) {
      console.error('[gcal] delete event failed', calId, e);
    }
  }
  busyCache = { key: '', at: 0, value: null };
}

/** Админд харуулах төлөв: календарь бүрийг уншиж чадаж байгаа эсэх */
export async function gcalStatus() {
  if (!serviceAccount()) return { configured: false, reason: 'no_service_account' };
  if (!calendarIds().length) return { configured: false, reason: 'no_calendars', account: gcalAccountEmail() };
  try {
    await busyIntervals(Date.now(), Date.now() + 86400000, { fresh: true });
    return { configured: true, ok: true, account: gcalAccountEmail(), calendars: calendarIds(), work: describeWork() };
  } catch (e) {
    return { configured: true, ok: false, account: gcalAccountEmail(), calendars: calendarIds(), error: String(e.message || e).slice(0, 200) };
  }
}

function describeWork() {
  const { days, hours, minutes } = workConfig();
  return { days: [...days], hours, minutes };
}
