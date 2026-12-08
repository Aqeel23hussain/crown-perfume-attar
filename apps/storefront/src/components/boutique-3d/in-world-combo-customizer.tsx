'use client';

import React, { useState } from 'react';
import { X, ShoppingBag, MessageCircle, Check, Flame, Sparkles } from 'lucide-react';
import { SIGNATURE_FRAGRANCES } from '@crown/commerce-domain';
import { useCart } from '../../context/cart-context';

interface InWorldComboCustomizerProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export function InWorldComboCustomizer({
  isOpen,
  onClose,
  onSuccess,
}: InWorldComboCustomizerProps) {
  const allAttars = SIGNATURE_FRAGRANCES.filter((p) => p.product.category === 'attar_10ml');
  const [comboSelection, setComboSelection] = useState<string[]>([
    allAttars[0]?.product.id ?? '',
    allAttars[1]?.product.id ?? '',
    allAttars[2]?.product.id ?? '',
  ]);
  const [isAdded, setIsAdded] = useState(false);
  const { addItem } = useCart();

  if (!isOpen) return null;

  const formatINR = (paise: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(paise / 100);
  };

  const handleAdd = () => {
    const comboProd = SIGNATURE_FRAGRANCES.find((p) => p.product.category === 'combo_offer');
    if (!comboProd || !comboProd.variants[0]) return;
    const v = comboProd.variants[0];

    const selectedNames = comboSelection
      .map((id) => allAttars.find((a) => a.product.id === id)?.product.name)
      .filter(Boolean)
      .join(' + ');

    addItem({
      productId: comboProd.product.id,
      variantId: v.id,
      productSlug: comboProd.product.slug,
      productName: `Custom 3-Attar Trio (${selectedNames})`,
      variantTitle: v.title,
      format: v.format,
      unitPriceInPaise: v.priceInPaise,
      quantity: 1,
    });

    setIsAdded(true);
    if (onSuccess) onSuccess();
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 flex max-w-full pl-6 pointer-events-auto">
      <div className="w-screen max-w-md border-l border-[var(--color-gold)]/40 bg-[var(--color-emerald)]/95 text-[var(--color-ivory)] shadow-[0_0_50px_rgba(0,0,0,0.85)] backdrop-blur-xl flex flex-col justify-between overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--color-gold)]/20 p-5 bg-black/40">
          <div className="flex items-center gap-2">
            <span className="font-serif text-sm text-[var(--color-gold)]">👑</span>
            <span className="font-serif text-xs font-semibold uppercase tracking-wider text-[var(--color-gold)]">
              Sanctuary Vault Customizer
            </span>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-white/70 hover:bg-[var(--color-gold)]/20 hover:text-[var(--color-gold)] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--color-gold)]/30 bg-black/60 p-2 shadow-inner">
            <img
              src="/products/signature-combo-786.jpg"
              alt="3-Attar Royal Presentation Box"
              className="h-full w-full object-cover rounded-xl"
            />
          </div>

          <div>
            <div className="flex items-center gap-1.5 text-xs text-[var(--color-gold)] font-bold mb-1">
              <Flame className="h-4 w-4" />
              <span>Auspicious Special Offer (Code 786)</span>
            </div>
            <h2 className="font-serif text-2xl font-bold tracking-tight text-[var(--color-ivory)]">
              Majlis-e-Crown 3-Attar Royal Gift Set
            </h2>
            <p className="text-xs text-white/70 mt-1">
              Select any 3 pure concentrated 10ml attars. Hand-bottled and presented together in a gold-embossed velvet chest.
            </p>

            {/* Price Row */}
            {(() => {
              const regularPaise = comboSelection.reduce((sum, id) => {
                const found = allAttars.find((a) => a.product.id === id);
                return sum + (found?.variants[0]?.priceInPaise ?? 35000);
              }, 0);
              const comboPaise = 78600;
              const savingsPaise = Math.max(0, regularPaise - comboPaise);
              return (
                <div className="mt-4 flex items-baseline justify-between border-y border-[var(--color-gold)]/20 py-3">
                  <div>
                    <span className="text-[10px] text-white/50 uppercase block">Special Set Price</span>
                    <span className="font-serif text-2xl font-bold text-[var(--color-gold)]">{formatINR(comboPaise)}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-white/50 line-through">{formatINR(regularPaise)}</span>
                    <span className="block text-xs font-bold text-[#25D366]">
                      {savingsPaise > 0 ? `Save ${formatINR(savingsPaise)}` : 'Special 786 Offer'}
                    </span>
                  </div>
                </div>
              );
            })()}
          </div>

          {/* 3 Slot Selectors */}
          <div className="space-y-3">
            {[0, 1, 2].map((slotIdx) => {
              const currentId = comboSelection[slotIdx];
              const selected = allAttars.find((a) => a.product.id === currentId);
              return (
                <div key={slotIdx} className="rounded-xl border border-[var(--color-gold)]/30 bg-black/40 p-3">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-gold)]">
                      Attar #{slotIdx + 1}
                    </span>
                    {selected && (
                      <span className="text-[10px] text-white/60">
                        Individual {formatINR(selected.variants[0]?.priceInPaise ?? 0)}
                      </span>
                    )}
                  </div>
                  <select
                    value={currentId}
                    onChange={(e) => {
                      const next = [...comboSelection];
                      next[slotIdx] = e.target.value;
                      setComboSelection(next);
                    }}
                    className="w-full rounded-lg border border-[var(--color-gold)]/40 bg-[var(--color-emerald)] px-3 py-2 text-xs text-[var(--color-ivory)] focus:outline-none"
                  >
                    {allAttars.map((attar) => (
                      <option key={attar.product.id} value={attar.product.id} className="bg-black text-white">
                        {attar.product.name} ({attar.product.arabicName})
                      </option>
                    ))}
                  </select>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-[var(--color-gold)]/20 p-5 bg-black/40 space-y-2.5">
          <button
            onClick={handleAdd}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-[var(--color-gold)] bg-gradient-to-r from-[var(--color-gold)] to-[#D4AF37] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[var(--color-emerald)] shadow-lg hover:opacity-95 transition-all"
          >
            {isAdded ? (
              <>
                <Check className="h-4 w-4" />
                <span>Custom Trio Added to In-World Bag!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" />
                <span>Add Custom Trio to Bag • ₹786</span>
              </>
            )}
          </button>

          <a
            href={`https://wa.me/919825140115?text=${encodeURIComponent(
              `Salam Crown Perfume & Attar! I would like to order the Custom 3-Attar Royal Gift Set for ₹786 with: 1) ${
                allAttars.find((a) => a.product.id === comboSelection[0])?.product.name
              }, 2) ${
                allAttars.find((a) => a.product.id === comboSelection[1])?.product.name
              }, 3) ${
                allAttars.find((a) => a.product.id === comboSelection[2])?.product.name
              }.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366] bg-[#25D366]/15 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Order Trio on WhatsApp (9825140115)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
