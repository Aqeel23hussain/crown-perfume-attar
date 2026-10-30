import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const event = await req.json();

    // First-party event schema verification
    if (!event.eventName) {
      return NextResponse.json({ error: 'eventName is required' }, { status: 400 });
    }

    // Telemetry log (zero third-party cookies)
    const record = {
      id: `evt_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      eventName: event.eventName,
      payload: event.payload || {},
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json({ success: true, eventId: record.id });
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to record event' }, { status: 500 });
  }
}
