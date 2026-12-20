import { NextResponse } from 'next/server';
import { 
  type WorldEvent, 
  calculateStoreIntelligence, 
  FamonaAIAdvisor 
} from '@crown/commerce-domain';

// Bounded in-memory telemetry buffer (resets on cold start; connect persistent DB for long-term history).
// Starts empty — no fabricated orders, checkouts, or synthetic sessions.
const eventStore: WorldEvent[] = [];

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body.eventName) {
      return NextResponse.json({ error: 'eventName is required' }, { status: 400 });
    }

    const event: WorldEvent = {
      id: `ev_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      sessionId: String(body.sessionId || `anon_${Math.random().toString(36).substring(2, 8)}`).slice(0, 64),
      eventName: String(body.eventName).slice(0, 48),
      zoneId: body.zoneId ? String(body.zoneId).slice(0, 48) : undefined,
      productId: body.productId ? String(body.productId).slice(0, 64) : undefined,
      productSlug: body.productSlug ? String(body.productSlug).slice(0, 80) : undefined,
      amountInPaise: typeof body.amountInPaise === 'number' ? body.amountInPaise : undefined,
      durationSeconds: typeof body.durationSeconds === 'number' ? body.durationSeconds : undefined,
      deviceClass: body.deviceClass,
      navigationMethod: body.navigationMethod ? String(body.navigationMethod).slice(0, 32) : undefined,
      payload: body.payload,
      timestamp: new Date().toISOString(),
    };

    if (eventStore.length >= 500) {
      eventStore.shift();
    }
    eventStore.push(event);

    return NextResponse.json({ success: true, eventId: event.id });
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to record analytics event' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const intelligence = calculateStoreIntelligence(eventStore);
    const recommendations = FamonaAIAdvisor.analyze(intelligence);

    return NextResponse.json({
      success: true,
      timestamp: new Date().toISOString(),
      intelligence,
      recommendations,
    });
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to compute store intelligence' }, { status: 500 });
  }
}
