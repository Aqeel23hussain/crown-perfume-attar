'use client';

import React, { useState } from 'react';
import { X, ShoppingBag, MessageCircle, Clock, Wind, Check, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { type SeedProductWithVariants } from '@crown/commerce-domain';
import { useCart } from '../../context/cart-context';

interface InWorldProductDossierProps {
  fragranceData: SeedProductWithVariants | null;
  onClose: () => void;
  onAddToCartSuccess?: () => void;
}

export function InWorldProductDossier({
  fragranceData,
  onClose,
  onAddToCartSuccess,
}: InWorldProductDossierProps) {
  const [isAdded, setIsAdded] = useState(false);
  const { addItem } = useCart();

  if (!fragranceData) return null;

  const { product, variants } = fragranceData;
  const primaryVariant = variants[0];
  const price = primaryVariant?.priceInPaise ?? 0;

  const formatINR = (paise: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(paise / 100);
  };

  const handleAdd = () => {
    if (!primaryVariant) return;
    addItem({
      productId: product.id,
      variantId: primaryVariant.id,
      productSlug: product.slug,
      productName: product.name,
      variantTitle: primaryVariant.title,
      format: primaryVariant.format,
      unitPriceInPaise: primaryVariant.priceInPaise,
      quantity: 1,
    });
    setIsAdded(true);
    if (onAddToCartSuccess) onAddToCartSuccess();
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 flex max-w-full pl-6 pointer-events-auto">
      <div className="w-screen max-w-md border-l border-[var(--color-gold)]/40 bg-[var(--color-emerald)]/95 text-[var(--color-ivory)] shadow-[0_0_50px_rgba(0,0,0,0.8)] backdrop-blur-xl flex flex-col justify-between overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--color-gold)]/20 p-5 bg-black/30">
          <div className="flex items-center gap-2">
            <span className="font-serif text-sm text-[var(--color-gold)]">👑</span>
            <span className="font-serif text-xs font-semibold uppercase tracking-wider text-[var(--color-gold)]">
              Madina Boutique Shelf Inspection
            </span>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-[var(--color-ivory)]/70 hover:bg-[var(--color-gold)]/20 hover:text-[var(--color-gold)] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5">
          {/* Visual Showcase */}
          <div className="relative flex h-52 w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--color-gold)]/30 bg-black/50 p-3 shadow-inner">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="h-full w-full object-contain filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.9)] transition-transform hover:scale-105"
            />
            <span className="absolute top-3 left-3 rounded-full bg-black/60 px-2.5 py-0.5 text-[9px] font-bold text-[var(--color-gold)] border border-[var(--color-gold)]/30">
              {product.category === 'perfume_50ml' ? '50ml Extrait Flacon' : product.category === 'attar_10ml' ? '10ml Crystal Tola' : 'Gift Set'}
            </span>
          </div>

          {/* Titles & Pricing */}
          <div>
            <span className="font-serif text-xs text-[var(--color-gold)]">
              {product.arabicName}
            </span>
            <h2 className="font-serif text-2xl font-bold tracking-tight text-[var(--color-ivory)]">
              {product.name}
            </h2>
            <p className="font-serif text-xs text-[var(--color-gold)]/80 mt-0.5">
              {product.subtitle}
            </p>

            {/* Price Row */}
            <div className="mt-3 flex items-baseline gap-3">
              <span className="font-serif text-2xl font-bold text-[var(--color-gold)]">
                {formatINR(price)}
              </span>
              {primaryVariant?.compareAtPriceInPaise && (
                <span className="text-xs text-white/50 line-through">
                  {formatINR(primaryVariant.compareAtPriceInPaise)}
                </span>
              )}
              {primaryVariant?.compareAtPriceInPaise && (
                <span className="rounded bg-[#25D366]/20 px-2 py-0.5 text-[10px] font-bold text-[#25D366]">
                  Save {formatINR(primaryVariant.compareAtPriceInPaise - price)}
                </span>
              )}
            </div>
            <p className="text-[10px] text-white/60 mt-1">
              <strong className="text-[#25D366]">Available for Enquiry</strong> • Displayed price indicative; final price &amp; availability confirmed via WhatsApp
            </p>
          </div>

          {/* Story & Description */}
          <div className="border-t border-[var(--color-gold)]/15 pt-4 space-y-2 text-xs text-white/80 leading-relaxed">
            <p>{product.description}</p>
            <p className="italic text-[var(--color-gold)]/90">{product.story}</p>
          </div>

          {/* Olfactory Notes Architecture */}
          <div className="rounded-xl border border-[var(--color-gold)]/20 bg-black/30 p-4 space-y-2.5 text-xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-gold)] block">
              Olfactory Pyramid Architecture
            </span>
            <div>
              <span className="text-[10px] text-white/50 block">Top Notes</span>
              <p className="text-[var(--color-gold)] font-medium">{product.notes.top.join(' • ')}</p>
            </div>
            <div>
              <span className="text-[10px] text-white/50 block">Heart Notes</span>
              <p className="text-white/90 font-medium">{product.notes.heart.join(' • ')}</p>
            </div>
            <div>
              <span className="text-[10px] text-white/50 block">Base Notes</span>
              <p className="text-[var(--color-gold)] font-medium">{product.notes.base.join(' • ')}</p>
            </div>
          </div>

          {/* Performance Bar */}
          <div className="grid grid-cols-2 gap-3 border-t border-[var(--color-gold)]/15 pt-4 text-xs">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[var(--color-gold)]" />
              <div>
                <span className="text-[9px] text-white/50 uppercase block">Endurance</span>
                <span className="font-bold text-[var(--color-gold)]">{product.longevityHours} Hours</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Wind className="h-4 w-4 text-[var(--color-gold)]" />
              <div>
                <span className="text-[9px] text-white/50 uppercase block">Projection</span>
                <span className="font-bold text-[var(--color-gold)]">{product.sillage}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="border-t border-[var(--color-gold)]/20 p-5 bg-black/40 space-y-2.5">
          <button
            onClick={handleAdd}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-[var(--color-gold)] bg-gradient-to-r from-[var(--color-gold)] to-[#D4AF37] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[var(--color-emerald)] shadow-lg hover:opacity-95 transition-all"
          >
            {isAdded ? (
              <>
                <Check className="h-4 w-4" />
                <span>Added to Persistent Cart!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" />
                <span>Add to In-World Bag • {formatINR(price)}</span>
              </>
            )}
          </button>

          <a
            href={`https://wa.me/919825140115?text=${encodeURIComponent(
              `Salam Crown Perfume & Attar! I am inspecting ${product.name} inside the 3D Virtual Boutique and want to order it for ${formatINR(price)}.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366] bg-[#25D366]/15 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Order on WhatsApp (9825140115)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
