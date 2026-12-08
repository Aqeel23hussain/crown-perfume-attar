'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { X, Plus, Minus, Trash2, MessageCircle, Tag, Sparkles, Truck } from 'lucide-react';
import { useCart } from '../context/cart-context';

export function CartDrawer() {
  const {
    isOpen,
    closeCart,
    openCheckout,
    summary,
    updateQuantity,
    removeItem,
    applyCoupon,
    removeCoupon,
  } = useCart();

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) closeCart();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeCart]);

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    if (!couponInput.trim()) return;

    const ok = applyCoupon(couponInput.trim());
    if (ok) {
      setCouponInput('');
    } else {
      setCouponError('Invalid coupon. Try "MADINA10" or "ROYAL15"');
    }
  };

  const formatINR = (paise: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(paise / 100);
  };

  const freeShippingThresholdPaise = 199900;
  const progressPercent = Math.min(
    100,
    Math.round(((summary.subtotalInPaise - summary.discountInPaise) / freeShippingThresholdPaise) * 100)
  );

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Enquiry Bag"
    >
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-md border-l border-[var(--color-gold)]/20 bg-[var(--color-emerald)] text-[var(--color-ivory)] shadow-2xl flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--color-gold)]/20 px-6 py-4">
            <div className="flex items-center gap-2">
              <span className="font-serif text-lg font-bold text-[var(--color-gold)]">👑</span>
              <h3 className="font-serif text-lg font-semibold tracking-wide text-[var(--color-ivory)]">
                Enquiry Bag
              </h3>
              <span className="rounded-full bg-[var(--color-gold)]/20 px-2 py-0.5 text-xs font-bold text-[var(--color-gold)]">
                {summary.itemCount}
              </span>
            </div>
            <button
              onClick={closeCart}
              className="rounded-full p-1.5 text-[var(--color-ivory)]/70 hover:bg-[var(--color-gold)]/15 hover:text-[var(--color-gold)] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          <div className="border-b border-[var(--color-gold)]/10 bg-[var(--color-emerald)]/60 px-6 py-3">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="flex items-center gap-1.5 text-[var(--color-gold)] font-medium">
                <Truck className="h-3.5 w-3.5" />
                {summary.isEligibleForFreeShipping ? (
                  <span className="text-[#25D366] font-semibold">
                    ✓ Free Pan-India Insured Delivery Unlocked!
                  </span>
                ) : (
                  <span>
                    Add <strong className="text-[var(--color-gold)]">{formatINR(summary.freeShippingGapInPaise)}</strong> for Free Delivery
                  </span>
                )}
              </span>
              <span className="text-[10px] text-[var(--color-ivory)]/60">{progressPercent}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-gold)]/20">
              <div
                className="h-full bg-gradient-to-r from-[var(--color-gold)] to-[#D4AF37] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[var(--color-gold)]/10">
            {summary.items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 text-[var(--color-gold)] mb-4">
                  <Sparkles className="h-8 w-8" />
                </div>
                <h4 className="font-serif text-lg font-semibold text-[var(--color-ivory)]">
                  Your cart is empty
                </h4>
                <p className="mt-1 text-xs text-[var(--color-ivory)]/70 max-w-xs">
                  Discover our pure Dehn Al Oudh, royal floral attars, and sanctuary bakhoor.
                </p>
                <button
                  onClick={closeCart}
                  className="mt-6 rounded-full border border-[var(--color-gold)] bg-[var(--color-gold)] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-emerald)] shadow-md hover:bg-[var(--color-gold)]/90 transition-all"
                >
                  Explore Signature Collection
                </button>
              </div>
            ) : (
              summary.items.map((item) => (
                <div key={item.variantId} className="flex gap-4 py-4">
                  {/* Thumbnail */}
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 flex items-center justify-center">
                    <span className="text-2xl">🏺</span>
                  </div>

                  {/* Details */}
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/products/${item.productSlug}`}
                          onClick={closeCart}
                          className="font-serif text-sm font-semibold text-[var(--color-ivory)] hover:text-[var(--color-gold)] transition-colors line-clamp-1"
                        >
                          {item.productName}
                        </Link>
                        <button
                          onClick={() => removeItem(item.variantId)}
                          className="text-[var(--color-ivory)]/40 hover:text-red-400 transition-colors p-1"
                          title="Remove item"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="text-[11px] text-[var(--color-gold)]/80 mt-0.5">
                        {item.variantTitle}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity Controls */}
                      <div className="flex items-center rounded border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10">
                        <button
                          onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                          className="px-2 py-1 text-xs hover:bg-[var(--color-gold)]/20 text-[var(--color-ivory)]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold text-[var(--color-gold)]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                          className="px-2 py-1 text-xs hover:bg-[var(--color-gold)]/20 text-[var(--color-ivory)]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      {/* Line Total */}
                      <span className="font-semibold text-sm text-[var(--color-ivory)]">
                        {formatINR(item.unitPriceInPaise * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Trigger */}
          {summary.items.length > 0 && (
            <div className="border-t border-[var(--color-gold)]/20 bg-[var(--color-emerald)]/95 px-6 py-4 space-y-3">
              {/* Coupon Applicator */}
              {summary.appliedCoupon ? (
                <div className="flex items-center justify-between rounded border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-3 py-1.5 text-xs">
                  <span className="flex items-center gap-1.5 text-[var(--color-gold)] font-medium">
                    <Tag className="h-3.5 w-3.5" />
                    Coupon <strong className="uppercase">{summary.appliedCoupon}</strong> Applied
                  </span>
                  <button
                    onClick={removeCoupon}
                    className="text-[10px] uppercase font-semibold text-red-400 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      placeholder="Promo code (e.g. MADINA10)"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="w-full rounded border border-[var(--color-gold)]/30 bg-[var(--color-emerald)]/70 px-3 py-1.5 text-xs text-[var(--color-ivory)] placeholder-[var(--color-ivory)]/40 focus:border-[var(--color-gold)] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/20 px-3 py-1.5 text-xs font-semibold text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[var(--color-emerald)] transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}
              {couponError && (
                <p className="text-[11px] text-red-400">{couponError}</p>
              )}

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs pt-2">
                <div className="flex justify-between text-[var(--color-ivory)]/70">
                  <span>Subtotal</span>
                  <span>{formatINR(summary.subtotalInPaise)}</span>
                </div>
                {summary.discountInPaise > 0 && (
                  <div className="flex justify-between text-[#25D366]">
                    <span>Privilege Discount</span>
                    <span>-{formatINR(summary.discountInPaise)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[var(--color-ivory)]/70">
                  <span>Pan-India Insured Shipping</span>
                  <span>
                    {summary.shippingInPaise === 0 ? (
                      <strong className="text-[#25D366]">FREE</strong>
                    ) : (
                      formatINR(summary.shippingInPaise)
                    )}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[var(--color-gold)]/20 pt-2 text-base font-bold text-[var(--color-gold)]">
                  <span className="font-serif">Total Payable</span>
                  <span>{formatINR(summary.totalInPaise)}</span>
                </div>
                <p className="text-[10px] text-[var(--color-ivory)]/50 text-right">
                  Includes all applicable Indian retail taxes (GST)
                </p>
              </div>

              {/* Enquiry Bag CTA */}
              <button
                onClick={openCheckout}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366] bg-[#25D366] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(37,211,102,0.3)] hover:bg-[#22c55e] transition-all"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Enquire via WhatsApp</span>
              </button>
              <p className="text-center text-[10px] text-[var(--color-ivory)]/45 mt-1.5">
                No payment on this website — owner confirms order on WhatsApp
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
