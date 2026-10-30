import { NextResponse } from 'next/server';
import { 
  Order, 
  validateIndianPincode, 
  validateIndianMobile 
} from '@crown/commerce-domain';
import { 
  SQLiteCrownDatabase, 
  SQLiteOrderRepository 
} from '@crown/commerce-domain/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      orderNumber,
      customerName,
      customerPhone,
      customerEmail,
      shippingAddress,
      items,
      subtotalInPaise,
      discountInPaise,
      shippingInPaise,
      totalInPaise,
      appliedCoupon,
      paymentMethod,
    } = body;

    // Address & Phone Invariance
    if (!validateIndianMobile(customerPhone)) {
      return NextResponse.json({ error: 'Invalid Indian mobile number' }, { status: 400 });
    }
    if (!validateIndianPincode(shippingAddress?.pincode)) {
      return NextResponse.json({ error: 'Invalid Indian PIN code' }, { status: 400 });
    }
    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'Cart cannot be empty' }, { status: 400 });
    }

    const idempotencyKey = `idemp_${orderNumber}_${Date.now()}`;

    const order = new Order({
      id: `ord_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      orderNumber,
      idempotencyKey,
      customerName,
      customerPhone,
      customerEmail,
      shippingAddress,
      items,
      subtotalInPaise,
      discountInPaise: discountInPaise || 0,
      shippingInPaise: shippingInPaise || 0,
      totalInPaise,
      appliedCoupon,
      status: 'CONFIRMED',
      paymentMethod: paymentMethod || 'ONLINE_GATEWAY',
    });

    const secret = process.env.CROWN_HMAC_SECRET || 'crown_sacred_madina_key_2026';
    const waSignature = await order.generateWhatsAppSignature(secret);

    return NextResponse.json({
      success: true,
      orderNumber: order.orderNumber,
      idempotencyKey: order.idempotencyKey,
      totalInPaise: order.total.amount,
      waSignature,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal Server Error' }, { status: 500 });
  }
}
