'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { X, Plus, Minus, Trash2, MessageCircle, Sparkles } from 'lucide-react';
import { useCart } from '../context/cart-context';

export function CartDrawer() {
  const {
    isOpen,
    closeCart,
    openEnquiry,
    summary,
    updateQuantity,
    removeItem,
  } = useCart();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) closeCart();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const formatINR = (paise: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(paise / 100);

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Enquiry Bag"
    >
      <div
        onClick={closeCart}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
        <div className="flex w-screen max-w-md flex-col border-l border-[var(--color-gold)]/20 bg-[var(--color-emerald)] text-[var(--color-ivory)] shadow-2xl">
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
              aria-label="Close enquiry bag"
              className="rounded-full p-1.5 text-[var(--color-ivory)]/70 transition-colors hover:bg-[var(--color-gold)]/15 hover:text-[var(--color-gold)]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 divide-y divide-[var(--color-gold)]/10 overflow-y-auto px-6 py-4">
            {summary.items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 text-[var(--color-gold)]">
                  <Sparkles className="h-8 w-8" />
                </div>
                <h4 className="font-serif text-lg font-semibold text-[var(--color-ivory)]">
                  Your enquiry bag is empty
                </h4>
                <p className="mt-1 max-w-xs text-xs text-[var(--color-ivory)]/70">
                  Explore the collection and add fragrances you would like to enquire about.
                </p>
                <button
                  onClick={closeCart}
                  className="mt-6 rounded-full border border-[var(--color-gold)] bg-[var(--color-gold)] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-emerald)] shadow-md transition-all hover:bg-[var(--color-gold)]/90"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              summary.items.map((item) => (
                <div key={item.variantId} className="flex gap-4 py-4">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10">
                    <span className="text-2xl">🏺</span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/products/${item.productSlug}`}
                          onClick={closeCart}
                          className="line-clamp-1 font-serif text-sm font-semibold text-[var(--color-ivory)] transition-colors hover:text-[var(--color-gold)]"
                        >
                          {item.productName}
                        </Link>
                        <button
                          onClick={() => removeItem(item.variantId)}
                          aria-label={`Remove ${item.productName}`}
                          className="p-1 text-[var(--color-ivory)]/40 transition-colors hover:text-red-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[var(--color-gold)]/80">
                        {item.variantTitle}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center rounded border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10">
                        <button
                          onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                          aria-label={`Decrease ${item.productName} quantity`}
                          className="px-2 py-1 text-xs text-[var(--color-ivory)] hover:bg-[var(--color-gold)]/20"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold text-[var(--color-gold)]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                          aria-label={`Increase ${item.productName} quantity`}
                          className="px-2 py-1 text-xs text-[var(--color-ivory)] hover:bg-[var(--color-gold)]/20"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-[var(--color-ivory)]">
                        {formatINR(item.unitPriceInPaise * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {summary.items.length > 0 && (
            <div className="space-y-3 border-t border-[var(--color-gold)]/20 bg-[var(--color-emerald)]/95 px-6 py-4">
              <div className="flex justify-between text-sm">
                <span className="text-[var(--color-ivory)]/70">Displayed item subtotal</span>
                <strong className="text-[var(--color-gold)]">
                  {formatINR(summary.subtotalInPaise)}
                </strong>
              </div>
              <p className="text-[11px] leading-relaxed text-[var(--color-ivory)]/60">
                Prices are indicative. Availability, final price, delivery options and charges, and payment terms are confirmed by the owner on WhatsApp.
              </p>
              <button
                onClick={openEnquiry}
                className="mt-1 flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366] bg-[#25D366] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(37,211,102,0.3)] transition-all hover:bg-[#22c55e]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Enquire via WhatsApp</span>
              </button>
              <p className="mt-1 text-center text-[10px] text-[var(--color-ivory)]/45">
                No payment or order confirmation takes place on this website.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
