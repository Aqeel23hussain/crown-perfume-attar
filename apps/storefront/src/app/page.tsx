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
  ShoppingBag,
  MessageCircle,
  Phone,
  Instagram,
  Eye,
  Check,
  Zap,
  Flame
} from 'lucide-react';
import { SIGNATURE_FRAGRANCES } from '@crown/commerce-domain';
import { useCart } from '../context/cart-context';
import { PincodeChecker } from '../components/pincode-checker';

export default function HomePage() {
  const { addItem, openCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'perfume_50ml' | 'attar_10ml' | 'combo_offer'>('all');
  const [selectedNoteFilter, setSelectedNoteFilter] = useState<string | null>(null);
  const [showPosterModal, setShowPosterModal] = useState(false);
  const [addedFeedbackId, setAddedFeedbackId] = useState<string | null>(null);

  const formatINR = (paise: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(paise / 100);
  };

  const categories = [
    { id: 'all', label: 'All Fragrances (21)' },
    { id: 'perfume_50ml', label: 'Perfumes 50ml Spray (11)' },
    { id: 'attar_10ml', label: 'Attars 10ml Pure Oil (9)' },
    { id: 'combo_offer', label: '★ Signature Combo (₹786)' },
  ] as const;

  const filteredFragrances = SIGNATURE_FRAGRANCES.filter((item) => {
    if (selectedCategory !== 'all' && item.product.category !== selectedCategory) {
      return false;
    }
    if (selectedNoteFilter) {
      const hasNote = 
        item.product.notes.top.some((n) => n.toLowerCase().includes(selectedNoteFilter.toLowerCase())) ||
        item.product.notes.heart.some((n) => n.toLowerCase().includes(selectedNoteFilter.toLowerCase())) ||
        item.product.notes.base.some((n) => n.toLowerCase().includes(selectedNoteFilter.toLowerCase()));
      if (!hasNote) return false;
    }
    return true;
  });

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
    setAddedFeedbackId(fragrance.product.id);
    setTimeout(() => setAddedFeedbackId(null), 1800);
  };

  const comboProduct = SIGNATURE_FRAGRANCES.find((p) => p.product.category === 'combo_offer');

  return (
    <div className="min-h-screen bg-[var(--color-emerald)] text-[var(--color-ivory)]">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[var(--color-gold)]/20 py-16 sm:py-24 lg:py-28">
        {/* Ambient Shimmer Background */}
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-[var(--color-gold)]/15 blur-[140px] pointer-events-none" />
        <div className="absolute -bottom-40 right-10 h-[450px] w-[500px] rounded-full bg-black/50 blur-[110px] pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          {/* Circular Crown Emblem */}
          <div className="mx-auto mb-6 flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center overflow-hidden rounded-full border-2 border-[var(--color-gold)] bg-black/60 p-2 shadow-[0_0_35px_rgba(197,160,89,0.45)] ring-4 ring-[var(--color-gold)]/20">
            <img
              src="/brand/crown-logo.png"
              alt="Crown Perfume & Attar Official Seal"
              className="h-full w-full object-contain"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          </div>

          {/* Calligraphy & Brand Header */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10 px-4 py-1.5 text-xs text-[var(--color-gold)] mb-4 shadow-sm">
            <span className="font-serif text-sm">👑</span>
            <span className="font-serif tracking-widest text-[11px] sm:text-xs uppercase font-semibold">
              Original Fragrance For Every Moment
            </span>
          </div>

          <h1 className="mx-auto max-w-4xl font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[var(--color-ivory)]">
            CROWN PERFUME & ATTAR
          </h1>

          <p className="mx-auto mt-2 font-serif text-lg sm:text-2xl text-[var(--color-gold)] tracking-widest">
            Royal Fragrance • Timeless Elegance
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-xs sm:text-sm leading-relaxed text-[var(--color-ivory)]/80">
            Luxury in Every Spray. Pure concentrated attars (10ml) and luxury designer & oriental perfumes (50ml). Authentic long-lasting formulations from ₹300 with Pan-India doorstep delivery.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/boutique"
              className="flex items-center gap-2 rounded-full border border-[var(--color-gold)] bg-gradient-to-r from-[var(--color-gold)] to-[#D4AF37] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[var(--color-emerald)] shadow-[0_0_25px_rgba(197,160,89,0.35)] hover:scale-105 transition-all"
            >
              <Compass className="h-4 w-4" />
              <span>Enter 3D Virtual Boutique</span>
            </Link>

            <a
              href="#catalog"
              className="flex items-center gap-2 rounded-full border border-[var(--color-gold)]/50 bg-[var(--color-gold)]/10 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-ivory)] hover:bg-[var(--color-gold)]/20 hover:text-[var(--color-gold)] transition-all"
            >
              <span>View All 20 Fragrances</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="https://wa.me/919825140115?text=Hello%20Crown%20Perfume%20%26%20Attar%2C%20I%20would%20like%20to%20order"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-[#25D366]/60 bg-[#25D366]/15 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all shadow-sm"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp: 9825140115</span>
            </a>

            <button
              onClick={() => setShowPosterModal(true)}
              className="flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/30 bg-black/30 px-4 py-3.5 text-xs font-medium text-[var(--color-gold)] hover:bg-[var(--color-gold)]/10 transition-all"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Official Poster</span>
            </button>
          </div>

          {/* Official Trust Badges from Client Poster */}
          <div className="mt-12 grid grid-cols-2 gap-3 border-t border-[var(--color-gold)]/15 pt-8 sm:grid-cols-5 max-w-5xl mx-auto">
            <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-[var(--color-gold)]/5 border border-[var(--color-gold)]/10">
              <span className="text-lg">💎</span>
              <p className="font-serif text-xs font-bold text-[var(--color-gold)] mt-1">100% Original</p>
              <p className="text-[10px] text-[var(--color-ivory)]/60">Genuine Formulations</p>
            </div>
            <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-[var(--color-gold)]/5 border border-[var(--color-gold)]/10">
              <span className="text-lg">✨</span>
              <p className="font-serif text-xs font-bold text-[var(--color-gold)] mt-1">Premium Quality</p>
              <p className="text-[10px] text-[var(--color-ivory)]/60">High Sillage & Depth</p>
            </div>
            <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-[var(--color-gold)]/5 border border-[var(--color-gold)]/10">
              <span className="text-lg">⏳</span>
              <p className="font-serif text-xs font-bold text-[var(--color-gold)] mt-1">Long Lasting</p>
              <p className="text-[10px] text-[var(--color-ivory)]/60">Up to 24hr Endurance</p>
            </div>
            <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-[var(--color-gold)]/5 border border-[var(--color-gold)]/10">
              <span className="text-lg">🏷️</span>
              <p className="font-serif text-xs font-bold text-[var(--color-gold)] mt-1">Best Price</p>
              <p className="text-[10px] text-[var(--color-ivory)]/60">Starting at ₹300</p>
            </div>
            <div className="col-span-2 sm:col-span-1 flex flex-col items-center justify-center p-2 rounded-lg bg-[var(--color-gold)]/5 border border-[var(--color-gold)]/10">
              <span className="text-lg">👑</span>
              <p className="font-serif text-xs font-bold text-[var(--color-gold)] mt-1">Trusted Brand</p>
              <p className="text-[10px] text-[var(--color-ivory)]/60">Pan-India Customer Love</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. AUSPICIOUS SIGNATURE COMBO OFFER (₹786) */}
      {comboProduct && (
        <section id="combo" className="relative py-16 border-b border-[var(--color-gold)]/20 bg-gradient-to-r from-black/80 via-[var(--color-emerald)]/90 to-black/80">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl border-2 border-[var(--color-gold)]/60 bg-gradient-to-b from-[#0b3326] to-[#041a13] p-6 sm:p-10 shadow-[0_0_50px_rgba(197,160,89,0.25)]">
              {/* Auspicious Badge */}
              <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-gold)] bg-[var(--color-gold)] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--color-emerald)] shadow-md">
                  <Flame className="h-3.5 w-3.5" />
                  <span>Auspicious Special Offer</span>
                </span>
              </div>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
                {/* Left: Combo Image & Bottle Trio */}
                <div className="lg:col-span-5 flex flex-col items-center justify-center">
                  <div className="relative flex h-60 w-full sm:h-72 items-center justify-center overflow-hidden rounded-2xl border border-[var(--color-gold)]/40 bg-black/50 p-4 shadow-xl">
                    <img
                      src="/products/signature-combo-786.png"
                      alt="Premium Attar Combo (3 Attar 10ml) - ₹786"
                      className="h-full w-full object-contain filter drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)]"
                      onError={(e) => {
                        e.currentTarget.src = '/products/combo-3-attar.png';
                      }}
                    />
                  </div>
                  <p className="mt-3 font-serif text-xs text-[var(--color-gold)] italic tracking-wider">
                    "Same Fragrance • More Happiness"
                  </p>
                </div>

                {/* Right: Offer Details & Instant Checkout */}
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <span className="font-serif text-xs font-bold uppercase tracking-widest text-[var(--color-gold)]">
                      COMBO OFFER • 3 ATTAR 10ML
                    </span>
                    <h2 className="mt-1 font-serif text-3xl sm:text-5xl font-bold text-[var(--color-ivory)]">
                      Premium Attar Combo
                    </h2>
                    <p className="mt-1 font-serif text-sm text-[var(--color-gold)]/90">
                      عرض العطور الملكي • 3 عطور 10 مل بسعر خاص 786
                    </p>

                    <div className="mt-4 flex items-baseline gap-4">
                      <span className="font-serif text-4xl sm:text-5xl font-extrabold text-[var(--color-gold)]">
                        ₹786
                      </span>
                      <span className="text-lg text-[var(--color-ivory)]/50 line-through">
                        ₹1,050
                      </span>
                      <span className="rounded-full bg-[#25D366]/20 border border-[#25D366]/40 px-3 py-1 text-xs font-bold text-[#25D366]">
                        Save ₹264
                      </span>
                    </div>

                    <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[var(--color-ivory)]/80">
                      Receive any 3 of our finest 10ml concentrated pure attar oils (such as Zohrana, Hajre Aswad, Ameer Al Oud, White Oud, Purple Oud, Shaya, or Gucci Guilty) in this auspicious signature bundle. 100% non-alcoholic and high longevity.
                    </p>

                    {/* Features checklist */}
                    <div className="mt-5 grid grid-cols-2 gap-2 text-xs text-[var(--color-ivory)]/80">
                      <div className="flex items-center gap-2">
                        <span className="text-[#25D366]">✓</span> 3 x 10ml Pure Attar Tolas
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[#25D366]">✓</span> 100% Concentrated Oil
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[#25D366]">✓</span> Auspicious 786 Pricing
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[#25D366]">✓</span> Pan-India Express Transit
                      </div>
                    </div>
                  </div>

                  {/* Combo Action Buttons */}
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => handleQuickAdd(comboProduct)}
                      className="flex items-center gap-2 rounded-full border border-[var(--color-gold)] bg-gradient-to-r from-[var(--color-gold)] to-[#D4AF37] px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-[var(--color-emerald)] shadow-[0_0_25px_rgba(197,160,89,0.3)] hover:scale-105 transition-all"
                    >
                      {addedFeedbackId === comboProduct.product.id ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span>Added to Cart!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="h-4 w-4" />
                          <span>Add Combo to Bag • ₹786</span>
                        </>
                      )}
                    </button>

                    <a
                      href="https://wa.me/919825140115?text=Hello%20Crown%20Perfume%20%26%20Attar%2C%20I%20want%20to%20order%20the%20Special%20Combo%20Offer%20(3%20Attar%2010ml%20for%20%E2%82%B9786)"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-full border border-[#25D366] bg-[#25D366]/20 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Order on WhatsApp</span>
                    </a>

                    <Link
                      href={`/products/${comboProduct.product.slug}`}
                      className="text-xs text-[var(--color-gold)] underline hover:text-[var(--color-ivory)] transition-colors py-2 px-1"
                    >
                      View Full Details
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. COMPLETE CATALOGUE SHOWCASE (20 PRODUCTS) */}
      <section id="catalog" className="py-20 border-b border-[var(--color-gold)]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="font-serif text-xs uppercase tracking-widest text-[var(--color-gold)]">
              Curated Fragrance Collection
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--color-ivory)] mt-1">
              Crown Perfumes & Pure Attars
            </h2>
            <p className="mt-2 text-xs text-[var(--color-ivory)]/70 max-w-xl mx-auto">
              Every single perfume and attar accurately crafted to the official Crown menu. Prices from ₹300 to ₹800 in integer paise arithmetic.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all ${
                  selectedCategory === cat.id
                    ? 'border border-[var(--color-gold)] bg-[var(--color-gold)] text-[var(--color-emerald)] font-bold shadow-md'
                    : 'border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/5 text-[var(--color-ivory)] hover:bg-[var(--color-gold)]/15'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Fragrances Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredFragrances.map((item) => {
              const { product, variants } = item;
              const primaryVariant = variants[0];
              const price = primaryVariant?.priceInPaise ?? 0;
              const isCombo = product.category === 'combo_offer';

              return (
                <div
                  key={product.id}
                  className={`group relative flex flex-col justify-between rounded-2xl border p-5 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(197,160,89,0.25)] ${
                    isCombo 
                      ? 'border-[var(--color-gold)] bg-gradient-to-b from-[var(--color-emerald)] to-black/70 ring-1 ring-[var(--color-gold)]' 
                      : 'border-[var(--color-gold)]/30 bg-[var(--color-emerald)]/70 hover:border-[var(--color-gold)]'
                  }`}
                >
                  <div>
                    {/* Header Tag & Category */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-serif text-xs text-[var(--color-gold)] line-clamp-1">
                        {product.arabicName}
                      </span>
                      <span className="rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[var(--color-gold)]">
                        {product.category === 'perfume_50ml' ? '50ml Spray' : product.category === 'attar_10ml' ? '10ml Attar' : 'Combo Set'}
                      </span>
                    </div>

                    {/* Bottle Visual Showcase from Poster */}
                    <Link href={`/products/${product.slug}`} className="block my-4">
                      <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--color-gold)]/20 bg-black/40 p-2 shadow-inner group-hover:border-[var(--color-gold)]/60 transition-colors">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="h-full w-full object-contain filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.85)] group-hover:scale-105 transition-transform"
                          onError={(e) => {
                            // Fallback container
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      </div>
                    </Link>

                    {/* Product Names */}
                    <Link href={`/products/${product.slug}`}>
                      <h3 className="font-serif text-lg font-bold text-[var(--color-ivory)] group-hover:text-[var(--color-gold)] transition-colors line-clamp-1">
                        {product.name}
                      </h3>
                    </Link>

                    <p className="font-serif text-[11px] text-[var(--color-gold)]/80 line-clamp-1 mt-0.5">
                      {product.subtitle}
                    </p>

                    <p className="mt-2 text-[11px] text-[var(--color-ivory)]/70 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Olfactory Notes Preview */}
                    <div className="mt-3 flex flex-wrap gap-1">
                      <span className="rounded bg-[var(--color-gold)]/10 px-1.5 py-0.5 text-[9px] text-[var(--color-gold)] font-medium">
                        {product.olfactoryFamily}
                      </span>
                      <span className="rounded bg-[var(--color-gold)]/10 px-1.5 py-0.5 text-[9px] text-[var(--color-gold)] font-medium">
                        {product.longevityHours}h Wear
                      </span>
                    </div>
                  </div>

                  {/* Price & Action Buttons */}
                  <div className="mt-5 border-t border-[var(--color-gold)]/15 pt-3">
                    <div className="flex items-baseline justify-between mb-3">
                      <div>
                        <span className="text-[9px] text-[var(--color-ivory)]/50 uppercase block">Price</span>
                        <p className="font-serif text-xl font-bold text-[var(--color-gold)]">
                          {formatINR(price)}
                        </p>
                      </div>
                      {primaryVariant?.compareAtPriceInPaise && (
                        <span className="text-[11px] text-[var(--color-ivory)]/50 line-through">
                          {formatINR(primaryVariant.compareAtPriceInPaise)}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleQuickAdd(item)}
                        className={`flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[var(--color-gold)] px-3 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                          addedFeedbackId === product.id
                            ? 'bg-[#25D366] text-black border-[#25D366]'
                            : 'bg-[var(--color-gold)] text-[var(--color-emerald)] hover:bg-[var(--color-gold)]/90'
                        }`}
                        title="Add to Cart"
                      >
                        {addedFeedbackId === product.id ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="h-3.5 w-3.5" />
                            <span>Add</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`https://wa.me/919825140115?text=${encodeURIComponent(`Hello Crown Perfume & Attar, I would like to order: ${product.name} for ${formatINR(price)}.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#25D366]/60 bg-[#25D366]/15 text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all"
                        title="WhatsApp Order"
                      >
                        <MessageCircle className="h-4 w-4" />
                      </a>

                      <Link
                        href={`/products/${product.slug}`}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10 text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-black transition-all"
                        title="View Details"
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CLIENT CONTACT & ATELIER INFO */}
      <section className="py-16 border-b border-[var(--color-gold)]/20 bg-black/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* WhatsApp Contact */}
            <div className="flex items-start gap-4 rounded-2xl border border-[#25D366]/30 bg-[#25D366]/5 p-6 backdrop-blur-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#25D366]/50 bg-[#25D366]/20 text-[#25D366]">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#25D366]">WhatsApp Order Desk</span>
                <h3 className="font-serif text-xl font-bold text-[var(--color-ivory)] mt-0.5">
                  9825140115
                </h3>
                <p className="text-xs text-[var(--color-ivory)]/70 mt-1">
                  Instant order booking, fragrance consultation & custom combo selection.
                </p>
                <a
                  href="https://wa.me/919825140115"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#25D366] hover:underline"
                >
                  Chat on WhatsApp &rarr;
                </a>
              </div>
            </div>

            {/* Calling Helpline */}
            <div className="flex items-start gap-4 rounded-2xl border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/5 p-6 backdrop-blur-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--color-gold)]/50 bg-[var(--color-gold)]/20 text-[var(--color-gold)]">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-gold)]">Direct Calling Helpline</span>
                <h3 className="font-serif text-xl font-bold text-[var(--color-ivory)] mt-0.5">
                  9998237861
                </h3>
                <p className="text-xs text-[var(--color-ivory)]/70 mt-1">
                  Direct phone inquiries, bulk gifting orders & delivery updates.
                </p>
                <a
                  href="tel:+919998237861"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-gold)] hover:underline"
                >
                  Call Now &rarr;
                </a>
              </div>
            </div>

            {/* Instagram Profile */}
            <div className="flex items-start gap-4 rounded-2xl border border-pink-500/30 bg-pink-500/5 p-6 backdrop-blur-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-pink-500/50 bg-pink-500/20 text-pink-400">
                <Instagram className="h-6 w-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-pink-400">Instagram Handle</span>
                <h3 className="font-serif text-xl font-bold text-[var(--color-ivory)] mt-0.5">
                  @saiyedfaizan23
                </h3>
                <p className="text-xs text-[var(--color-ivory)]/70 mt-1">
                  Follow Saiyed Mohammed Faizan for new batch releases and offers.
                </p>
                <a
                  href="https://instagram.com/saiyedfaizan23"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-pink-400 hover:underline"
                >
                  View Instagram Profile &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PAN-INDIA DELIVERY & PINCODE CHECKER */}
      <section className="py-20 border-b border-[var(--color-gold)]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
            <div>
              <span className="font-serif text-xs uppercase tracking-widest text-[var(--color-gold)]">
                Pan-India Transit
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--color-ivory)] mt-1">
                Insured Doorstep Express Delivery
              </h2>
              <p className="mt-4 text-xs leading-relaxed text-[var(--color-ivory)]/80">
                Every bottle of Crown perfume and attar is packed in shock-absorbing cushioned coffrets to ensure 100% leak-proof transit across India.
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--color-ivory)]/80">
                Free shipping on all orders ₹1,999+. Real-time SMS and WhatsApp dispatch notifications provided for every shipment.
              </p>

              <div className="mt-6 flex flex-wrap gap-4 text-xs text-[var(--color-gold)]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#25D366]" />
                  <span>100% Leak-Proof Guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-[#25D366]" />
                  <span>Insured Express Couriers</span>
                </div>
              </div>
            </div>

            {/* Delivery Checker Card */}
            <div className="rounded-2xl border border-[var(--color-gold)]/30 bg-[var(--color-emerald)]/90 p-8 shadow-2xl backdrop-blur-md">
              <h3 className="font-serif text-xl font-bold text-[var(--color-gold)] mb-2">
                Check Delivery Timeline to Your Pincode
              </h3>
              <p className="text-xs text-[var(--color-ivory)]/70 mb-6">
                Enter your 6-digit Indian postal code to check instant transit estimation.
              </p>

              <PincodeChecker />
            </div>
          </div>
        </div>
      </section>

      {/* 6. OFFICIAL MENU POSTER MODAL */}
      {showPosterModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setShowPosterModal(false)} className="fixed inset-0 bg-black/80 backdrop-blur-md" />
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--color-gold)]/50 bg-[var(--color-emerald)] p-4 text-[var(--color-ivory)] shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--color-gold)]/20 mb-4">
              <div>
                <h3 className="font-serif text-lg font-bold text-[var(--color-gold)]">
                  Crown Perfume & Attar — Official Menu Card
                </h3>
                <p className="text-[11px] text-[var(--color-ivory)]/70">
                  Promoted by Saiyed Mohammed Faizan (@saiyedfaizan23)
                </p>
              </div>
              <button
                onClick={() => setShowPosterModal(false)}
                className="rounded-full border border-[var(--color-gold)]/40 px-3 py-1 text-xs text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-black transition-colors"
              >
                Close
              </button>
            </div>
            <div className="overflow-hidden rounded-xl border border-[var(--color-gold)]/30">
              <img
                src="/brand/crown-menu-poster.jpg"
                alt="Crown Perfume & Attar Official Poster"
                className="w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
