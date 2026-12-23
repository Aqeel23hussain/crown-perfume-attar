import { NextResponse } from 'next/server';

// Analytics is intentionally disabled until a durable, validated, rate-limited
// backend exists and owner reads are protected by real server-side auth.
// Do not re-enable by merely adding an environment variable.
const unavailable = () =>
  NextResponse.json(
    { error: 'Analytics API is temporarily unavailable during the security migration.' },
    { status: 503, headers: { 'Cache-Control': 'no-store' } }
  );

export async function GET() {
  return unavailable();
}

export async function POST() {
  return unavailable();
}
