'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, MessageCircle, Crown, Pause, Play } from 'lucide-react';
import { useReducedMotion } from '@crown/motion-system';
import { ThreeDTiltCard } from './three-d-tilt-card';

interface StageEdition {
  id: string;
  badge: string;
  name: string;
  arabicName: string;
  price: string;
  imageUrl: string;
  accentGlow: string;
  notes: [string, string, string];
  story: string;
  waText: string;
}

const EDITIONS: StageEdition[] = [
  {
    id: 'crown_786',
    badge: 'Flagship Extrait • 50ml',
    name: 'Crown Imperial 786',
    arabicName: 'تاج إمبريال ٧٨٦',
    price: '₹786',
    imageUrl: '/brand/hero-flacon.jpg',
    accentGlow: 'rgba(212, 175, 55, 0.42)',
    notes: ['Kashmiri Saffron', 'Taif Rose', 'Aged Dehn Al Oud'],
    story: 'Crystal-bottled royal signature with 14-hour trail.',
    waText: 'Hello Crown Perfume & Attar, I would like to enquire about Crown Imperial 786 (50ml).',
  },
  {
    id: 'islamic_550',
    badge: 'Sacred Trio • 3 × 5ml',
    name: 'Saudi Combo',
    arabicName: 'مجموعة العطور المباركة',
    price: '₹550',
    imageUrl: '/brand/islamic-attar-trio-550.jpg',
    accentGlow: 'rgba(16, 185, 129, 0.38)',
    notes: ['Rawdha', 'Hajre Aswad', 'Kiswah'],
    story: 'Alcohol-free devotional attars crafted for prayer & gifting.',
    waText: 'Hello Crown Perfume & Attar, I would like to enquire about the Saudi Combo (3 × 5ml, ₹550).',
  },
  {
    id: 'trio_786',
    badge: 'Auspicious Gift Box • 3 × 10ml',
    name: 'Arabic Combo',
    arabicName: 'عرض التاج الخاص ٧٨٦',
    price: '₹786',
    imageUrl: '/brand/arabic-combo-786.jpg',
    accentGlow: 'rgba(245, 222, 150, 0.38)',
    notes: ['Ameer Al Oud', 'Zohrana', 'Shaya'],
    story: 'Any 3 concentrated 10ml attars in a presentation box.',
    waText: 'Hello Crown Perfume & Attar, I would like to enquire about the Arabic Combo (Buy 3 @ ₹786).',
  },
  {
    id: 'crown_mini_399',
    badge: 'Combo Offer • 3 × 10ml',
    name: 'Crown Mini',
    arabicName: 'كراون ميني 399',
    price: '₹399',
    imageUrl: '/brand/crown-mini-399.jpg',
    accentGlow: 'rgba(212, 175, 55, 0.42)',
    notes: ['Any 3 Perfumes', '10ml Bottles', 'Unisex Collection'],
    story: 'Buy any 3 × 10ml perfumes from our collection for only ₹399.',
    waText: 'Hello Crown Perfume & Attar, I would like to enquire about the Crown Mini Combo (Buy any 3 × 10ml @ ₹399).',
  },
];

export function RoyalMotionStage({ onChime }: { onChime?: () => void }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [mistPulse, setMistPulse] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!autoPlay || reduced) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % EDITIONS.length);
    }, 5000);
    return () => clearInterval(id);
  }, [autoPlay, reduced]);

  const edition = EDITIONS[activeIndex]!;

  const triggerScentMist = () => {
    setMistPulse((c) => c + 1);
    if (onChime) onChime();
  };

  return (
    <div className="relative w-full max-w-xl mx-auto">
      {/* Outer Animated Aura Halo */}
      <motion.div
        animate={
          reduced
            ? undefined
            : {
                scale: [1, 1.06, 1],
                opacity: [0.55, 0.85, 0.55],
              }
        }
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background: `radial-gradient(circle at 50% 45%, ${edition.accentGlow}, transparent 68%)`,
        }}
        className="pointer-events-none absolute -inset-6 rounded-[2.5rem] blur-2xl"
      />

      <ThreeDTiltCard
        maxTilt={5}
        scale={1.01}
        className="relative rounded-[2rem] border border-[#D4AF37]/45 bg-gradient-to-b from-[#07271d]/95 via-[#03140e]/98 to-black p-4 sm:p-6 shadow-[0_25px_70px_rgba(0,0,0,0.85)] backdrop-blur-xl"
      >
        {/* Top Stage Bar */}
        <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#D4AF37]" />
            </span>
            <span className="font-serif text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
              Royal Motion Atelier
            </span>
          </div>

          <button
            type="button"
            onClick={() => setAutoPlay((p) => !p)}
            aria-label={autoPlay ? 'Pause edition cycle' : 'Play edition cycle'}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/30 bg-black/50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#F5DE96] hover:border-[#D4AF37] transition-colors"
          >
            {autoPlay ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span>{autoPlay ? 'Auto' : 'Paused'}</span>
          </button>
        </div>

        {/* Visual Stage Viewport */}
        <div className="relative h-[340px] sm:h-[380px] w-full overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#020b08]">
          {/* Rotating Sacred Geometry Halo behind photo */}
          {!reduced && (
            <motion.svg
              viewBox="0 0 300 300"
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 opacity-25 z-10"
            >
              <circle cx="150" cy="150" r="142" fill="none" stroke="#D4AF37" strokeWidth="0.8" strokeDasharray="4 8" />
              <circle cx="150" cy="150" r="118" fill="none" stroke="#F5DE96" strokeWidth="0.6" />
            </motion.svg>
          )}

          {/* Crossfade Photo with Ken Burns */}
          <AnimatePresence initial={false} mode="sync">
            <motion.div
              key={edition.id}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="absolute inset-0"
            >
              <motion.img
                src={edition.imageUrl}
                alt={edition.name}
                animate={reduced ? undefined : { scale: [1, 1.06, 1] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/30" />
            </motion.div>
          </AnimatePresence>

          {/* Interactive Scent Mist Pulse Rings */}
          <AnimatePresence>
            {mistPulse > 0 && (
              <motion.div
                key={mistPulse}
                initial={{ scale: 0.3, opacity: 0.85 }}
                animate={{ scale: 2.2, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.1, ease: 'easeOut' }}
                className="pointer-events-none absolute left-1/2 top-1/2 z-20 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#F5DE96] shadow-[0_0_40px_rgba(245,222,150,0.8)]"
              />
            )}
          </AnimatePresence>

          {/* Top-Left Badge */}
          <div className="absolute top-3.5 left-3.5 z-20 flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-black/70 px-3 py-1 backdrop-blur-md">
            <Crown className="h-3 w-3 text-[#D4AF37]" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#F5DE96]">
              {edition.badge}
            </span>
          </div>

          {/* Top-Right Price Pill */}
          <div className="absolute top-3.5 right-3.5 z-20 rounded-full border border-[#D4AF37] bg-gradient-to-r from-[#D4AF37] to-[#F5DE96] px-3.5 py-1 shadow-lg">
            <span className="font-serif text-sm font-extrabold text-[#041812]">
              {edition.price}
            </span>
          </div>

          {/* Bottom Editorial Overlay */}
          <div className="absolute inset-x-0 bottom-0 z-20 p-4 sm:p-5">
            <p className="font-serif text-xs text-[#D4AF37] tracking-wider">{edition.arabicName}</p>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
              {edition.name}
            </h3>
            <p className="mt-1 text-xs text-white/75 line-clamp-1">{edition.story}</p>

            {/* Animated Scent Note Pills */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {edition.notes.map((note) => (
                <span
                  key={note}
                  className="rounded-full border border-[#D4AF37]/35 bg-black/65 px-2.5 py-0.5 text-[10px] font-medium text-[#F5DE96] backdrop-blur-sm"
                >
                  ✦ {note}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action Strip */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={triggerScentMist}
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-[#F5DE96] hover:bg-[#D4AF37] hover:text-[#041812] transition-all"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Release Scent Aura</span>
          </button>

          <a
            href={`https://wa.me/919825140115?text=${encodeURIComponent(edition.waText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#25D366] bg-[#25D366] px-5 py-2 text-[11px] font-bold uppercase tracking-wider text-white shadow-[0_0_18px_rgba(37,211,102,0.3)] hover:bg-[#22c55e] transition-all"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Enquire Now</span>
          </a>
        </div>

        {/* Edition Switcher */}
        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#D4AF37]/20 pt-3">
          {EDITIONS.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  if (onChime) onChime();
                }}
                className={`rounded-xl border px-2.5 py-2 text-left transition-all ${
                  active
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15 shadow-[0_0_16px_rgba(212,175,55,0.25)]'
                    : 'border-[#C5A059]/20 bg-black/40 opacity-70 hover:opacity-100 hover:border-[#D4AF37]/50'
                }`}
              >
                <span className="block font-serif text-xs font-bold text-white truncate">
                  {item.name}
                </span>
                <span className="block text-[10px] font-semibold text-[#D4AF37]">
                  {item.price}
                </span>
              </button>
            );
          })}
        </div>
      </ThreeDTiltCard>
    </div>
  );
}
