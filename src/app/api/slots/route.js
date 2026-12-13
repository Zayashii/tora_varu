import { NextResponse } from 'next/server';
import { hasDb } from '../../../lib/tv/db';
import { availableSlots } from '../../../lib/tv/availability';

export const dynamic = 'force-dynamic';

// "Уулзалт товлох" маягтад харуулах сул цагууд: гараар нэмсэн цагууд болон
// (Google Calendar холбогдсон бол) ажлын цагаас календарийн завгүй цагийг хассан цагууд.
export async function GET() {
  if (!hasDb()) return NextResponse.json({ ok: true, slots: [] });
  try {
    const slots = await availableSlots();
    return NextResponse.json({ ok: true, slots }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (e) {
    console.error('[slots]', e);
    return NextResponse.json({ ok: true, slots: [] });
  }
}
