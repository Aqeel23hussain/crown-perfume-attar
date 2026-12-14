'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { ShoppingBag, MessageCircle } from 'lucide-react';
import { CartProvider, useCart } from '../context/cart-context';
import { Navbar } from './navbar';
import { Footer } from './footer';

const CartDrawer = dynamic(() => import('./cart-drawer').then((m) => m.CartDrawer), { ssr: false });
const EnquiryBagModal = dynamic(() => import('./enquiry-bag-modal').then((m) => m.EnquiryBagModal), { ssr: false });
const ConciergeWidget = dynamic(() => import('./concierge/concierge-widget').then((m) => m.ConciergeWidget), { ssr: false });

function MobileStickyEnquiryBar() {
  const { summary, openCart } = useCart();

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden border-t border-[#D4AF37]/35 bg-[#041812]/95 px-4 py-2.5 backdrop-blur-lg flex items-center justify-between gap-3">
      <button
        type="button"
        onClick={openCart}
        className="flex-1 flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#D4AF37]/15 py-2.5 text-xs font-bold uppercase tracking-wider text-[#F5DE96]"
      >
        <ShoppingBag className="h-4 w-4 text-[#D4AF37]" />
        <span>Enquiry Bag ({summary.itemCount})</span>
      </button>

      <a
        href="https://wa.me/919825140115?text=Hello%20Crown%20Perfume%20%26%20Attar%2C%20I%20would%20like%20to%20enquire."
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 rounded-full border border-[#25D366] bg-[#25D366] py-2.5 text-xs font-bold uppercase tracking-wider text-white"
      >
        <MessageCircle className="h-4 w-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}

export function LayoutShell({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col bg-[var(--color-emerald)] text-[var(--color-ivory)] pb-14 sm:pb-0">
        <a
          href="#catalog"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-[#D4AF37] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-black"
        >
          Skip to catalog
        </a>

        <Navbar />
        <main className="flex-1">{children}</main>

        <CartDrawer />
        <EnquiryBagModal />
        <ConciergeWidget />
        <MobileStickyEnquiryBar />
        <Footer />
      </div>
    </CartProvider>
  );
}
