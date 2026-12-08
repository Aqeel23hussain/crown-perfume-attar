'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { 
  ArrowLeft, 
  ShoppingBag, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  Wind, 
  Award, 
  Check, 
  Minus, 
  Plus,
  MessageCircle,
  Phone,
  Rotate3d
} from 'lucide-react';
import { SIGNATURE_FRAGRANCES } from '@crown/commerce-domain';
import { useCart } from '../../../context/cart-context';
import { PincodeChecker } from '../../../components/pincode-checker';
import { Product3DModal } from '../../../components/product-3d-modal';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = use(params);
  const fragranceData = SIGNATURE_FRAGRANCES.find((item) => item.product.slug === slug);

  if (!fragranceData) {
    notFound();
  }

  const { product, variants } = fragranceData;
  const [selectedVariantId, setSelectedVariantId] = useState<string>(variants[0]?.id ?? '');
  const [quantity, setQuantity] = useState(1);
  const [isAddedFeedback, setIsAddedFeedback] = useState(false);
  const [is3DModalOpen, setIs3DModalOpen] = useState(false);
  const { addItem } = useCart();

  const selectedVariant = variants.find((v) => v.id === selectedVariantId) ?? variants[0];
  if (!selectedVariant) {
    notFound();
  }

  const formatINR = (paise: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(paise / 100);
  };

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      variantId: selectedVariant.id,
      productSlug: product.slug,
      productName: product.name,
      variantTitle: selectedVariant.title,
      format: selectedVariant.format,
      unitPriceInPaise: selectedVariant.priceInPaise,
      quantity,
    });
    setIsAddedFeedback(true);
    setTimeout(() => setIsAddedFeedback(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[var(--color-emerald)] text-[var(--color-ivory)] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <div className="mb-6 flex items-center gap-2 text-xs text-[var(--color-ivory)]/60">
          <Link href="/" className="hover:text-[var(--color-gold)] transition-colors">
            Storefront
          </Link>
          <span>/</span>
          <Link href="/#collection" className="hover:text-[var(--color-gold)] transition-colors">
            Signature Collection
          </Link>
          <span>/</span>
          <span className="text-[var(--color-gold)]">{product.name}</span>
        </div>

        {/* Main Product Showcase Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Left Column: Visual Flacon Display */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--color-gold)]/30 bg-gradient-to-b from-[var(--color-emerald)] to-[#041812] p-8 lg:p-16 shadow-2xl relative overflow-hidden">
            {/* Ambient Gold Glow */}
            <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[var(--color-gold)]/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[var(--color-gold)]/10 blur-3xl pointer-events-none" />

            {/* Central Luxury Emblem & Real Bottle Image */}
            <div className="relative flex flex-col items-center text-center">
              <div className="relative flex h-64 w-48 sm:h-72 sm:w-56 items-center justify-center overflow-hidden rounded-xl border border-[var(--color-gold)]/40 bg-black/40 p-3 shadow-[0_0_40px_rgba(197,160,89,0.3)] mb-4 transition-transform hover:scale-105">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="h-full w-full object-contain filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
                  onError={(e) => {
                    // Fallback to placeholder if needed
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>

              {/* 3D Flacon Studio Modal Trigger */}
              <button
                type="button"
                onClick={() => setIs3DModalOpen(true)}
                className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/60 bg-[var(--color-gold)]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[var(--color-gold)] shadow-md hover:bg-[var(--color-gold)] hover:text-black transition-all"
              >
                <Rotate3d className="h-4 w-4" />
                <span>Launch 3D Flacon Studio</span>
              </button>
              <span className="font-serif text-sm tracking-widest text-[var(--color-gold)] mb-1">
                {product.arabicName}
              </span>
              <h2 className="font-serif text-2xl font-bold tracking-wider text-[var(--color-ivory)]">
                {product.name}
              </h2>
              <p className="mt-1 text-xs text-[var(--color-ivory)]/70 max-w-xs">
                {product.origin}
              </p>
            </div>

            {/* Metrics Bar */}
            <div className="mt-10 grid w-full grid-cols-2 gap-4 border-t border-[var(--color-gold)]/20 pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 text-[var(--color-gold)]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase text-[var(--color-ivory)]/60">Longevity</span>
                  <p className="text-xs font-bold text-[var(--color-gold)]">
                    {product.longevityHours} Hours Endurance
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 text-[var(--color-gold)]">
                  <Wind className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase text-[var(--color-ivory)]/60">Sillage</span>
                  <p className="text-xs font-bold text-[var(--color-gold)]">
                    {product.sillage}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Information & Purchase Controls */}
          <div className="flex flex-col justify-between">
            <div>
              {/* Category & Title */}
              <div className="flex items-center gap-2 mb-2">
                <span className="rounded border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-gold)]">
                  {product.category.replace(/_/g, ' ')}
                </span>
                <span className="text-xs text-[var(--color-ivory)]/60">•</span>
                <span className="text-xs text-[var(--color-gold)]/80 font-medium">
                  {product.olfactoryFamily}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-ivory)]">
                {product.name}
              </h1>
              <p className="font-serif text-base text-[var(--color-gold)] mt-1">
                {product.subtitle}
              </p>

              {/* Price Display */}
              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-serif text-3xl font-bold text-[var(--color-gold)]">
                  {formatINR(selectedVariant.priceInPaise)}
                </span>
                {selectedVariant.compareAtPriceInPaise && (
                  <span className="text-sm text-[var(--color-ivory)]/50 line-through">
                    {formatINR(selectedVariant.compareAtPriceInPaise)}
                  </span>
                )}
                {selectedVariant.compareAtPriceInPaise && (
                  <span className="rounded bg-[#25D366]/20 px-2 py-0.5 text-xs font-semibold text-[#25D366]">
                    Save {formatINR(selectedVariant.compareAtPriceInPaise - selectedVariant.priceInPaise)}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[var(--color-ivory)]/60 mt-1">
                Inclusive of all taxes. Free Pan-India Delivery on orders ₹1,999+.
              </p>

              {/* Description & Story */}
              <div className="mt-6 space-y-3 text-xs leading-relaxed text-[var(--color-ivory)]/80 border-t border-[var(--color-gold)]/15 pt-5">
                <p>{product.description}</p>
                <p className="italic text-[var(--color-gold)]/90">{product.story}</p>
              </div>

              {/* Format Selection */}
              <div className="mt-6 border-t border-[var(--color-gold)]/15 pt-5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-gold)] mb-3">
                  Select Format & Presentation
                </label>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {variants.map((v) => {
                    const isSelected = v.id === selectedVariantId;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVariantId(v.id)}
                        className={`flex flex-col justify-between rounded-lg border p-3 text-left transition-all ${
                          isSelected
                            ? 'border-[var(--color-gold)] bg-[var(--color-gold)]/20 shadow-md ring-1 ring-[var(--color-gold)]'
                            : 'border-[var(--color-gold)]/25 bg-[var(--color-gold)]/5 hover:border-[var(--color-gold)]/50'
                        }`}
                      >
                        <div>
                          <p className={`text-xs font-semibold line-clamp-1 ${isSelected ? 'text-[var(--color-gold)]' : 'text-[var(--color-ivory)]'}`}>
                            {v.title}
                          </p>
                          <span className="text-[10px] text-[var(--color-ivory)]/60">
                            {v.capacityMl} {v.format === 'bakhoor_chips' ? 'g' : 'ml'}
                          </span>
                        </div>
                        <p className="mt-2 font-serif text-sm font-bold text-[var(--color-gold)]">
                          {formatINR(v.priceInPaise)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity & Add to Cart Controls */}
              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[var(--color-gold)]/15 pt-5">
                {/* Quantity */}
                <div className="flex items-center rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10 p-1">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--color-ivory)] hover:bg-[var(--color-gold)]/20"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-xs font-bold text-[var(--color-gold)]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--color-ivory)] hover:bg-[var(--color-gold)]/20"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={handleAddToCart}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[var(--color-gold)] bg-gradient-to-r from-[var(--color-gold)] to-[#D4AF37] px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-[var(--color-emerald)] shadow-[0_0_20px_rgba(197,160,89,0.25)] hover:opacity-95 transition-all"
                >
                  {isAddedFeedback ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" />
                      <span>Add to Bag • {formatINR(selectedVariant.priceInPaise * quantity)}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Direct WhatsApp & Call Ordering Options */}
              <div className="mt-3 flex w-full flex-col gap-2.5 sm:flex-row">
                <a
                  href={`https://wa.me/919825140115?text=${encodeURIComponent(`Hello Crown Perfume & Attar, I would like to order: ${product.name} (${selectedVariant.title}) x ${quantity} for ${formatINR(selectedVariant.priceInPaise * quantity)}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[#25D366] bg-[#25D366]/15 px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#25D366] shadow-sm hover:bg-[#25D366] hover:text-white transition-all"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Order on WhatsApp (9825140115)</span>
                </a>
                <a
                  href="tel:+919998237861"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10 px-5 py-3 text-xs font-semibold text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-black transition-all"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call 9998237861</span>
                </a>
              </div>

              {/* PIN Code Serviceability Checker */}
              <div className="mt-6">
                <PincodeChecker />
              </div>

              {/* Olfactory Notes Pyramid */}
              <div className="mt-8 rounded-xl border border-[var(--color-gold)]/20 bg-[var(--color-gold)]/5 p-5">
                <h3 className="font-serif text-sm font-semibold tracking-wider text-[var(--color-gold)] mb-3">
                  Olfactory Notes Architecture
                </h3>
                <div className="space-y-3 text-xs">
                  <div>
                    <span className="font-semibold text-[var(--color-ivory)]/70 uppercase text-[10px] block mb-1">
                      Top Notes (Initial Radiance)
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {product.notes.top.map((note, i) => (
                        <span key={i} className="rounded bg-[var(--color-gold)]/15 px-2.5 py-1 text-xs text-[var(--color-gold)]">
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="font-semibold text-[var(--color-ivory)]/70 uppercase text-[10px] block mb-1">
                      Heart Notes (The Soul)
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {product.notes.heart.map((note, i) => (
                        <span key={i} className="rounded bg-[var(--color-gold)]/15 px-2.5 py-1 text-xs text-[var(--color-gold)]">
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="font-semibold text-[var(--color-ivory)]/70 uppercase text-[10px] block mb-1">
                      Base Notes (Enduring Presence)
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {product.notes.base.map((note, i) => (
                        <span key={i} className="rounded bg-[var(--color-gold)]/15 px-2.5 py-1 text-xs text-[var(--color-gold)]">
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Application Ritual */}
              <div className="mt-6 rounded-xl border border-[var(--color-gold)]/20 bg-[var(--color-gold)]/5 p-5">
                <h3 className="font-serif text-sm font-semibold tracking-wider text-[var(--color-gold)] mb-1">
                  Sacred Application Ritual
                </h3>
                <p className="text-xs leading-relaxed text-[var(--color-ivory)]/75">
                  {product.applicationRitual}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive 3D Flacon Studio Modal */}
      {is3DModalOpen && (
        <Product3DModal
          productData={fragranceData}
          onClose={() => setIs3DModalOpen(false)}
        />
      )}
    </div>
  );
}
