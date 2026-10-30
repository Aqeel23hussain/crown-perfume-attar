import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Truck, MessageCircle, Sparkles, Award } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-gold)]/20 bg-[var(--color-emerald)] text-[var(--color-ivory)]">
      {/* Trust Seals Banner */}
      <div className="border-b border-[var(--color-gold)]/10 bg-[var(--color-emerald)]/70 py-6">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 md:grid-cols-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 text-[var(--color-gold)]">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-gold)]">
                100% Pure & Alcohol-Free
              </h4>
              <p className="text-[11px] text-[var(--color-ivory)]/70">
                Traditional steam distillation without solvents
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 text-[var(--color-gold)]">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-gold)]">
                Free Pan-India Delivery
              </h4>
              <p className="text-[11px] text-[var(--color-ivory)]/70">
                On all orders ₹1,999+ with insured express transit
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 text-[var(--color-gold)]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-gold)]">
                Dual Secure Checkout
              </h4>
              <p className="text-[11px] text-[var(--color-ivory)]/70">
                Instant UPI / Cards or signed WhatsApp assist
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 text-[var(--color-gold)]">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-gold)]">
                Direct Royal Concierge
              </h4>
              <p className="text-[11px] text-[var(--color-ivory)]/70">
                24/7 personal fragrance guidance
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Sitemap & Heritage */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand & Madina Tribute */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-serif text-2xl font-bold text-[var(--color-gold)]">👑</span>
              <div>
                <span className="font-serif text-2xl font-bold tracking-widest text-[var(--color-ivory)]">
                  CROWN PERFUME & ATTAR
                </span>
                <p className="font-serif text-xs text-[var(--color-gold)]">
                  تاج العطور والعود • المدينة المنورة
                </p>
              </div>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[var(--color-ivory)]/75">
              Rooted in the fragrant traditions of Madina Sharif, Crown crafts artisanal pure Dehn Al Oudh, exquisite floral attars, and sacred sanctuary incense. Hand-selected vintage botanicals, distilled in copper alembics, and aged to perfection for the royal connoisseur.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://wa.me/919876543210?text=Salam%2C%20I%20would%20like%20to%20inquire%20about%20Crown%20fragrances"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-2 text-xs font-medium text-[#25D366] transition-colors hover:bg-[#25D366] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Boutique Desk</span>
              </a>
              <Link
                href="/boutique"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10 px-4 py-2 text-xs font-medium text-[var(--color-gold)] transition-colors hover:bg-[var(--color-gold)] hover:text-[var(--color-emerald)]"
              >
                <Sparkles className="h-4 w-4" />
                <span>Enter 3D Boutique</span>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-sm font-semibold tracking-wider text-[var(--color-gold)] mb-4">
              COLLECTION
            </h4>
            <ul className="space-y-2.5 text-xs text-[var(--color-ivory)]/75">
              <li>
                <Link href="/products/dehn-al-oudh-al-maliki" className="hover:text-[var(--color-gold)] transition-colors">
                  Dehn Al Oudh Al-Maliki
                </Link>
              </li>
              <li>
                <Link href="/products/musk-tahara-al-safwa" className="hover:text-[var(--color-gold)] transition-colors">
                  Musk Tahara Al-Safwa
                </Link>
              </li>
              <li>
                <Link href="/products/ward-taifi-royal" className="hover:text-[var(--color-gold)] transition-colors">
                  Ward Taifi Royal
                </Link>
              </li>
              <li>
                <Link href="/products/amber-al-haramain" className="hover:text-[var(--color-gold)] transition-colors">
                  Amber Al-Haramain
                </Link>
              </li>
              <li>
                <Link href="/products/mukhallat-madina" className="hover:text-[var(--color-gold)] transition-colors">
                  Mukhallat Madina
                </Link>
              </li>
              <li>
                <Link href="/products/bakhoor-al-rawdah" className="hover:text-[var(--color-gold)] transition-colors">
                  Bakhoor Al-Rawdah
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care & Legal */}
          <div>
            <h4 className="font-serif text-sm font-semibold tracking-wider text-[var(--color-gold)] mb-4">
              CUSTOMER CARE
            </h4>
            <ul className="space-y-2.5 text-xs text-[var(--color-ivory)]/75">
              <li>
                <Link href="/orders/CRN-2026-001" className="hover:text-[var(--color-gold)] transition-colors">
                  Order Status & Tracking
                </Link>
              </li>
              <li>
                <span className="cursor-pointer hover:text-[var(--color-gold)] transition-colors">
                  PAN-India Shipping Policy
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-[var(--color-gold)] transition-colors">
                  Authenticity Guarantee
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-[var(--color-gold)] transition-colors">
                  Application Ritual Guide
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-[var(--color-gold)] transition-colors">
                  Privacy Policy & Terms
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Closure */}
        <div className="mt-12 flex flex-col items-center justify-between border-t border-[var(--color-gold)]/10 pt-6 text-[11px] text-[var(--color-ivory)]/60 sm:flex-row">
          <p>© 2026 Crown Perfume & Attar. All rights reserved. Zero-fixed-cost composable architecture.</p>
          <p className="mt-2 sm:mt-0 font-serif text-[11px] text-[var(--color-gold)]/70">
            Crafted with sacred care • Madina Sharif Heritage
          </p>
        </div>
      </div>
    </footer>
  );
}
