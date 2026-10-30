'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Compass, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { BOUTIQUE_ZONES, type BoutiqueZone } from './zone-selector';
import { SIGNATURE_FRAGRANCES } from '@crown/commerce-domain';

export function BoutiqueFallback() {
  const [activeZone, setActiveZone] = useState<BoutiqueZone>('entrance');

  const zoneProducts = SIGNATURE_FRAGRANCES.filter((item) => {
    if (activeZone === 'entrance') return true;
    if (activeZone === 'perfume_gallery') return item.product.category === 'perfume_50ml';
    if (activeZone === 'attar_counter') return item.product.category === 'attar_10ml';
    if (activeZone === 'sanctuary_vault') return item.product.category === 'combo_offer' || item.product.isSignature;
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Fallback Notice */}
      <div className="mb-8 rounded-lg border border-[var(--color-gold)]/30 bg-[var(--color-emerald)]/70 p-6 text-center backdrop-blur-md">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10 text-[var(--color-gold)] mb-3">
          <Compass className="h-6 w-6" />
        </div>
        <h2 className="font-serif text-2xl font-bold text-[var(--color-gold)]">
          Madina Virtual Boutique (High-Fidelity 2D View)
        </h2>
        <p className="mt-1 text-xs text-[var(--color-ivory)]/75 max-w-lg mx-auto">
          Optimized for smooth performance and battery efficiency. Explore the 4 sacred zones of our Madina atelier below.
        </p>

        {/* Zone Pills */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {BOUTIQUE_ZONES.map((zone) => (
            <button
              key={zone.id}
              onClick={() => setActiveZone(zone.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                activeZone === zone.id
                  ? 'border border-[var(--color-gold)] bg-[var(--color-gold)] text-[var(--color-emerald)] shadow-md'
                  : 'border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 text-[var(--color-ivory)] hover:bg-[var(--color-gold)]/20'
              }`}
            >
              <span>{zone.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Zone Fragrance Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {zoneProducts.map(({ product, variants }) => {
          const minPrice = Math.min(...variants.map((v) => v.priceInPaise));
          const formattedPrice = new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0,
          }).format(minPrice / 100);

          return (
            <div
              key={product.id}
              className="group rounded-lg border border-[var(--color-gold)]/25 bg-[var(--color-emerald)]/80 p-5 shadow-lg backdrop-blur-sm transition-all hover:border-[var(--color-gold)] hover:shadow-[0_0_25px_rgba(197,160,89,0.2)]"
            >
              {/* Product Card Header */}
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-serif text-xs text-[var(--color-gold)]/80">
                    {product.arabicName}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[var(--color-ivory)] group-hover:text-[var(--color-gold)] transition-colors">
                    {product.name}
                  </h3>
                </div>
                <span className="rounded border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-2 py-0.5 text-[10px] font-semibold text-[var(--color-gold)]">
                  {product.olfactoryFamily}
                </span>
              </div>

              {/* Product Visual */}
              <div className="relative my-3 flex h-40 w-full items-center justify-center overflow-hidden rounded-lg border border-[var(--color-gold)]/20 bg-black/40 p-2">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="h-full w-full object-contain filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              </div>

              <p className="mt-2 text-xs text-[var(--color-ivory)]/70 line-clamp-2">
                {product.subtitle}
              </p>

              {/* Olfactory Notes Preview */}
              <div className="mt-4 flex flex-wrap gap-1">
                {product.notes.heart.slice(0, 3).map((note, idx) => (
                  <span
                    key={idx}
                    className="rounded bg-[var(--color-gold)]/10 px-2 py-0.5 text-[10px] text-[var(--color-gold)]"
                  >
                    {note}
                  </span>
                ))}
              </div>

              {/* Price & Action */}
              <div className="mt-6 flex items-center justify-between border-t border-[var(--color-gold)]/15 pt-3">
                <div>
                  <span className="text-[10px] text-[var(--color-ivory)]/50 uppercase">From</span>
                  <p className="font-serif text-base font-bold text-[var(--color-gold)]">
                    {formattedPrice}
                  </p>
                </div>

                <Link
                  href={`/products/${product.slug}`}
                  className="flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/15 px-4 py-2 text-xs font-semibold text-[var(--color-gold)] group-hover:bg-[var(--color-gold)] group-hover:text-[var(--color-emerald)] transition-all"
                >
                  <span>Experience</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
