'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { ArrowLeft, MessageCircle, Phone, Info } from 'lucide-react';

const WA_NUMBER = '919825140115';
const CALL_NUMBER = '9825140115';

interface OrderTrackingPageProps {
  params: Promise<{ orderNumber: string }>;
}

export default function OrderTrackingPage({ params }: OrderTrackingPageProps) {
  const { orderNumber } = use(params);

  const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    `Hello Crown Perfume & Attar, I would like to track my enquiry. Reference: ${orderNumber}`
  )}`;

  return (
    <div className="min-h-screen bg-[var(--color-emerald)] text-[var(--color-ivory)] py-10 sm:py-16">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        {/* Back */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-gold)] hover:underline mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Storefront</span>
        </Link>

        {/* Main Card */}
        <div className="rounded-xl border border-[var(--color-gold)]/30 bg-[var(--color-emerald)]/90 p-6 sm:p-10 shadow-2xl backdrop-blur-md text-center">
          {/* Icon */}
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10">
            <span className="font-serif text-3xl">👑</span>
          </div>

          <span className="font-serif text-xs text-[var(--color-gold)] tracking-widest uppercase">
            تاج العطور والعود
          </span>

          <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-ivory)] mt-2 mb-3">
            Track Your Enquiry
          </h1>

          {/* Reference */}
          <div className="inline-block rounded border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-5 py-2.5 mb-6">
            <p className="text-[10px] uppercase tracking-wider text-[var(--color-gold)]">Reference</p>
            <p className="font-mono text-base font-bold text-[var(--color-ivory)] mt-0.5">{orderNumber}</p>
          </div>

          {/* Honest status */}
          <div className="flex items-start gap-3 rounded-lg border border-[var(--color-gold)]/20 bg-[var(--color-gold)]/8 px-5 py-4 text-left mb-6">
            <Info className="h-4 w-4 text-[var(--color-gold)] shrink-0 mt-0.5" />
            <p className="text-sm text-[var(--color-ivory)]/80 leading-relaxed">
              Order status and delivery updates are managed personally by our team.
              Please contact us via WhatsApp with your reference number for the latest update on availability, pricing, payment options and dispatch.
            </p>
          </div>

          {/* WhatsApp CTA */}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 w-full rounded-full border border-[#25D366] bg-[#25D366] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(37,211,102,0.3)] hover:bg-[#22c55e] transition-all mb-4"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            <span>Ask on WhatsApp</span>
          </a>

          <a
            href={`tel:+91${CALL_NUMBER}`}
            className="flex items-center justify-center gap-2 w-full rounded-full border border-[var(--color-gold)]/40 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-gold)] hover:bg-[var(--color-gold)]/10 transition-all"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call: {CALL_NUMBER}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
