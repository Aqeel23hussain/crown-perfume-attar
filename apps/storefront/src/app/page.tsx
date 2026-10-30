'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Compass, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Award, 
  Truck, 
  Clock, 
  Wind, 
  CheckCircle2, 
  ShoppingBag,
  Heart
} from 'lucide-react';
import { SIGNATURE_FRAGRANCES } from '@crown/commerce-domain';
import { useCart } from '../context/cart-context';
import { PincodeChecker } from '../components/pincode-checker';

export default function HomePage() {
  const { addItem, openCart } = useCart();
  const [selectedNoteFilter, setSelectedNoteFilter] = useState<string | null>(null);

  const formatINR = (paise: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(paise / 100);
  };

  const allNotes = [
    'Cambodi Agarwood Smoke',
    'Taif Mountain Rose Dew',
    'Celestial White Musk',
    'Golden Fossil Amber',
    'Saffron Stigmas',
    'Frankincense Tears',
  ];

  const filteredFragrances = selectedNoteFilter
    ? SIGNATURE_FRAGRANCES.filter(
        (f) =>
          f.product.notes.top.some((n) => n.includes(selectedNoteFilter)) ||
          f.product.notes.heart.some((n) => n.includes(selectedNoteFilter)) ||
          f.product.notes.base.some((n) => n.includes(selectedNoteFilter))
      )
    : SIGNATURE_FRAGRANCES;

  const handleQuickAdd = (fragrance: typeof SIGNATURE_FRAGRANCES[0]) => {
    const v = fragrance.variants[0];
    if (!v) return;
    addItem({
      productId: fragrance.product.id,
      variantId: v.id,
      productSlug: fragrance.product.slug,
      productName: fragrance.product.name,
      variantTitle: v.title,
      format: v.format,
      unitPriceInPaise: v.priceInPaise,
      quantity: 1,
    });
  };

  return (
    <div className="min-h-screen bg-[var(--color-emerald)] text-[var(--color-ivory)]">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[var(--color-gold)]/20 py-20 lg:py-32">
        {/* Ambient Shimmer Background */}
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-[var(--color-gold)]/10 blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-40 right-10 h-[400px] w-[500px] rounded-full bg-[#041812] blur-[100px] pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          {/* Sacred Arabic Calligraphy Header */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-4 py-1.5 text-xs text-[var(--color-gold)] mb-6 shadow-sm">
            <span className="font-serif text-sm">👑</span>
            <span className="font-serif tracking-widest text-[11px] sm:text-xs">
              تاج العطور والعود • حِرفَة المَدِينَة المُنَوَّرَة
            </span>
          </div>

          <h1 className="mx-auto max-w-4xl font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[var(--color-ivory)]">
            Royal Arabian Fragrances from the City of Light
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--color-ivory)]/75">
            Handcrafted pure Dehn Al Oudh, artisanal Taif rose attars, and sacred sanctuary bakhoor. Distilled in copper alembics without alcohol for true Arabian nobility and spiritual serenity.
          </p>

          {/* Dual CTAs */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/boutique"
              className="flex items-center gap-2 rounded-full border border-[var(--color-gold)] bg-gradient-to-r from-[var(--color-gold)] to-[#D4AF37] px-8 py-4 text-xs font-bold uppercase tracking-wider text-[var(--color-emerald)] shadow-[0_0_30px_rgba(197,160,89,0.35)] hover:scale-105 transition-all"
            >
              <Compass className="h-4 w-4" />
              <span>Enter 3D Virtual Boutique</span>
            </Link>

            <a
              href="#collection"
              className="flex items-center gap-2 rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10 px-8 py-4 text-xs font-semibold uppercase tracking-wider text-[var(--color-ivory)] hover:bg-[var(--color-gold)]/20 hover:text-[var(--color-gold)] transition-all"
            >
              <span>Explore Collection</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Quick Value Metrics */}
          <div className="mt-16 grid grid-cols-2 gap-4 border-t border-[var(--color-gold)]/15 pt-8 sm:grid-cols-4 max-w-4xl mx-auto">
            <div className="text-center">
              <p className="font-serif text-2xl font-bold text-[var(--color-gold)]">100%</p>
              <p className="text-[11px] text-[var(--color-ivory)]/60">Alcohol-Free Pure Oils</p>
            </div>
            <div className="text-center">
              <p className="font-serif text-2xl font-bold text-[var(--color-gold)]">25 Yrs</p>
              <p className="text-[11px] text-[var(--color-ivory)]/60">Aged Vintage Oudh</p>
            </div>
            <div className="text-center">
              <p className="font-serif text-2xl font-bold text-[var(--color-gold)]">Pan-India</p>
              <p className="text-[11px] text-[var(--color-ivory)]/60">Free Shipping ₹1,999+</p>
            </div>
            <div className="text-center">
              <p className="font-serif text-2xl font-bold text-[var(--color-gold)]">Dual</p>
              <p className="text-[11px] text-[var(--color-ivory)]/60">Gateway & WhatsApp</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SIGNATURE COLLECTION SHOWCASE */}
      <section id="collection" className="py-20 border-b border-[var(--color-gold)]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="font-serif text-xs uppercase tracking-widest text-[var(--color-gold)]">
              The Crown Hallmarks
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--color-ivory)] mt-1">
              Six Sacred Signature Fragrances
            </h2>
            <p className="mt-2 text-xs text-[var(--color-ivory)]/70 max-w-lg mx-auto">
              Each flacon and tola is individually blended and aged to deliver unrivaled longevity, royal projection, and timeless character.
            </p>
          </div>

          {/* Fragrances Grid */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredFragrances.map((item) => {
              const { product, variants } = item;
              const primaryVariant = variants[0];
              const minPrice = Math.min(...variants.map((v) => v.priceInPaise));

              return (
                <div
                  key={product.id}
                  className="group relative flex flex-col justify-between rounded-2xl border border-[var(--color-gold)]/25 bg-[var(--color-emerald)]/70 p-6 shadow-xl backdrop-blur-sm transition-all hover:border-[var(--color-gold)] hover:shadow-[0_0_30px_rgba(197,160,89,0.25)]"
                >
                  <div>
                    {/* Visual Emblem Header */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-serif text-sm text-[var(--color-gold)]">
                        {product.arabicName}
                      </span>
                      <span className="rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-gold)]">
                        {product.category.replace(/_/g, ' ')}
                      </span>
                    </div>

                    {/* Flacon Icon */}
                    <div className="my-6 flex justify-center">
                      <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 text-4xl shadow-md group-hover:scale-110 transition-transform">
                        🏺
                      </div>
                    </div>

                    <Link href={`/products/${product.slug}`}>
                      <h3 className="font-serif text-xl font-bold text-[var(--color-ivory)] group-hover:text-[var(--color-gold)] transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="font-serif text-xs text-[var(--color-gold)]/80 mt-1">
                      {product.subtitle}
                    </p>
                    <p className="mt-3 text-xs text-[var(--color-ivory)]/70 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Notes Preview */}
                    <div className="mt-4 flex flex-wrap gap-1">
                      {product.notes.heart.map((note, i) => (
                        <span
                          key={i}
                          className="rounded bg-[var(--color-gold)]/10 px-2 py-0.5 text-[10px] text-[var(--color-gold)] font-medium"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Price & Actions */}
                  <div className="mt-6 border-t border-[var(--color-gold)]/15 pt-4 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-[var(--color-ivory)]/50 uppercase">From</span>
                      <p className="font-serif text-lg font-bold text-[var(--color-gold)]">
                        {formatINR(minPrice)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleQuickAdd(item)}
                        className="rounded-full border border-[var(--color-gold)]/40 p-2 text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[var(--color-emerald)] transition-all"
                        title="Quick Add to Bag"
                      >
                        <ShoppingBag className="h-4 w-4" />
                      </button>
                      <Link
                        href={`/products/${product.slug}`}
                        className="rounded-full border border-[var(--color-gold)] bg-[var(--color-gold)] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--color-emerald)] hover:bg-[var(--color-gold)]/90 transition-all"
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE OLFACTORY NOTES EXPLORER */}
      <section id="notes" className="py-20 border-b border-[var(--color-gold)]/20 bg-[var(--color-emerald)]/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-serif text-xs uppercase tracking-widest text-[var(--color-gold)]">
            Olfactory Architecture
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--color-ivory)] mt-1">
            Explore by Sacred Note
          </h2>
          <p className="mt-2 text-xs text-[var(--color-ivory)]/70 max-w-lg mx-auto">
            Filter our catalog by signature botanical resins, rare Taif florals, and aged animalic accords.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            <button
              onClick={() => setSelectedNoteFilter(null)}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
                selectedNoteFilter === null
                  ? 'border border-[var(--color-gold)] bg-[var(--color-gold)] text-[var(--color-emerald)] shadow-md'
                  : 'border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/5 text-[var(--color-ivory)] hover:bg-[var(--color-gold)]/15'
              }`}
            >
              All Fragrances
            </button>
            {allNotes.map((note) => {
              const isSelected = selectedNoteFilter === note;
              return (
                <button
                  key={note}
                  onClick={() => setSelectedNoteFilter(isSelected ? null : note)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                    isSelected
                      ? 'border border-[var(--color-gold)] bg-[var(--color-gold)] text-[var(--color-emerald)] font-bold shadow-md'
                      : 'border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/5 text-[var(--color-ivory)] hover:bg-[var(--color-gold)]/15'
                  }`}
                >
                  {note}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HERITAGE & MADINA SHARIF TRADITION */}
      <section id="heritage" className="py-20 border-b border-[var(--color-gold)]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
            <div>
              <span className="font-serif text-xs uppercase tracking-widest text-[var(--color-gold)]">
                Our Madina Heritage
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--color-ivory)] mt-1">
                Centuries of Sacred Arabian Perfumery
              </h2>
              <p className="mt-4 text-xs leading-relaxed text-[var(--color-ivory)]/80">
                In the cool arcades surrounding the Prophet's Mosque in Madina Sharif, the art of blending natural attars has flourished for centuries. Crown preserves this sacred heritage by honoring traditional hydro-distillation and slow barrel aging.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[var(--color-ivory)]/80">
                Every drop of our Dehn Al Oudh is extracted from wild heartwood, free from petrochemical extenders, artificial fixatives, or commercial alcohol. The result is an intimate, evolving fragrance that becomes one with your skin.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-lg border border-[var(--color-gold)]/20 bg-[var(--color-gold)]/5 p-4">
                  <h4 className="font-serif text-sm font-bold text-[var(--color-gold)]">
                    Copper Alembics
                  </h4>
                  <p className="text-[11px] text-[var(--color-ivory)]/70 mt-1">
                    Slow low-temperature steam extraction preserving subtle top note volatiles.
                  </p>
                </div>
                <div className="rounded-lg border border-[var(--color-gold)]/20 bg-[var(--color-gold)]/5 p-4">
                  <h4 className="font-serif text-sm font-bold text-[var(--color-gold)]">
                    Oak Barrel Maturation
                  </h4>
                  <p className="text-[11px] text-[var(--color-ivory)]/70 mt-1">
                    Quarter-century aging smoothing harsh edges into deep velvety balsam.
                  </p>
                </div>
              </div>
            </div>

            {/* Delivery Checker Card */}
            <div className="rounded-2xl border border-[var(--color-gold)]/30 bg-[var(--color-emerald)]/90 p-8 shadow-2xl backdrop-blur-md">
              <h3 className="font-serif text-xl font-bold text-[var(--color-gold)] mb-2">
                Pan-India Insured Express Delivery
              </h3>
              <p className="text-xs text-[var(--color-ivory)]/70 mb-6">
                All fragrances are dispatched in tamper-evident sealed presentation coffrets with doorstep transit insurance. Check delivery timelines to your city below.
              </p>

              <PincodeChecker />

              <div className="mt-6 flex items-center justify-between text-[11px] text-[var(--color-ivory)]/60 border-t border-[var(--color-gold)]/15 pt-4">
                <span>Free shipping on all orders ₹1,999+</span>
                <span className="text-[#25D366] font-semibold">100% Transit Safe</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
