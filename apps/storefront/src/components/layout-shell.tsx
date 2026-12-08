'use client';

import React from 'react';
import { CartProvider } from '../context/cart-context';
import { Navbar } from './navbar';
import { Footer } from './footer';
import { CartDrawer } from './cart-drawer';
import { EnquiryBagModal } from './enquiry-bag-modal';
import { ConciergeWidget } from './concierge/concierge-widget';

export function LayoutShell({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col bg-[var(--color-emerald)] text-[var(--color-ivory)]">
        {/* Luxury Fixed Header */}
        <Navbar />

        {/* Page Body */}
        <main className="flex-1">{children}</main>

        {/* Global Enquiry Bag Slide-Over */}
        <CartDrawer />

        {/* WhatsApp Enquiry Handoff Modal (NOT a checkout) */}
        <EnquiryBagModal />

        {/* 24/7 Concierge Widget */}
        <ConciergeWidget />

        {/* Luxury Arabian Footer */}
        <Footer />
      </div>
    </CartProvider>
  );
}
