// API route: /api/orders — REMOVED
// Crown Perfume & Attar does not process online orders or payments.
// All sales are handled by the owner via WhatsApp.
// This endpoint returns 410 Gone to prevent any accidental use.

import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json(
    {
      error: 'Online order processing is not available. Please use the WhatsApp enquiry flow.',
      whatsapp: 'https://wa.me/919825140115',
    },
    { status: 410 }
  );
}

export async function GET() {
  return NextResponse.json(
    {
      error: 'This endpoint has been removed. Crown Perfume & Attar uses WhatsApp-assisted sales.',
      whatsapp: 'https://wa.me/919825140115',
    },
    { status: 410 }
  );
}
