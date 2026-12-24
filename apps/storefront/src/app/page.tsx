'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Compass, 
  Sparkles, 
  ArrowRight, 
  ShoppingBag,
  MessageCircle,
  Phone,
  Instagram,
  Volume2,
  VolumeX,
  Check,
  Flame,
  Rotate3d,
  CheckCircle2,
  Sliders,
  Eye,
  ShieldCheck,
  Clock,
  Wind
} from 'lucide-react';
import { ATTAR_COMBO_RULES, SIGNATURE_FRAGRANCES, validateAttarComboSelection, type SeedProductWithVariants } from '@crown/commerce-domain';
import { useCart } from '../context/cart-context';
import { RoyalMotionStage } from '../components/royal-motion-stage';
import { RoyalMenuBoard } from '../components/royal-menu-board';
import { AmbientGoldMotion, MotionAtelierReel, RoyalMarqueeRibbon } from '../components/motion-showcase';
import { CategorizedVideoShowcase } from '../components/categorized-video-showcase';
import { AllFiveKnowledgeSection } from '../components/all-five-knowledge';
import { ThreeDTiltCard } from '../components/three-d-tilt-card';
import { motion } from 'motion/react';

// Bespoke Web Audio Synthesizer for Pure Luxury Resonance
class LuxurySoundFX {
  private ctx: AudioContext | null = null;
  public enabled: boolean = false;

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Pure crystal flacon chime
  public playChime(freq: number = 880) {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.5, this.ctx.currentTime + 0.15);
    gain.gain.setValueAtTime(0.06, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.4);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.4);
  }

  // Resonant Solfeggio 528Hz golden gong for combo unlocks & bag additions
  public playComboChime() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;
    const chords = [528, 792, 1056];
    chords.forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx!.currentTime + idx * 0.04);
      gain.gain.setValueAtTime(0.08, this.ctx!.currentTime + idx * 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx!.currentTime + 1.2);
      osc.connect(gain);
      gain.connect(this.ctx!.destination);
      osc.start(this.ctx!.currentTime + idx * 0.04);
      osc.stop(this.ctx!.currentTime + 1.2);
    });
  }
}

const soundFX = new LuxurySoundFX();

export default function HomePage() {
  const { addItem } = useCart();
  const [catalogViewMode, setCatalogViewMode] = useState<'poster_board' | 'salon'>('poster_board');
  const [activeTab, setActiveTab] = useState<'perfumes' | 'attars' | 'combo'>('perfumes');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [addedFeedbackId, setAddedFeedbackId] = useState<string | null>(null);
  const [inspect3DProduct, setInspect3DProduct] = useState<SeedProductWithVariants | null>(null);

  // Separate catalogue categories; actual formats come from each variant.
  const perfumes = SIGNATURE_FRAGRANCES.filter((p) => p.product.category === 'perfume_50ml');
  const attars = SIGNATURE_FRAGRANCES.filter((p) => p.product.category === 'attar_10ml');
  const comboOffer = SIGNATURE_FRAGRANCES.find((p) => p.product.category === 'combo_offer');

  const getPriceRange = (items: SeedProductWithVariants[]) => {
    const prices = items.flatMap((item) => item.variants.map((variant) => variant.priceInPaise));
    if (!prices.length) return 'Confirm on WhatsApp';
    return `${formatINR(Math.min(...prices))}–${formatINR(Math.max(...prices))}`;
  };

  const perfumePriceRange = getPriceRange(perfumes);
  const attarPriceRange = getPriceRange(attars);

  // Interactive 3-Attar Velvet Tray State
  const [comboSlots, setComboSlots] = useState<string[]>([
    attars[0]?.product.id ?? '',
    attars[1]?.product.id ?? '',
    attars[2]?.product.id ?? '',
  ]);
  const [activeSlotToSelect, setActiveSlotToSelect] = useState<number>(0);

  function formatINR(paise: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(paise / 100);
  }

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundFX.enabled = next;
    if (next) soundFX.playComboChime();
  };

  const handleQuickAdd = (fragrance: SeedProductWithVariants) => {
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
    soundFX.playComboChime();
    setTimeout(() => setAddedFeedbackId(null), 2000);
  };

  const isComboSelectionValid = validateAttarComboSelection(comboSlots);

  const handleComboAdd = () => {
    if (!comboOffer || !comboOffer.variants[0] || !isComboSelectionValid) return;
    const v = comboOffer.variants[0];
    const selectedNames = comboSlots
      .map((id) => attars.find((a) => a.product.id === id)?.product.name)
      .filter(Boolean)
      .join(' + ');

    addItem({
      productId: comboOffer.product.id,
      variantId: `${v.id}:${comboSlots.join('-')}`,
      productSlug: comboOffer.product.slug,
      productName: comboOffer.product.posterName,
      variantTitle: `${v.title} — ${selectedNames}`,
      format: v.format,
      unitPriceInPaise: v.priceInPaise,
      quantity: 1,
    });
    setAddedFeedbackId(comboOffer.product.id);
    soundFX.playComboChime();
    setTimeout(() => setAddedFeedbackId(null), 2200);
  };

  const comboPriceInPaise = comboOffer?.variants[0]?.priceInPaise ?? 0;
  const comboPriceLabel = comboPriceInPaise ? formatINR(comboPriceInPaise) : 'Confirm on WhatsApp';
  const selectedComboNames = comboSlots
    .map((id) => attars.find((a) => a.product.id === id)?.product.name)
    .filter((name): name is string => Boolean(name));

  return (
    <div className="min-h-screen bg-[#041812] text-[#FDFBF7] selection:bg-[#C5A059] selection:text-black">
      {/* 1. MONUMENTAL CINEMATIC HERO */}
      <section className="relative overflow-hidden border-b border-[#C5A059]/25 pt-12 pb-24 sm:pt-20 sm:pb-32 lg:pt-28 lg:pb-36">
        {/* Ambient Motion Graphics: Floating Gold Motes & Rotating Rings */}
        <AmbientGoldMotion />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top Audio Toggle & Sovereign Insignia */}
          <div className="flex items-center justify-between mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C5A059]/40 bg-[#C5A059]/10 px-4 py-1.5 backdrop-blur-md">
              <span className="font-serif text-base">👑</span>
              <span className="font-serif tracking-[0.25em] text-[10px] sm:text-xs uppercase font-semibold text-[#D4AF37]">
                تاج العطور والعود • Crown Fragrance House
              </span>
            </div>

            <button
              onClick={toggleSound}
              className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                soundEnabled
                  ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.4)]'
                  : 'border-[#C5A059]/30 bg-black/40 text-white/60 hover:text-[#D4AF37]'
              }`}
              title="Toggle Crystal Resonance Audio"
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              <span>{soundEnabled ? 'Sensory Audio: ON' : 'Sound: Off'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            {/* Left Monumental Typography & Narrative */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="lg:col-span-7 text-left"
            >
              <span className="font-serif text-sm sm:text-base tracking-[0.26em] uppercase text-[#D4AF37] block mb-2 font-medium">
                Ahmedabad Fragrance House • Perfumes &amp; Attars
              </span>

              <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-gold-foil leading-[1.02]">
                CROWN PERFUME &amp; ATTAR
              </h1>

              <p className="mt-3 font-serif text-xl sm:text-3xl text-white/90 tracking-wide font-normal">
                Fragrance For Every Moment
              </p>

              <p className="mt-5 max-w-xl text-xs sm:text-sm leading-relaxed text-white/80">
                Explore the Crown catalogue in Ahmedabad. Browse {perfumes.length} 50ml perfumes ({perfumePriceRange}) and {attars.length} attar products ({attarPriceRange}). Displayed prices are indicative; confirm availability, final price, product details and delivery options on WhatsApp.
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#catalog"
                  onMouseEnter={() => soundFX.playChime(1046)}
                  className="flex items-center gap-2.5 rounded-full border border-[#D4AF37] bg-gradient-to-r from-[#D4AF37] via-[#F5DE96] to-[#C5A059] px-8 py-4 text-xs font-bold uppercase tracking-wider text-[#041812] shadow-[0_0_28px_rgba(212,175,55,0.35)] hover:scale-[1.02] transition-transform"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Explore Royal Collection</span>
                </a>

                <a
                  href="#combostudio"
                  onMouseEnter={() => soundFX.playChime(786)}
                  className="flex items-center gap-2 rounded-full border border-[#C5A059]/60 bg-[#C5A059]/15 px-6 py-4 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C5A059]/25 hover:text-[#D4AF37] transition-all"
                >
                  <Sparkles className="h-4 w-4 text-[#D4AF37]" />
                  <span>3-Attar Gift Set ({comboPriceLabel})</span>
                </a>

                <a
                  href="https://wa.me/919825140115?text=Hello%20Crown%20Perfume%20%26%20Attar%2C%20I%20would%20like%20to%20order"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full border border-[#25D366]/70 bg-[#25D366]/15 px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all shadow-md"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp: 9825140115</span>
                </a>
              </div>

              {/* Atelier Pillars (3D Tilt + Gold Glare) */}
              <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 max-w-xl">
                <ThreeDTiltCard maxTilt={10} scale={1.04} className="rounded-xl border border-[#C5A059]/40 bg-black/50 p-3.5 backdrop-blur-md">
                  <p className="font-serif text-xl font-bold text-[#D4AF37]">Curated</p>
                  <p className="text-[10px] text-white/75 uppercase tracking-wider mt-0.5">Fragrance Selection</p>
                </ThreeDTiltCard>
                <ThreeDTiltCard maxTilt={10} scale={1.04} className="rounded-xl border border-[#C5A059]/40 bg-black/50 p-3.5 backdrop-blur-md">
                  <p className="font-serif text-xl font-bold text-[#D4AF37]">₹300 - ₹800</p>
                  <p className="text-[10px] text-white/75 uppercase tracking-wider mt-0.5">Displayed Catalogue Range</p>
                </ThreeDTiltCard>
                <ThreeDTiltCard maxTilt={10} scale={1.04} className="rounded-xl border border-[#C5A059]/40 bg-black/50 p-3.5 backdrop-blur-md">
                  <p className="font-serif text-xl font-bold text-[#D4AF37]">{comboPriceLabel}</p>
                  <p className="text-[10px] text-white/75 uppercase tracking-wider mt-0.5">3-Attar Gift Set</p>
                </ThreeDTiltCard>
                <ThreeDTiltCard maxTilt={10} scale={1.04} className="rounded-xl border border-[#C5A059]/40 bg-black/50 p-3.5 backdrop-blur-md">
                  <p className="font-serif text-xl font-bold text-[#D4AF37]">WhatsApp</p>
                  <p className="text-[10px] text-white/75 uppercase tracking-wider mt-0.5">Owner-Confirmed Enquiry</p>
                </ThreeDTiltCard>
              </div>
            </motion.div>

            {/* Right: Royal Motion Graphics Showcase Stage */}
            <div className="lg:col-span-5 flex justify-center w-full">
              <RoyalMotionStage onChime={() => soundFX.playChime(1046)} />
            </div>
          </div>
        </div>
      </section>

      {/* 1A. ROYAL GOLD MARQUEE RIBBON */}
      <RoyalMarqueeRibbon />

      {/* 1B. MOTION GRAPHICS ATELIER REEL (using curated product imagery) */}
      <MotionAtelierReel />

      {/* 1C. CATEGORIZED OFFICIAL INSTAGRAM REELS & PRODUCT VIDEOS */}
      <CategorizedVideoShowcase />

      {/* 2. THE GRAND PARFUMERIE SALON (FAITHFUL TO CLIENT'S GOLD-BORDERED POSTER) */}
      <section id="catalog" className="relative py-20 sm:py-28 border-b border-[#C5A059]/25 mashrabiya-pattern">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="font-serif text-xs uppercase tracking-[0.25em] text-[#D4AF37]">
              👑 Crown Fragrance Menu • WhatsApp Enquiries
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-gold-foil mt-1.5">
              The Sovereign Collection
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-white/75 max-w-xl mx-auto">
              Fragrance For Every Moment. Explore the catalogue and contact the owner directly on WhatsApp for availability, final pricing and delivery details.
            </p>

            {/* Master Catalog Presentation Switcher */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => {
                  setCatalogViewMode('poster_board');
                  soundFX.playChime(1046);
                }}
                className={`flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider transition-all ${
                  catalogViewMode === 'poster_board'
                    ? 'border-2 border-[#D4AF37] bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#C5A059] text-black shadow-[0_0_30px_rgba(212,175,55,0.45)] scale-105'
                    : 'border border-[#C5A059]/40 bg-black/60 text-white/80 hover:border-[#D4AF37] hover:text-[#D4AF37]'
                }`}
              >
                <Sparkles className="h-4 w-4" />
                <span>📜 Royal Menu Board (Exact Poster Twin)</span>
              </button>

              <button
                onClick={() => {
                  setCatalogViewMode('salon');
                  soundFX.playChime(880);
                }}
                className={`flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider transition-all ${
                  catalogViewMode === 'salon'
                    ? 'border-2 border-[#D4AF37] bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#C5A059] text-black shadow-[0_0_30px_rgba(212,175,55,0.45)] scale-105'
                    : 'border border-[#C5A059]/40 bg-black/60 text-white/80 hover:border-[#D4AF37] hover:text-[#D4AF37]'
                }`}
              >
                <Sliders className="h-4 w-4" />
                <span>🏛️ Haute Parfumerie Salon (Detailed Dossier)</span>
              </button>
            </div>
          </div>

          {/* VIEW MODE 1: THE EXACT ROYAL GILDED MENU BOARD */}
          {catalogViewMode === 'poster_board' && (
            <RoyalMenuBoard
              onInspect3D={setInspect3DProduct}
              onAudioChime={(freq) => soundFX.playChime(freq)}
              onAudioGong={() => soundFX.playComboChime()}
            />
          )}

          {/* VIEW MODE 2: TABBED EDITORIAL SALON */}
          {catalogViewMode === 'salon' && (
            <>
              {/* Salon Navigation Tabs */}
              <div className="mb-10 flex items-center justify-center gap-3">
                <button
                  onClick={() => {
                    setActiveTab('perfumes');
                    soundFX.playChime(800);
                  }}
                  className={`flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
                    activeTab === 'perfumes'
                      ? 'border border-[#D4AF37] bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg scale-105'
                      : 'border border-[#C5A059]/30 bg-black/40 text-white/80 hover:bg-[#C5A059]/20 hover:text-[#D4AF37]'
                  }`}
                >
                  <span>50ml Perfumes ({perfumes.length})</span>
                </button>

                <button
                  onClick={() => {
                    setActiveTab('attars');
                    soundFX.playChime(700);
                  }}
                  className={`flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
                    activeTab === 'attars'
                      ? 'border border-[#D4AF37] bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg scale-105'
                      : 'border border-[#C5A059]/30 bg-black/40 text-white/80 hover:bg-[#C5A059]/20 hover:text-[#D4AF37]'
                  }`}
                >
                  <span>Attar Products ({attars.length})</span>
                </button>

                <a
                  href="#combostudio"
                  onClick={() => soundFX.playChime(786)}
                  className="flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all"
                >
                  <Flame className="h-3.5 w-3.5" />
                  <span>3-Attar Gift Set {comboPriceLabel}</span>
                </a>
              </div>

          {/* TAB 1: 50ML PERFUMES (13 ITEMS) */}
          {activeTab === 'perfumes' && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {perfumes.map((item) => {
                const { product, variants } = item;
                const price = variants[0]?.priceInPaise ?? 0;

                return (
                  <div
                    key={product.id}
                    className="group relative flex flex-col justify-between rounded-2xl border border-[#C5A059]/30 bg-gradient-to-b from-[#06231a] to-[#02100b] p-5 shadow-xl transition-all duration-300 hover:border-[#D4AF37] hover:shadow-[0_0_30px_rgba(212,175,55,0.25)] hover:-translate-y-1"
                  >
                    <div>
                      {/* Top Bar: Arabic & Size Pill */}
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="font-serif text-[#D4AF37] text-[11px] font-semibold">
                          {product.arabicName}
                        </span>
                        <span className="rounded-full border border-[#C5A059]/40 bg-black/60 px-2 py-0.5 text-[9px] font-mono text-[#D4AF37] uppercase">
                          50ml Spray
                        </span>
                      </div>

                      {/* Image Showcase */}
                      <div className="relative my-3 flex h-52 w-full items-center justify-center overflow-hidden rounded-xl border border-[#C5A059]/20 bg-black/60 p-3 shadow-inner">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="h-full w-full object-contain filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.9)] group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            e.currentTarget.src = '/products/crown-imperial-786.jpg';
                          }}
                        />

                        {/* 3D Inspect Trigger */}
                        <button
                          onClick={() => {
                            setInspect3DProduct(item);
                            soundFX.playChime(950);
                          }}
                          className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 rounded-full bg-black/80 px-2.5 py-1 text-[10px] font-bold text-[#D4AF37] border border-[#C5A059]/40 backdrop-blur-md hover:bg-[#D4AF37] hover:text-black transition-all"
                          title="Inspect 3D Crystal Model"
                        >
                          <Rotate3d className="h-3 w-3" />
                          <span>3D</span>
                        </button>
                      </div>

                      {/* Name & Pricing */}
                      <div className="mt-3">
                        <div className="flex items-baseline justify-between gap-2">
                          <div>
                            <span className="block text-[11px] font-bold uppercase tracking-wider text-[#D4AF37]">
                              {product.posterName}
                            </span>
                            <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-tight">
                              {product.name}
                            </h3>
                          </div>
                          <span className="font-serif text-xl font-bold text-gold-foil">
                            {formatINR(price)}
                          </span>
                        </div>
                        <p className="text-[11px] text-white/65 mt-1 line-clamp-2">
                          {product.subtitle}
                        </p>
                      </div>

                      {/* Olfactory Notes Capsule */}
                      <div className="mt-3 rounded-lg border border-white/5 bg-black/40 p-2 text-[10px] text-white/70">
                        <span className="text-[#D4AF37] font-semibold">Notes: </span>
                        <span>{product.notes.top.slice(0, 2).join(', ')} • {product.notes.heart[0]}</span>
                      </div>
                    </div>

                    {/* Actions: Add to Bag & WhatsApp */}
                    <div className="mt-5 grid grid-cols-2 gap-2 border-t border-[#C5A059]/15 pt-3">
                      <button
                        onClick={() => handleQuickAdd(item)}
                        className="flex items-center justify-center gap-1.5 rounded-full border border-[#D4AF37] bg-gradient-to-r from-[#D4AF37] to-[#C5A059] py-2 text-xs font-bold uppercase tracking-wider text-black shadow-md hover:brightness-110 transition-all"
                      >
                        {addedFeedbackId === product.id ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-black" />
                            <span>Added!</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="h-3.5 w-3.5 text-black" />
                            <span>Add</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`https://wa.me/919825140115?text=${encodeURIComponent(
                          `Hello Crown Perfume & Attar! I would like to enquire about ${product.name} (${variants[0]?.title ?? variants[0]?.format ?? '50ml Perfume'}). Displayed price: ${formatINR(price)}. Please confirm current availability, final price and delivery options.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1 rounded-full border border-[#25D366]/60 bg-[#25D366]/15 py-2 text-xs font-semibold text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>Enquire</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 2: ATTAR PRODUCTS (CATALOGUE-DRIVEN) */}
          {activeTab === 'attars' && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {attars.map((item) => {
                const { product, variants } = item;
                const price = variants[0]?.priceInPaise ?? 0;

                return (
                  <div
                    key={product.id}
                    className="group relative flex flex-col justify-between rounded-2xl border border-[#C5A059]/30 bg-gradient-to-b from-[#08281d] to-[#02100b] p-5 shadow-xl transition-all duration-300 hover:border-[#D4AF37] hover:shadow-[0_0_30px_rgba(212,175,55,0.25)] hover:-translate-y-1"
                  >
                    <div>
                      {/* Top Bar: Arabic & Tola Pill */}
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="font-serif text-[#D4AF37] text-[11px] font-semibold">
                          {product.arabicName}
                        </span>
                        <span className="rounded-full border border-[#C5A059]/40 bg-black/60 px-2.5 py-0.5 text-[9px] font-mono text-[#D4AF37] uppercase">
                          10ml Attar
                        </span>
                      </div>

                      {/* Tola Bottle Showcase */}
                      <div className="relative my-3 flex h-56 w-full items-center justify-center overflow-hidden rounded-xl border border-[#C5A059]/20 bg-black/60 p-3 shadow-inner">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="h-full w-full object-contain filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.9)] group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            e.currentTarget.src = '/products/crown-imperial-786.jpg';
                          }}
                        />

                        {/* Fragrance Family */}
                        <div className="absolute top-2.5 left-2.5 rounded-full bg-black/75 px-2 py-0.5 text-[9px] text-white/80 border border-white/10 backdrop-blur-md">
                          {product.olfactoryFamily}
                        </div>

                        {/* 3D Inspect Trigger */}
                        <button
                          onClick={() => {
                            setInspect3DProduct(item);
                            soundFX.playChime(950);
                          }}
                          className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 rounded-full bg-black/80 px-2.5 py-1 text-[10px] font-bold text-[#D4AF37] border border-[#C5A059]/40 backdrop-blur-md hover:bg-[#D4AF37] hover:text-black transition-all"
                          title="Inspect 3D Attar Tola"
                        >
                          <Rotate3d className="h-3 w-3" />
                          <span>3D</span>
                        </button>
                      </div>

                      {/* Name & Pricing */}
                      <div className="mt-3">
                        <div className="flex items-baseline justify-between gap-2">
                          <div>
                            <span className="block text-[11px] font-bold uppercase tracking-wider text-[#D4AF37]">
                              {product.posterName}
                            </span>
                            <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-tight">
                              {product.name}
                            </h3>
                          </div>
                          <span className="font-serif text-xl font-bold text-gold-foil">
                            {formatINR(price)}
                          </span>
                        </div>
                        <p className="text-[11px] text-white/65 mt-1 line-clamp-2">
                          {product.description}
                        </p>
                      </div>

                      {/* Olfactory Pyramid */}
                      <div className="mt-3 rounded-lg border border-white/5 bg-black/40 p-2 text-[10px] text-white/70">
                        <span className="text-[#D4AF37] font-semibold">Resins & Notes: </span>
                        <span>{product.notes.heart.join(', ')} • {product.notes.base[0]}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-5 grid grid-cols-2 gap-2 border-t border-[#C5A059]/15 pt-3">
                      <button
                        onClick={() => handleQuickAdd(item)}
                        className="flex items-center justify-center gap-1.5 rounded-full border border-[#D4AF37] bg-gradient-to-r from-[#D4AF37] to-[#C5A059] py-2 text-xs font-bold uppercase tracking-wider text-black shadow-md hover:brightness-110 transition-all"
                      >
                        {addedFeedbackId === product.id ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-black" />
                            <span>Added!</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="h-3.5 w-3.5 text-black" />
                            <span>Add</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`https://wa.me/919825140115?text=${encodeURIComponent(
                          `Hello Crown Perfume & Attar! I would like to enquire about ${product.name} (${variants[0]?.title ?? variants[0]?.format ?? 'Attar'}). Displayed price: ${formatINR(price)}. Please confirm current availability, final price and delivery options.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1 rounded-full border border-[#25D366]/60 bg-[#25D366]/15 py-2 text-xs font-semibold text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>Enquire</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
            </>
          )}
        </div>
      </section>

      {/* 3. THREE-ATTAR GIFT SET BUILDER */}
      <section id="combostudio" className="relative py-20 sm:py-28 border-b border-[#C5A059]/25 bg-gradient-to-b from-black via-[#06231A] to-black">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37] bg-[#D4AF37]/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-2">
              <Flame className="h-4 w-4 text-[#D4AF37]" />
              <span>Choose Your Selection • Three-Attar Gift Set</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[var(--color-gold)]">
              {comboOffer?.product.posterName ?? '3-Attar Gift Set'} — Build Your Gift Set
            </h2>
            <p className="mt-3 text-sm sm:text-base font-semibold text-white/90 max-w-2xl mx-auto">
              Choose three eligible 10ml attars from the current catalogue. The listed gift-set price is shown below; the owner confirms selected items, availability, final quote and delivery terms on WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center rounded-3xl border-2 border-[#D4AF37]/60 bg-[#06231A] p-5 sm:p-8 shadow-xl">
            {/* Left: The 3 Physical Velvet Alcoves */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <span className="font-serif text-sm sm:text-base font-extrabold uppercase tracking-wider text-[#D4AF37] mb-3">
                Your Custom 3-Attar Selection
              </span>

              {/* 3 Velvet Bottle Podiums */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3 w-full max-w-lg bg-[#041812] p-3.5 sm:p-4 rounded-2xl border-2 border-[#C5A059]/40">
                {[0, 1, 2].map((slotIdx) => {
                  const attarId = comboSlots[slotIdx];
                  const selected = attars.find((a) => a.product.id === attarId);
                  const isSlotActive = activeSlotToSelect === slotIdx;

                  return (
                    <div
                      key={slotIdx}
                      onClick={() => setActiveSlotToSelect(slotIdx)}
                      className={`relative flex flex-col items-center justify-between rounded-xl border-2 p-2.5 sm:p-3 cursor-pointer ${
                        isSlotActive
                          ? 'border-[#D4AF37] bg-[#D4AF37]/15 ring-2 ring-[#D4AF37]'
                          : 'border-[#C5A059]/30 bg-black/40 hover:border-[#C5A059]'
                      }`}
                    >
                      <span className="text-xs font-mono text-[#D4AF37] uppercase font-bold">
                        Slot #{slotIdx + 1}
                      </span>

                      <div className="my-2 h-24 w-16 flex items-center justify-center overflow-hidden">
                        {selected ? (
                          <img
                            src={selected.product.imageUrl}
                            alt={selected.product.name}
                            className="h-full w-full object-contain"
                          />
                        ) : (
                          <span className="text-white/60 text-sm font-serif font-bold">Empty</span>
                        )}
                      </div>

                      <div className="text-center w-full">
                        <p className="font-serif text-sm sm:text-base font-extrabold text-white leading-tight line-clamp-2">
                          {selected?.product.name ?? 'Select'}
                        </p>
                        <p className="text-base sm:text-lg text-[#D4AF37] font-mono font-black mt-0.5">
                          {selected ? formatINR(selected.variants[0]?.priceInPaise ?? 0) : '—'}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Pricing & Live Savings Counter */}
              <div className="mt-6 flex items-center justify-between w-full max-w-lg px-2">
                <div>
                  <span className="text-xs font-bold text-white/80 uppercase block">Displayed Gift Set Price</span>
                  <p className="font-serif text-4xl sm:text-5xl font-black text-[#D4AF37]">{comboPriceLabel}</p>
                </div>
                <div className="max-w-[12rem] text-right text-xs leading-relaxed text-white/65">
                  Final price and eligible selections are confirmed by the owner on WhatsApp.
                </div>
              </div>
            </div>

            {/* Right: Attar Selector Gallery */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3 border-b border-[#C5A059]/30 pb-2">
                  <span className="font-serif text-sm font-extrabold uppercase tracking-wider text-[#D4AF37]">
                    Tap an Attar for Slot #{activeSlotToSelect + 1}
                  </span>
                  <span className="text-xs font-bold text-white/80">{attars.length} Attar Products</span>
                </div>

                {/* Attar Grid Pills */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[380px] overflow-y-auto pr-1">
                  {attars.map((attar) => {
                    const pricePaise = attar.variants[0]?.priceInPaise ?? 0;
                    const isEligible = pricePaise <= ATTAR_COMBO_RULES.maxUnitPriceInPaise;
                    const isAlreadySelected = comboSlots[activeSlotToSelect] === attar.product.id;
                    const isPickedElsewhere = comboSlots.some(
                      (id, idx) => idx !== activeSlotToSelect && id === attar.product.id
                    );
                    const isDisabled = !isEligible || isPickedElsewhere;

                    return (
                      <button
                        key={attar.product.id}
                        disabled={isDisabled}
                        onClick={() => {
                          if (isDisabled) return;
                          const next = [...comboSlots];
                          next[activeSlotToSelect] = attar.product.id;
                          setComboSlots(next);
                          soundFX.playChime(600 + activeSlotToSelect * 200);
                          setActiveSlotToSelect((prev) => (prev + 1) % 3);
                        }}
                        className={`flex items-center gap-3 rounded-xl border-2 p-3 text-left ${
                          isDisabled
                            ? 'border-[#C5A059]/20 bg-black/20 opacity-55 cursor-not-allowed'
                            : isAlreadySelected
                              ? 'border-[#D4AF37] bg-[#D4AF37]/15'
                              : 'border-[#C5A059]/35 bg-black/40 hover:border-[#D4AF37]'
                        }`}
                      >
                        <div className="h-12 w-10 shrink-0 overflow-hidden">
                          <img
                            src={attar.product.imageUrl}
                            alt={attar.product.name}
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-serif text-base font-extrabold text-white leading-tight truncate">
                            {attar.product.name}
                          </p>
                          <div className="flex items-center justify-between gap-2 mt-0.5">
                            <span className="text-xs font-medium text-white/75 truncate">
                              {!isEligible
                                ? 'Not eligible for this gift set'
                                : isPickedElsewhere
                                  ? 'Already in another slot'
                                  : attar.product.arabicName}
                            </span>
                            <span className="font-mono text-base font-black text-[#D4AF37] shrink-0">
                              {formatINR(pricePaise)}
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Enquiry Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  onClick={handleComboAdd}
                  disabled={!isComboSelectionValid}
                  aria-disabled={!isComboSelectionValid}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[#D4AF37] bg-gradient-to-r from-[#D4AF37] via-[#F5DE96] to-[#C5A059] px-8 py-4 text-xs font-bold uppercase tracking-wider text-black shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:scale-105 transition-all disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:scale-100"
                >
                  {addedFeedbackId === comboOffer?.product.id ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Gift Set Added to Enquiry Bag!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" />
                      <span>Add Gift Set to Enquiry Bag • {comboPriceLabel}</span>
                    </>
                  )}
                </button>

                <a
                  href={`https://wa.me/919825140115?text=${encodeURIComponent(
                    `Hello Crown Perfume & Attar, I would like to enquire about the ${comboOffer?.product.posterName ?? '3-Attar Gift Set'} with these selections: ${selectedComboNames.join(', ')}. Please confirm availability, final price and delivery charges.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full border border-[#25D366] bg-[#25D366]/20 px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all shadow-md"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. GATEWAY TO THE 3D VIRTUAL FRAGRANCE WORLD (ARABIAN ARCHITECTURAL HERITAGE) */}
      <section className="relative py-20 sm:py-24 border-b border-[#C5A059]/30 bg-[#041812]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border-2 border-[#D4AF37]/60 bg-[#06231A] p-8 sm:p-14 shadow-xl">
            <div className="max-w-2xl">
              <span className="font-serif text-xs sm:text-sm uppercase tracking-[0.22em] text-[#D4AF37] block mb-2 font-extrabold">
                Personal Consultation • Ahmedabad, Gujarat
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-[var(--color-gold)] leading-tight">
                Not Sure Which Scent Fits You?
              </h2>
              <p className="mt-4 text-sm sm:text-base font-semibold text-white/90 leading-relaxed">
                Tell us what you like—fresh, woody, floral, or oud—and Saiyed Mohammed Faizan&apos;s team will recommend a match directly on WhatsApp. No signup or online checkout; the owner confirms final details directly.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="https://wa.me/919825140115?text=Hello%20Crown%20Perfume%20%26%20Attar%2C%20please%20recommend%20a%20fragrance%20for%20me."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full border border-[#1da851] bg-[#25D366] px-8 py-3.5 text-sm font-extrabold uppercase tracking-wider text-[#041812] shadow-sm hover:bg-[#22c55e]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Ask on WhatsApp — 9825140115</span>
                </a>

                <a
                  href="#videos"
                  className="flex items-center gap-2 rounded-full border-2 border-[#D4AF37]/60 bg-black/40 px-6 py-3.5 text-sm font-bold text-white hover:border-[#D4AF37]"
                >
                  <span>Watch Customer Reels</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer rendered by layout-shell — no duplicate needed */}
      <AllFiveKnowledgeSection />
    </div>
  );
}
