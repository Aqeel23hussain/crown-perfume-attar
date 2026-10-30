'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { 
  CheckCircle2, 
  Clock, 
  Truck, 
  Package, 
  MapPin, 
  ArrowLeft, 
  MessageCircle, 
  ShieldCheck 
} from 'lucide-react';

interface OrderTrackingPageProps {
  params: Promise<{ orderNumber: string }>;
}

export default function OrderTrackingPage({ params }: OrderTrackingPageProps) {
  const { orderNumber } = use(params);

  // Simulated live status
  const steps = [
    { title: 'Order Registered & Verified', desc: 'Cryptographically secured via Crown HMAC Protocol', done: true, time: 'Today, 10:30 AM' },
    { title: 'Artisan Bottling in Madina Atelier', desc: 'Pristine extraction and royal gold-foil packaging', done: true, time: 'Today, 02:15 PM' },
    { title: 'Dispatched via Insured Courier', desc: 'Waybill generated with Blue Dart / Delhivery Air', done: true, time: 'Expected by Tomorrow' },
    { title: 'Out for Pan-India Delivery', desc: 'Secure signature-required doorstep delivery', done: false, time: 'Estimated in 2-3 Days' },
    { title: 'Delivered to Recipient', desc: 'Completed with royal customer satisfaction', done: false, time: 'Pending Delivery' },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-emerald)] text-[var(--color-ivory)] py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-gold)] hover:underline mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Storefront</span>
        </Link>

        {/* Order Header Card */}
        <div className="rounded-xl border border-[var(--color-gold)]/30 bg-[var(--color-emerald)]/90 p-6 sm:p-8 shadow-2xl backdrop-blur-md mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--color-gold)]/20 pb-6">
            <div>
              <span className="font-serif text-xs text-[var(--color-gold)]">
                تاج العطور والعود • Official Dispatch Desk
              </span>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-ivory)]">
                Order Tracking & Dispatch Timeline
              </h1>
              <p className="font-mono text-sm font-semibold text-[var(--color-gold)] mt-1">
                Ref: {orderNumber}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-3 py-1 text-xs font-bold text-[#25D366]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>CONFIRMED & IN TRANSIT</span>
              </span>
            </div>
          </div>

          {/* Timeline */}
          <div className="mt-8 space-y-6">
            {steps.map((step, idx) => (
              <div key={idx} className="relative flex items-start gap-4">
                {/* Status Dot & Connector Line */}
                <div className="flex flex-col items-center">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full border ${
                      step.done
                        ? 'border-[#25D366] bg-[#25D366] text-[var(--color-emerald)] font-bold'
                        : 'border-[var(--color-gold)]/30 bg-[var(--color-emerald)] text-[var(--color-ivory)]/40'
                    }`}
                  >
                    {step.done ? <CheckCircle2 className="h-4 w-4" /> : <span>{idx + 1}</span>}
                  </div>
                  {idx < steps.length - 1 && (
                    <div
                      className={`h-12 w-0.5 ${
                        step.done ? 'bg-[#25D366]' : 'bg-[var(--color-gold)]/20'
                      }`}
                    />
                  )}
                </div>

                {/* Status Content */}
                <div className="flex-1 pb-2">
                  <div className="flex items-baseline justify-between">
                    <h4
                      className={`text-sm font-semibold ${
                        step.done ? 'text-[var(--color-ivory)]' : 'text-[var(--color-ivory)]/50'
                      }`}
                    >
                      {step.title}
                    </h4>
                    <span className="text-[11px] text-[var(--color-gold)]/80">{step.time}</span>
                  </div>
                  <p className="text-xs text-[var(--color-ivory)]/70 mt-0.5">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* WhatsApp Support Action */}
          <div className="mt-8 border-t border-[var(--color-gold)]/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-[var(--color-ivory)]/70">
              <ShieldCheck className="h-4 w-4 text-[var(--color-gold)]" />
              <span>Pan-India Transit Insurance Active</span>
            </div>

            <a
              href={`https://wa.me/919825140115?text=Hello%20Crown%20Perfume%20%26%20Attar%2C%20inquiring%20about%20order%20status%20for%20${orderNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#25D366] bg-[#25D366]/15 px-5 py-2.5 text-xs font-bold text-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Inquire via WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
