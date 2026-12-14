'use client';

// ============================================================
// EnquiryBagModal — WhatsApp-First Enquiry Handoff
// IMPORTANT: This is NOT a checkout. No payment is collected.
// All sales are managed by the owner via WhatsApp.
// ============================================================

import React, { useEffect, useRef, useState } from 'react';
import { X, MessageCircle, ExternalLink, ShieldCheck, Copy, Check } from 'lucide-react';
import { useCart } from '../context/cart-context';
import { buildWhatsAppEnquiryURL, composeEnquiryWhatsAppMessage } from '@crown/commerce-domain';

const WA_CALL_NUMBER = '9825140115';
const IG_HANDLE = '@saiyedfaizan23';

export function EnquiryBagModal() {
  const { isCheckoutOpen, closeCheckout, summary, clearCart } = useCart();
  const [copiedMsg, setCopiedMsg] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCheckoutOpen) closeCheckout();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCheckoutOpen, closeCheckout]);

  // Focus trap
  useEffect(() => {
    if (isCheckoutOpen && dialogRef.current) {
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable[0]) focusable[0].focus();
    }
  }, [isCheckoutOpen]);

  if (!isCheckoutOpen) return null;

  const formatINR = (paise: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(paise / 100);

  const handleSendWhatsApp = () => {
    const url = buildWhatsAppEnquiryURL(summary);
    window.open(url, '_blank', 'noopener,noreferrer');
    // Do NOT clear cart or show "confirmed" — owner has not confirmed anything
    // Customer will receive response from owner on WhatsApp
    closeCheckout();
  };

  const handleClose = () => {
    closeCheckout();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-bag-title"
    >
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-md"
        aria-hidden="true"
      />

      {/* Dialog */}
      <div
        ref={dialogRef}
        className="relative w-full max-w-lg rounded-t-2xl sm:rounded-2xl border border-[var(--color-gold)]/40 bg-[var(--color-emerald)] text-[var(--color-ivory)] shadow-2xl overflow-hidden"
        style={{ maxHeight: '90dvh', overflowY: 'auto' }}
      >
        {/* Close */}
        <button
          onClick={handleClose}
          aria-label="Close enquiry panel"
          className="absolute right-4 top-4 z-10 rounded-full p-1.5 text-[var(--color-ivory)]/70 hover:bg-[var(--color-gold)]/20 hover:text-[var(--color-gold)] transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="border-b border-[var(--color-gold)]/20 px-6 pt-6 pb-4">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-serif text-lg font-bold text-[var(--color-gold)]">👑</span>
            <h2 id="enquiry-bag-title" className="font-serif text-xl font-bold text-[var(--color-ivory)] tracking-wide">
              Send Enquiry via WhatsApp
            </h2>
          </div>
          <p className="text-xs text-[var(--color-ivory)]/65 max-w-sm">
            Share your fragrance selection with our team. We'll confirm availability, final pricing, delivery timeline and payment options personally.
          </p>
        </div>

        {/* Item Summary */}
        <div className="px-6 py-4 space-y-3 border-b border-[var(--color-gold)]/10">
          <h3 className="text-[11px] font-semibold uppercase tracking-widest text-[var(--color-gold)]">
            Your Selection ({summary.itemCount} {summary.itemCount === 1 ? 'item' : 'items'})
          </h3>
          <div className="space-y-2">
            {summary.items.map((item) => (
              <div key={item.variantId} className="flex items-center justify-between gap-3 text-xs">
                <div className="flex-1 min-w-0">
                  <span className="font-semibold text-[var(--color-ivory)] line-clamp-1">{item.productName}</span>
                  <span className="text-[var(--color-ivory)]/60"> — {item.variantTitle} × {item.quantity}</span>
                </div>
                <span className="font-semibold text-[var(--color-gold)] shrink-0">
                  {formatINR(item.unitPriceInPaise * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          {/* Price summary */}
          <div className="mt-3 pt-3 border-t border-[var(--color-gold)]/15 space-y-1 text-xs">
            <div className="flex justify-between text-[var(--color-ivory)]/70">
              <span>Subtotal (Displayed)</span>
              <span>{formatINR(summary.subtotalInPaise)}</span>
            </div>
            {summary.discountInPaise > 0 && (
              <div className="flex justify-between text-[#25D366]">
                <span>Promo Saving</span>
                <span>-{formatINR(summary.discountInPaise)}</span>
              </div>
            )}
            <div className="flex justify-between text-[var(--color-ivory)]/70">
              <span>Shipping (Estimate)</span>
              <span>
                {summary.shippingInPaise === 0 ? (
                  <strong className="text-[#25D366]">FREE</strong>
                ) : formatINR(summary.shippingInPaise)}
              </span>
            </div>
            <div className="flex justify-between pt-1.5 border-t border-[var(--color-gold)]/20 font-bold text-sm text-[var(--color-gold)]">
              <span className="font-serif">Estimated Total</span>
              <span>{formatINR(summary.totalInPaise)}</span>
            </div>
          </div>
        </div>

        {/* Important disclaimer */}
        <div className="mx-6 my-4 rounded-lg border border-[var(--color-gold)]/20 bg-[var(--color-gold)]/8 px-4 py-3">
          <div className="flex items-start gap-2">
            <ShieldCheck className="h-4 w-4 text-[var(--color-gold)] shrink-0 mt-0.5" />
            <div className="text-[11px] text-[var(--color-ivory)]/75 leading-relaxed">
              <strong className="text-[var(--color-gold)]">Please note:</strong> Prices displayed are indicative. Final price, availability, delivery charges, payment mode and terms are confirmed by our team personally via WhatsApp. No payment is collected on this website.
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="px-6 pb-6 space-y-3">
          <button
            onClick={handleSendWhatsApp}
            className="flex w-full items-center justify-center gap-2.5 rounded-full border border-[#25D366] bg-[#25D366] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(37,211,102,0.3)] hover:bg-[#22c55e] transition-all"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            <span>Open WhatsApp Enquiry</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText(composeEnquiryWhatsAppMessage(summary));
              setCopiedMsg(true);
              setTimeout(() => setCopiedMsg(false), 2000);
            }}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-[var(--color-gold)]/40 bg-black/30 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-gold)] hover:bg-[var(--color-gold)]/15 transition-all"
          >
            {copiedMsg ? <Check className="h-4 w-4 text-[#25D366]" /> : <Copy className="h-4 w-4" />}
            <span>{copiedMsg ? 'Enquiry Message Copied!' : 'Copy Enquiry Message'}</span>
          </button>

          <p className="text-center text-[10px] text-[var(--color-ivory)]/50">
            Opens WhatsApp with a pre-filled enquiry message. You can review before sending.
          </p>

          <div className="flex items-center gap-4 justify-center pt-1">
            <a
              href={`tel:+91${WA_CALL_NUMBER}`}
              className="text-[11px] text-[var(--color-gold)] hover:underline"
            >
              📞 Call: {WA_CALL_NUMBER}
            </a>
            <span className="text-[var(--color-ivory)]/30">|</span>
            <a
              href="https://instagram.com/saiyedfaizan23"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-[var(--color-gold)] hover:underline"
            >
              📸 {IG_HANDLE}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
