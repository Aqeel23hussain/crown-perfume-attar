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
      <div className="relative overflow-hidden rounded-3xl border-2 border-[#D4AF37]/55 bg-[#06231A] p-4 sm:p-5 shadow-xl">
        {/* Top Stage Bar */}
        <div className="flex items-center justify-between border-b border-[#D4AF37]/25 pb-3 mb-4">
          <span className="font-serif text-xs sm:text-sm font-extrabold uppercase tracking-[0.18em] text-[#D4AF37]">
            Combo Offers
          </span>
          <button
            type="button"
            onClick={() => setAutoPlay((p) => !p)}
            aria-label={autoPlay ? 'Pause combo cycle' : 'Play combo cycle'}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-black/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#F5DE96] hover:border-[#D4AF37]"
          >
            {autoPlay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{autoPlay ? 'Auto' : 'Paused'}</span>
          </button>
        </div>

        {/* Clean Image Frame (no text over photo) */}
        <div className="relative h-[280px] sm:h-[340px] w-full overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#041812]">
          <img
            src={edition.imageUrl}
            alt={edition.name}
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover"
          />

          {/* Top-Left Badge */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full border border-[#D4AF37]/70 bg-white px-3 py-1 shadow-md">
            <Crown className="h-3.5 w-3.5 text-[#6b4908]" />
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#11100e]">
              {edition.badge}
            </span>
          </div>

          {/* Interactive Scent Mist Pulse */}
          <AnimatePresence>
            {mistPulse > 0 && (
              <motion.div
                key={mistPulse}
                initial={{ scale: 0.3, opacity: 0.85 }}
                animate={{ scale: 2.2, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                className="pointer-events-none absolute left-1/2 top-1/2 z-20 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#F5DE96]"
              />
            )}
          </AnimatePresence>
        </div>

        {/* Solid High-Contrast Content Panel */}
        <div className="mt-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-serif text-xs font-bold text-[#D4AF37] tracking-wider">
                {edition.arabicName}
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                {edition.name}
              </h3>
            </div>
            <span className="shrink-0 rounded-xl border-2 border-[#D4AF37] bg-[#D4AF37] px-3.5 py-1.5 font-serif text-2xl sm:text-3xl font-black text-[#041812] shadow-sm">
              {edition.price}
            </span>
          </div>

          <p className="mt-2 text-sm font-semibold text-white/90">{edition.story}</p>

          <div className="mt-3 flex flex-wrap gap-2">
            {edition.notes.map((note) => (
              <span
                key={note}
                className="rounded-full border border-[#D4AF37]/50 bg-black/40 px-3 py-1 text-xs font-bold text-[#F5DE96]"
              >
                ✦ {note}
              </span>
            ))}
          </div>
        </div>

        {/* Action Strip */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={triggerScentMist}
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#D4AF37]/70 bg-black/30 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#F5DE96] hover:bg-[#D4AF37] hover:text-[#041812]"
          >
            <Sparkles className="h-4 w-4" />
            <span>Scent Aura</span>
          </button>

          <a
            href={`https://wa.me/919825140115?text=${encodeURIComponent(edition.waText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#1da851] bg-[#25D366] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#041812] shadow-sm hover:bg-[#22c55e]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Enquire Now</span>
          </a>
        </div>

        {/* Edition Switcher */}
        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#D4AF37]/25 pt-3.5">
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
                className={`rounded-xl border-2 px-2.5 py-2.5 text-left ${
                  active
                    ? 'border-[#D4AF37] bg-[#D4AF37]/20'
                    : 'border-[#C5A059]/35 bg-black/30 hover:border-[#D4AF37]'
                }`}
              >
                <span className="block font-serif text-sm font-extrabold text-white truncate">
                  {item.name}
                </span>
                <span className="block text-base font-black text-[#D4AF37]">
                  {item.price}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
