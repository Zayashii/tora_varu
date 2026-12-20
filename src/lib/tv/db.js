// Neon Postgres (Vercel Storage → Neon) руу HTTP-ээр SQL илгээнэ.
// Нэмэлт сан суулгахгүйн тулд @neondatabase/serverless-ийн ашигладаг
// SQL-over-HTTP протоколыг fetch-ээр шууд дуудна.
//
// Орчны хувьсагч: DATABASE_URL (эсвэл POSTGRES_URL) — Vercel-ийн Neon
// холболт үүнийг автоматаар нэмнэ.

const FIRST_LABEL = /^[^.]+\./;

const connectionString = () => process.env.DATABASE_URL || process.env.POSTGRES_URL || '';

export const hasDb = () => Boolean(connectionString());

function endpointFor(conn) {
  const { hostname } = new URL(conn);
  // ep-xxx(-pooler).region.aws.neon.tech → https://api.region.aws.neon.tech/sql
  return `https://${hostname.replace(FIRST_LABEL, 'api.')}/sql`;
}

/** Нэг SQL асуулга. Мөрүүдийг { багана: утга } объект болгон буцаана (утга бүр текст эсвэл null). */
export async function sql(query, params = []) {
  const conn = connectionString();
  if (!conn) throw new Error('no_database');

  const res = await fetch(endpointFor(conn), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Neon-Connection-String': conn,
      'Neon-Raw-Text-Output': 'true',
      'Neon-Array-Mode': 'true',
    },
    body: JSON.stringify({ query, params: params.map((v) => (v === undefined ? null : v)) }),
    cache: 'no-store',
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  if (!res.ok) {
    throw new Error(`db ${res.status}: ${(data && data.message) || 'request failed'}`);
  }

  const names = ((data && data.fields) || []).map((f) => f.name);
  return ((data && data.rows) || []).map((row) => Object.fromEntries(names.map((n, i) => [n, row[i]])));
}

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS tv_admins (
    id serial PRIMARY KEY,
    email text UNIQUE NOT NULL,
    name text NOT NULL DEFAULT '',
    pass_hash text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE TABLE IF NOT EXISTS tv_slots (
    id serial PRIMARY KEY,
    starts_at timestamptz NOT NULL UNIQUE,
    duration_min int NOT NULL DEFAULT 60,
    meeting_id int,
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE TABLE IF NOT EXISTS tv_meetings (
    id serial PRIMARY KEY,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    kind text NOT NULL DEFAULT 'company',
    name text NOT NULL DEFAULT '',
    regno text NOT NULL DEFAULT '',
    phone text NOT NULL DEFAULT '',
    email text NOT NULL DEFAULT '',
    service text NOT NULL DEFAULT '',
    message text NOT NULL DEFAULT '',
    lang text NOT NULL DEFAULT 'mn',
    status text NOT NULL DEFAULT 'new',
    note text NOT NULL DEFAULT '',
    slot_id int
  )`,
  // Google Calendar-ийн автомат цагийн захиалга: эхлэх цаг, үргэлжлэх хугацаа, үүсгэсэн календарийн уулзалтууд
  `ALTER TABLE tv_meetings ADD COLUMN IF NOT EXISTS slot_start timestamptz`,
  `ALTER TABLE tv_meetings ADD COLUMN IF NOT EXISTS slot_minutes int`,
  `ALTER TABLE tv_meetings ADD COLUMN IF NOT EXISTS gcal_events text NOT NULL DEFAULT ''`,
  // Нэг цагт хоёр идэвхтэй уулзалт товлогдохоос хамгаална
  `CREATE UNIQUE INDEX IF NOT EXISTS tv_meetings_slot_start_active
     ON tv_meetings (slot_start) WHERE slot_start IS NOT NULL AND status <> 'cancelled'`,
  // Үнэгүй сургалт: админы нэмсэн сургалтын өдрүүд ба бүртгэлүүд
  `CREATE TABLE IF NOT EXISTS tv_trainings (
    id serial PRIMARY KEY,
    starts_at timestamptz NOT NULL,
    format text NOT NULL DEFAULT '4h',
    location text NOT NULL DEFAULT '',
    seats int NOT NULL DEFAULT 20,
    note text NOT NULL DEFAULT '',
    status text NOT NULL DEFAULT 'open',
    gcal_events text NOT NULL DEFAULT '',
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE TABLE IF NOT EXISTS tv_training_regs (
    id serial PRIMARY KEY,
    training_id int,
    created_at timestamptz NOT NULL DEFAULT now(),
    org text NOT NULL DEFAULT '',
    contact text NOT NULL DEFAULT '',
    position text NOT NULL DEFAULT '',
    phone text NOT NULL DEFAULT '',
    email text NOT NULL DEFAULT '',
    participants int NOT NULL DEFAULT 1,
    format text NOT NULL DEFAULT '',
    preferred text NOT NULL DEFAULT '',
    message text NOT NULL DEFAULT '',
    lang text NOT NULL DEFAULT 'mn',
    status text NOT NULL DEFAULT 'new',
    note text NOT NULL DEFAULT ''
  )`,
];

let ready = null;

/** Хүснэгтүүдийг (байхгүй бол) нэг удаа үүсгэнэ. */
export function ensureSchema() {
  if (!ready) {
    ready = (async () => {
      for (const q of SCHEMA) {
        // eslint-disable-next-line no-await-in-loop
        await sql(q);
      }
    })().catch((e) => {
      ready = null;
      throw e;
    });
  }
  return ready;
}

// Улаанбаатарын цагаар (UTC+8, зуны цаггүй) огноо, цагийг текстээр гаргах SQL хэсгүүд
export const UB = "'Asia/Ulaanbaatar'";
export const localDate = (col) => `to_char(${col} AT TIME ZONE ${UB}, 'YYYY-MM-DD')`;
export const localTime = (col) => `to_char(${col} AT TIME ZONE ${UB}, 'HH24:MI')`;
export const localDow = (col) => `extract(isodow from ${col} AT TIME ZONE ${UB})::int`;
