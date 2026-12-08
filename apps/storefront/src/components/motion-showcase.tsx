'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Sparkles, ChevronLeft, ChevronRight, Pause, Play, Crown } from 'lucide-react';
import { useReducedMotion } from '@crown/motion-system';
import { ThreeDTiltCard } from './three-d-tilt-card';

const MOTES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 17 + 5) % 96}%`,
  top: `${(i * 23 + 9) % 90}%`,
  size: 2 + (i % 4) * 1.2,
  duration: 5 + (i % 5) * 1.6,
  delay: (i % 7) * 0.45,
}));

export function AmbientGoldMotion() {
  const reduced = useReducedMotion();
  if (reduced) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Volumetric Royal Gold & Emerald Aurora */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.22, 0.38, 0.22],
          rotate: [0, 10, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-36 left-1/2 h-[700px] w-[1150px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.32)_0%,rgba(16,185,129,0.08)_45%,rgba(4,24,18,0)_75%)] blur-[95px]"
      />

      {/* Sweeping diagonal royal light beam */}
      <motion.div
        animate={{ x: ['-40%', '140%'], opacity: [0, 0.22, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', repeatDelay: 2 }}
        className="absolute inset-y-0 w-72 -skew-x-12 bg-gradient-to-r from-transparent via-[#F5DE96]/20 to-transparent blur-2xl"
      />

      {/* Rotating Sacred Astrolabe / Arabesque Rings */}
      <motion.svg
        viewBox="0 0 400 400"
        animate={{ rotate: 360 }}
        transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
        className="absolute -right-32 -top-12 h-[540px] w-[540px] opacity-20"
      >
        <circle cx="200" cy="200" r="185" fill="none" stroke="#D4AF37" strokeWidth="0.8" strokeDasharray="6 8" />
        <circle cx="200" cy="200" r="150" fill="none" stroke="#C5A059" strokeWidth="0.6" strokeDasharray="2 10" />
        <polygon
          points="200,22 252,148 378,200 252,252 200,378 148,252 22,200 148,148"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="0.6"
        />
      </motion.svg>

      <motion.svg
        viewBox="0 0 400 400"
        animate={{ rotate: -360 }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        className="absolute -left-40 bottom-0 h-[460px] w-[460px] opacity-15"
      >
        <circle cx="200" cy="200" r="180" fill="none" stroke="#D4AF37" strokeWidth="0.8" strokeDasharray="10 6" />
        <circle cx="200" cy="200" r="130" fill="none" stroke="#F5DE96" strokeWidth="0.5" />
      </motion.svg>

      {/* Rising Golden Incense Embers & Fragrance Motes */}
      {MOTES.map((m) => (
        <motion.span
          key={m.id}
          initial={{ y: 12, opacity: 0.1 }}
          animate={{
            y: [-28, 12, -28],
            x: [-10, 10, -10],
            opacity: [0.15, 0.85, 0.15],
            scale: [0.8, 1.45, 0.8],
          }}
          transition={{
            duration: m.duration,
            delay: m.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            left: m.left,
            top: m.top,
            width: `${m.size}px`,
            height: `${m.size}px`,
          }}
          className="absolute rounded-full bg-[#F5DE96] shadow-[0_0_12px_rgba(212,175,55,0.95)]"
        />
      ))}
    </div>
  );
}

const MARQUEE_ITEMS = [
  '👑 100% ORIGINAL FORMULATIONS',
  '✦ ALCOHOL-FREE CONCENTRATED ATTARS',
  '✦ ₹300 – ₹800 ATELIER DIRECT',
  '✦ ₹786 AUSPICIOUS 3-ATTAR TRIO',
  '✦ PAN-INDIA INSURED DISPATCH',
  '✦ WHATSAPP CONCIERGE: 9825140115',
];

export function RoyalMarqueeRibbon() {
  return (
    <div className="relative overflow-hidden border-y border-[#D4AF37]/35 bg-gradient-to-r from-[#041812] via-[#0b3026] to-[#041812] py-3">
      <div className="animate-royal-marquee flex items-center gap-10 whitespace-nowrap">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <span
            key={idx}
            className="font-serif text-xs sm:text-sm font-semibold tracking-[0.22em] text-[#D4AF37]"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

interface ReelSlide {
  id: string;
  tag: string;
  title: string;
  arabicTitle: string;
  subtitle: string;
  priceLabel: string;
  imageUrl: string;
  waText: string;
}

const REEL_SLIDES: ReelSlide[] = [
  {
    id: 'islamic-trio-550',
    tag: 'Sacred Spiritual Collection',
    title: '5ml Islamic Attar Combo (3 Attars)',
    arabicTitle: 'مجموعة العطور الإسلامية المباركة',
    subtitle: 'Rawdha (Jannat ki Khushboo) • Hajre Aswad (Imaan ki Mehak) • Kiswah (Roohani Sukoon). 100% original concentrated oils.',
    priceLabel: '₹550 Special Offer',
    imageUrl: '/brand/islamic-attar-trio-550.jpg',
    waText: 'Hello Crown Perfume & Attar, I would like to enquire about the 5ml Islamic Attar Combo (Rawdha, Hajre Aswad, Kiswah) at ₹550.',
  },
  {
    id: 'combo-786-box',
    tag: 'Authentic Atelier Presentation',
    title: 'Buy Any 3 × 10ml Attars @ ₹786',
    arabicTitle: 'عرض التاج الخاص ٧٨٦',
    subtitle: 'Real atelier presentation box featuring hand-picked 10ml roll-on attars including Zohrana, Ameer Al Oud, and Keswa.',
    priceLabel: '₹786 Auspicious Trio',
    imageUrl: '/brand/authentic-combo-box.jpg',
    waText: 'Hello Crown Perfume & Attar, I would like to enquire about the Buy 3 @ ₹786 Attar Gift Box.',
  },
  {
    id: 'crown-1m-spray',
    tag: '50ml Extrait Spray',
    title: 'Crown 1 Million Eau de Parfum',
    arabicTitle: 'تاج السيادة ٥٠ مل',
    subtitle: 'Hand-bottled 50ml luxury crystal spray crafted for weddings, evening celebrations, and signature projection.',
    priceLabel: '₹599 Displayed Price',
    imageUrl: '/brand/authentic-1m-flacon.jpg',
    waText: 'Hello Crown Perfume & Attar, I would like to enquire about Crown 1 Million (50ml Eau de Parfum).',
  },
  {
    id: 'crown-royal-flacon',
    tag: 'Flagship Extrait Reserve',
    title: 'Crown Imperial 786 Reserve',
    arabicTitle: 'تاج إمبريال ٧٨٦',
    subtitle: 'Aged Kashmiri saffron, Taif rose, and pure Dehn Al Oud crystal-bottled at our Gujarat atelier.',
    priceLabel: '₹786 Signature Reserve',
    imageUrl: '/brand/hero-flacon.jpg',
    waText: 'Hello Crown Perfume & Attar, I would like to enquire about Crown Imperial 786 Reserve.',
  },
];

export function MotionAtelierReel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (paused || reduced) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % REEL_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused, reduced]);

  const slide = REEL_SLIDES[index]!;

  return (
    <section
      aria-label="Crown Atelier Motion Showcase"
      className="relative overflow-hidden border-b border-[#C5A059]/25 bg-gradient-to-b from-[#041812] via-[#06231A] to-[#03120d] py-16 sm:py-24"
    >
      {/* Subtle radial crown spotlight */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.14)_0%,transparent_70%)] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.28em] text-[#D4AF37]">
              <Crown className="h-3.5 w-3.5" />
              <span>Royal Atelier Motion Gallery • Authentic Photography</span>
            </span>
            <h2 className="mt-1 font-serif text-3xl sm:text-5xl font-bold text-gold-foil">
              Crafted in Our Gujarat Atelier
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play showcase' : 'Pause showcase'}
              className="rounded-full border border-[#C5A059]/40 bg-black/50 p-2.5 text-[#D4AF37] hover:bg-[#C5A059]/20 hover:border-[#D4AF37] transition-all"
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => setIndex((i) => (i - 1 + REEL_SLIDES.length) % REEL_SLIDES.length)}
              aria-label="Previous slide"
              className="rounded-full border border-[#C5A059]/40 bg-black/50 p-2.5 text-[#D4AF37] hover:bg-[#C5A059]/20 hover:border-[#D4AF37] transition-all"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIndex((i) => (i + 1) % REEL_SLIDES.length)}
              aria-label="Next slide"
              className="rounded-full border border-[#C5A059]/40 bg-black/50 p-2.5 text-[#D4AF37] hover:bg-[#C5A059]/20 hover:border-[#D4AF37] transition-all"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Ornate Double-Framed Royal Stage */}
        <div className="relative rounded-3xl border-2 border-[#D4AF37]/45 bg-gradient-to-br from-[#06231A]/90 via-black/80 to-[#041812]/95 p-5 sm:p-10 backdrop-blur-xl shadow-[0_0_65px_rgba(212,175,55,0.2)]">
          {/* Corner Filigree Accents */}
          <div className="pointer-events-none absolute top-3 left-3 h-7 w-7 border-t-2 border-l-2 border-[#D4AF37]/70 rounded-tl-xl" />
          <div className="pointer-events-none absolute top-3 right-3 h-7 w-7 border-t-2 border-r-2 border-[#D4AF37]/70 rounded-tr-xl" />
          <div className="pointer-events-none absolute bottom-3 left-3 h-7 w-7 border-b-2 border-l-2 border-[#D4AF37]/70 rounded-bl-xl" />
          <div className="pointer-events-none absolute bottom-3 right-3 h-7 w-7 border-b-2 border-r-2 border-[#D4AF37]/70 rounded-br-xl" />

          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={slide.id}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* 3D Interactive Tilt + Ken Burns Frame */}
              <div className="lg:col-span-5">
                <ThreeDTiltCard maxTilt={6} scale={1.015} className="rounded-2xl border-2 border-[#D4AF37]/50 bg-black shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
                  <div className="relative h-80 sm:h-[400px] w-full overflow-hidden rounded-2xl">
                    <motion.img
                      src={slide.imageUrl}
                      alt={slide.title}
                      animate={reduced ? undefined : { scale: [1, 1.08, 1] }}
                      transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
                      className="h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                    <span className="absolute bottom-4 left-4 rounded-full border border-[#D4AF37] bg-gradient-to-r from-[#D4AF37] to-[#F5DE96] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-black shadow-lg">
                      {slide.priceLabel}
                    </span>
                  </div>
                </ThreeDTiltCard>
              </div>

              {/* Editorial Copy & Thumbnail Strip */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C5A059]/40 bg-[#C5A059]/15 px-3.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">
                    <Sparkles className="h-3 w-3" />
                    <span>{slide.tag}</span>
                  </span>
                  <span className="font-serif text-sm text-[#D4AF37]/90">{slide.arabicTitle}</span>
                </div>

                <h3 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-[1.1]">
                  {slide.title}
                </h3>

                <p className="text-sm sm:text-base text-white/75 max-w-xl leading-relaxed">
                  {slide.subtitle}
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-4">
                  <a
                    href={`https://wa.me/919825140115?text=${encodeURIComponent(slide.waText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full border border-[#25D366] bg-[#25D366] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_25px_rgba(37,211,102,0.35)] hover:bg-[#22c55e] hover:scale-105 transition-all"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                  <span className="text-[11px] text-white/55">
                    Indicative price • Final availability &amp; terms confirmed on WhatsApp
                  </span>
                </div>

                {/* Clickable Royal Thumbnail Strip */}
                <div className="pt-3 border-t border-[#C5A059]/20">
                  <p className="text-[10px] uppercase tracking-widest text-[#D4AF37]/70 mb-2.5">
                    Select Atelier Highlight
                  </p>
                  <div className="flex items-center gap-3 overflow-x-auto pb-1">
                    {REEL_SLIDES.map((s, i) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setIndex(i)}
                        className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                          i === index
                            ? 'border-[#D4AF37] shadow-[0_0_16px_rgba(212,175,55,0.5)] scale-105'
                            : 'border-[#C5A059]/25 opacity-60 hover:opacity-100'
                        }`}
                        aria-label={`Preview ${s.title}`}
                      >
                        <img src={s.imageUrl} alt={s.title} className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Animated progress bar */}
          <div className="mt-7 flex items-center gap-2">
            {REEL_SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Jump to ${s.title}`}
                className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"
              >
                {i === index && (
                  <motion.span
                    key={`bar-${index}-${paused}`}
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: paused || reduced ? 0.2 : 5.5, ease: 'linear' }}
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#C5A059] via-[#FFF4D0] to-[#D4AF37]"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
