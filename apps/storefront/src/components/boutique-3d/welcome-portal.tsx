'use client';

import React from 'react';
import { Compass, Sparkles, X, ArrowRight, ShieldCheck, Flame, Sliders } from 'lucide-react';
import { type BoutiqueZone } from './zone-selector';

interface WelcomePortalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectZone: (zone: BoutiqueZone) => void;
  onSwitchTo2D: () => void;
}

export function WelcomePortal({
  isOpen,
  onClose,
  onSelectZone,
  onSwitchTo2D,
}: WelcomePortalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div onClick={onClose} className="fixed inset-0 bg-black/80 backdrop-blur-md" />

      {/* Portal Dialog */}
      <div className="relative w-full max-w-2xl rounded-3xl border border-[var(--color-gold)]/50 bg-[var(--color-emerald)]/95 text-[var(--color-ivory)] p-6 sm:p-10 shadow-[0_0_60px_rgba(197,160,89,0.35)] backdrop-blur-xl">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 rounded-full p-2 text-white/60 hover:bg-[var(--color-gold)]/20 hover:text-[var(--color-gold)] transition-colors"
          title="Skip Introduction"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Brand Header */}
        <div className="text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-[var(--color-gold)] bg-[var(--color-gold)]/10 text-[var(--color-gold)] shadow-[0_0_25px_rgba(197,160,89,0.3)]">
            <span className="font-serif text-2xl font-bold">👑</span>
          </div>

          <span className="font-serif text-xs uppercase tracking-widest text-[var(--color-gold)]">
            تاج العطور والعود • Madina Heritage Digital Flagship
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-ivory)] mt-1">
            Crown Virtual Fragrance World
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-[var(--color-ivory)]/75 max-w-lg mx-auto leading-relaxed">
            Salam Alaykum. Inspired by the noble perfume boutiques and historic bazaars of Madina Sharif. Walk through the space, approach perfume shelves, inspect crystal flacons, and shop seamlessly inside the world.
          </p>
        </div>

        {/* 4 Destination Options */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            onClick={() => {
              onSelectZone('perfume_gallery');
              onClose();
            }}
            className="group flex flex-col justify-between rounded-2xl border border-[var(--color-gold)]/30 bg-black/40 p-4 text-left hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)]/10 transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-serif text-xs text-[var(--color-gold)]">رواق العطور</span>
                <span className="text-[10px] font-semibold text-white/50">Zone 2</span>
              </div>
              <h3 className="font-serif text-base font-bold text-[var(--color-ivory)] group-hover:text-[var(--color-gold)] transition-colors">
                50ml Perfume Gallery
              </h3>
              <p className="text-[11px] text-white/70 mt-1 line-clamp-2">
                Faceted crystal flacons from ₹500: Crown Imperial 786, Ultra Seduction, Hawas Al-Bahr.
              </p>
            </div>
            <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-[var(--color-gold)]">
              <span>Approach Gallery</span>
              <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>

          <button
            onClick={() => {
              onSelectZone('attar_counter');
              onClose();
            }}
            className="group flex flex-col justify-between rounded-2xl border border-[var(--color-gold)]/30 bg-black/40 p-4 text-left hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)]/10 transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-serif text-xs text-[var(--color-gold)]">مجلس دهن العود</span>
                <span className="text-[10px] font-semibold text-white/50">Zone 3</span>
              </div>
              <h3 className="font-serif text-base font-bold text-[var(--color-ivory)] group-hover:text-[var(--color-gold)] transition-colors">
                10ml Traditional Attar Majlis
              </h3>
              <p className="text-[11px] text-white/70 mt-1 line-clamp-2">
                Pure non-alcoholic concentrated oils from ₹300: Ameer Al Oudh, Kiswat Al-Kaaba, Hajr Al-Aswad.
              </p>
            </div>
            <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-[var(--color-gold)]">
              <span>Approach Counter</span>
              <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>

          <button
            onClick={() => {
              onSelectZone('sanctuary_vault');
              onClose();
            }}
            className="group flex flex-col justify-between rounded-2xl border border-[var(--color-gold)]/30 bg-black/40 p-4 text-left hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)]/10 transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-serif text-xs text-[var(--color-gold)]">خزانة البخور</span>
                <span className="text-[10px] font-semibold text-[#25D366]">Special ₹786</span>
              </div>
              <h3 className="font-serif text-base font-bold text-[var(--color-ivory)] group-hover:text-[var(--color-gold)] transition-colors">
                Auspicious 3-Attar Gift Set
              </h3>
              <p className="text-[11px] text-white/70 mt-1 line-clamp-2">
                In-world customizer: choose any 3 attars in an ornate presentation chest (Save ₹264).
              </p>
            </div>
            <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-[var(--color-gold)]">
              <span>View Combo Offer</span>
              <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>

          <button
            onClick={() => {
              onSelectZone('entrance');
              onClose();
            }}
            className="group flex flex-col justify-between rounded-2xl border border-[var(--color-gold)]/30 bg-black/40 p-4 text-left hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)]/10 transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-serif text-xs text-[var(--color-gold)]">المدخل الملكي</span>
                <span className="text-[10px] font-semibold text-white/50">Free Roam</span>
              </div>
              <h3 className="font-serif text-base font-bold text-[var(--color-ivory)] group-hover:text-[var(--color-gold)] transition-colors">
                Free-Roam Walking Tour
              </h3>
              <p className="text-[11px] text-white/70 mt-1 line-clamp-2">
                Stroll with WASD keys or click-to-move, enjoy atmospheric bakhoor smoke and ambient chimes.
              </p>
            </div>
            <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-[var(--color-gold)]">
              <span>Start Walking</span>
              <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>

        {/* Footer Actions */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[var(--color-gold)]/20 pt-5">
          <button
            onClick={() => {
              onSwitchTo2D();
              onClose();
            }}
            className="flex items-center gap-1.5 text-xs text-white/60 hover:text-[var(--color-gold)] transition-colors"
          >
            <Sliders className="h-3.5 w-3.5" />
            <span>Switch to Standard 2D Catalog (Low Battery / Accessibility)</span>
          </button>

          <button
            onClick={onClose}
            className="rounded-full border border-[var(--color-gold)] bg-gradient-to-r from-[var(--color-gold)] to-[#D4AF37] px-8 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--color-emerald)] shadow-md hover:scale-105 transition-all"
          >
            Enter 3D World
          </button>
        </div>
      </div>
    </div>
  );
}
