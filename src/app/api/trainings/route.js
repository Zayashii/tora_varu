import { NextResponse } from 'next/server';
import { ensureSchema, hasDb } from '../../../lib/tv/db';
import { listTrainings } from '../../../lib/tv/trainings';

export const dynamic = 'force-dynamic';

// "Сургалт" хуудсанд харуулах удахгүй болох, бүртгэл нээлттэй сургалтууд
export async function GET() {
  if (!hasDb()) return NextResponse.json({ ok: true, trainings: [] });
  try {
    await ensureSchema();
    const all = await listTrainings();
    const trainings = all.map(({ id, date, time, endTime, dow, format, location, note, seatsLeft }) => ({
      id, date, time, endTime, dow, format, location, note, seatsLeft,
    }));
    return NextResponse.json({ ok: true, trainings }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (e) {
    console.error('[trainings]', e);
    return NextResponse.json({ ok: true, trainings: [] });
  }
}
