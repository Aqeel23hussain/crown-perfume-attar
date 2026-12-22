'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Sparkles, Crown, Film } from 'lucide-react';
import { useCart } from '../context/cart-context';
import { RoyalAmbienceControls } from './royal-ambience-controls';

interface NavbarProps {
  onOpenConcierge?: () => void;
}

export function Navbar({ onOpenConcierge: _onOpenConcierge }: NavbarProps) {
  const { summary, openCart } = useCart();
  const [logoError, setLogoError] = useState(false);

  const formattedTotal = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(summary.subtotalInPaise / 100);

  return (
    <header className="sticky top-0 z-40 w-full border-b-2 border-[var(--color-gold)]/35 bg-[var(--color-emerald)] shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3 lg:px-8">
        {/* Brand Lockup */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[var(--color-gold)]/70 bg-black/50 p-0.5 shadow-[0_0_18px_rgba(197,160,89,0.4)] transition-transform group-hover:scale-105">
            {!logoError ? (
              <img
                src="/brand/crown-logo-hd.jpg"
                alt="Crown Perfume & Attar"
                className="h-full w-full rounded-full object-contain object-center"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="font-serif text-xl font-bold text-[var(--color-gold)]">👑</span>
            )}
          </div>
          <div className="min-w-0">
            <span className="block font-serif text-sm sm:text-lg font-extrabold leading-tight tracking-wide text-[var(--color-ivory)] group-hover:text-[var(--color-gold)]">
              CROWN PERFUME &amp; ATTAR
            </span>
            <p className="hidden sm:block font-serif text-[11px] font-semibold tracking-wide text-[var(--color-gold)]">
              Original Fragrance For Every Moment • Luxury in Every Spray
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex">
          <Link
            href="/#catalog"
            className="text-xs font-medium uppercase tracking-wider text-[var(--color-ivory)]/80 transition-colors hover:text-[var(--color-gold)]"
          >
            50ml Perfumes
          </Link>

          <Link
            href="/#catalog"
            className="text-xs font-medium uppercase tracking-wider text-[var(--color-ivory)]/80 transition-colors hover:text-[var(--color-gold)]"
          >
            10ml Attars
          </Link>

          <Link
            href="/#combostudio"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-[var(--color-gold)] transition-all hover:bg-[var(--color-gold)] hover:text-black"
          >
            <Crown className="h-3 w-3" />
            <span>Combo Studio ₹786</span>
          </Link>

          <Link
            href="/#videos"
            className="flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-[var(--color-ivory)]/80 transition-colors hover:text-[var(--color-gold)]"
          >
            <Film className="h-3.5 w-3.5 text-[var(--color-gold)]" />
            <span>Reels</span>
          </Link>

          <Link
            href="/#fragrance-guide"
            className="text-xs font-medium uppercase tracking-wider text-[var(--color-ivory)]/80 transition-colors hover:text-[var(--color-gold)]"
          >
            Guide &amp; FAQ
          </Link>

          <a
            href="https://wa.me/919825140115?text=Hello%20Crown%20Perfume%20%26%20Attar%2C%20I%20would%20like%20to%20inquire%20about%20your%20fragrances"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-xs font-medium text-emerald-400 transition-colors hover:text-emerald-300"
          >
            <span>WhatsApp: 9825140115</span>
          </a>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <RoyalAmbienceControls />
          {/* AI Concierge Trigger */}
          <button
            onClick={() => {
              if (_onOpenConcierge) _onOpenConcierge();
              window.dispatchEvent(new CustomEvent('crown:open-concierge'));
            }}
            className="flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-3 py-1.5 text-xs font-medium text-[var(--color-gold)] shadow-sm transition-all hover:bg-[var(--color-gold)]/20 hover:border-[var(--color-gold)]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[var(--color-gold)]" />
            <span className="hidden sm:inline">Crown Concierge</span>
          </button>

          {/* Cart Bag Trigger */}
          <button
            onClick={openCart}
            className="relative flex items-center gap-2 rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/15 px-3.5 py-1.5 text-xs font-semibold text-[var(--color-gold)] shadow-[0_0_12px_rgba(197,160,89,0.15)] transition-all hover:bg-[var(--color-gold)] hover:text-[var(--color-emerald)]"
            aria-label="Open Cart"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">
              {summary.itemCount > 0 ? formattedTotal : 'Cart'}
            </span>
            {summary.itemCount > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-gold)] text-[10px] font-bold text-[var(--color-emerald)]">
                {summary.itemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
