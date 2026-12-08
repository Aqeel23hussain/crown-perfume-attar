'use client';

// ============================================================
// @crown/design-system — Luxury Component Library
// Crown Perfume & Attar Design System
// ============================================================

import React from 'react';

// ── Design Tokens ─────────────────────────────────────────────
export const typography = {
  fontSerif: '"Cormorant Garamond", Georgia, serif',
  fontSans: '"Montserrat", -apple-system, sans-serif',
  scale: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
    '5xl': '3rem',
  },
  weight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
} as const;

export const colors = {
  emerald: {
    50: '#F0F7F4',
    100: '#DCEFE8',
    500: '#3A8C76',
    700: '#205548',
    800: '#144234',
    900: '#0B3026',
    950: '#06231A',
  },
  gold: {
    50: '#FAF7EE',
    100: '#F4ECD4',
    400: '#D4AF37',
    500: '#C5A059',
    600: '#A9833D',
    700: '#87652D',
  },
  ivory: {
    50: '#FDFBF7',
    100: '#FBF9F4',
    200: '#F5F0E6',
    300: '#EDE4D3',
    900: '#44382D',
  },
} as const;

// ── LuxuryBadge ────────────────────────────────────────────────
interface LuxuryBadgeProps {
  children: React.ReactNode;
  variant?: 'gold' | 'emerald' | 'ivory' | 'outline';
  size?: string;
  arabicLabel?: string;
  className?: string;
}

export function LuxuryBadge({
  children,
  variant = 'gold',
  size: _size,
  arabicLabel,
  className = '',
}: LuxuryBadgeProps) {
  const variantClasses = {
    gold: 'border-[#C5A059]/40 bg-[#C5A059]/15 text-[#C5A059]',
    emerald: 'border-[#3A8C76]/40 bg-[#3A8C76]/15 text-[#3A8C76]',
    ivory: 'border-[#FBF9F4]/40 bg-[#FBF9F4]/10 text-[#FBF9F4]',
    outline: 'border-[#C5A059]/50 bg-transparent text-[#C5A059]',
  }[variant];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${variantClasses} ${className}`}
    >
      {arabicLabel && <span className="font-serif text-xs">{arabicLabel}</span>}
      {children}
    </span>
  );
}

// ── LuxuryCard ────────────────────────────────────────────────
interface LuxuryCardProps {
  children: React.ReactNode;
  variant?: string;
  archTop?: boolean;
  className?: string;
}

export function LuxuryCard({ children, variant: _variant, archTop, className = '' }: LuxuryCardProps) {
  return (
    <div
      className={`${archTop ? 'rounded-t-full rounded-b-lg' : 'rounded-lg'} border border-[#C5A059]/20 bg-[#06231A]/80 backdrop-blur-sm shadow-xl ${className}`}
    >
      {children}
    </div>
  );
}

// ── GlassPanel ───────────────────────────────────────────────
interface GlassPanelProps {
  children: React.ReactNode;
  className?: string;
}

export function GlassPanel({ children, className = '' }: GlassPanelProps) {
  return (
    <div
      className={`glass-panel rounded-lg ${className}`}
      style={{
        background: 'rgba(4, 24, 18, 0.85)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(197, 160, 89, 0.35)',
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.6)',
      }}
    >
      {children}
    </div>
  );
}

// ── LiquidGlassCard ───────────────────────────────────────────
interface LiquidGlassCardProps {
  children: React.ReactNode;
  archTop?: boolean;
  className?: string;
}

export function LiquidGlassCard({ children, archTop, className = '' }: LiquidGlassCardProps) {
  return (
    <div
      className={`relative overflow-hidden ${archTop ? 'rounded-t-full rounded-b-xl' : 'rounded-xl'} border border-[#C5A059]/25 shadow-2xl ${className}`}
      style={{
        background: 'linear-gradient(135deg, rgba(6,35,26,0.95) 0%, rgba(20,66,52,0.85) 100%)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
    >
      {children}
    </div>
  );
}
