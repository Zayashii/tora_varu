import { NextResponse } from 'next/server';
import { ensureSchema, hasDb, localDate, localDow, localTime, sql } from '../../../lib/tv/db';

export const dynamic = 'force-dynamic';

// "Уулзалт товлох" маягтад харуулах сул цагууд: одоогоос 2 цагийн дараахаас 45 хоног хүртэл.
export async function GET() {
  if (!hasDb()) return NextResponse.json({ ok: true, slots: [] });
  try {
    await ensureSchema();
    const rows = await sql(
      `SELECT id, ${localDate('starts_at')} AS date, ${localTime('starts_at')} AS time, ${localDow('starts_at')} AS dow, duration_min
         FROM tv_slots
        WHERE meeting_id IS NULL
          AND starts_at > now() + interval '2 hours'
          AND starts_at < now() + interval '45 days'
        ORDER BY starts_at
        LIMIT 80`
    );
    return NextResponse.json(
      {
        ok: true,
        slots: rows.map((r) => ({ id: Number(r.id), date: r.date, time: r.time, dow: Number(r.dow), duration: Number(r.duration_min) })),
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (e) {
    console.error('[slots]', e);
    return NextResponse.json({ ok: true, slots: [] });
  }
}
