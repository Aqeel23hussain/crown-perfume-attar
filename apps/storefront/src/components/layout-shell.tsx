'use client';

import React, { useState } from 'react';
import { CartProvider } from '../context/cart-context';
import { Navbar } from './navbar';
import { Footer } from './footer';
import { CartDrawer } from './cart-drawer';
import { CheckoutModal } from './checkout-modal';
import { ConciergeWidget } from './concierge/concierge-widget';

export function LayoutShell({ children }: { children: React.ReactNode }) {
  const [isConciergeOpen, setIsConciergeOpen] = useState(false);

  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col bg-[var(--color-emerald)] text-[var(--color-ivory)]">
        {/* Luxury Fixed Header */}
        <Navbar onOpenConcierge={() => setIsConciergeOpen(true)} />

        {/* Page Body */}
        <main className="flex-1">{children}</main>

        {/* Global Slide-Over Cart Drawer */}
        <CartDrawer />

        {/* Global Dual Checkout Modal */}
        <CheckoutModal />

        {/* 24/7 AI Concierge Widget */}
        <ConciergeWidget />

        {/* Luxury Arabian Footer */}
        <Footer />
      </div>
    </CartProvider>
  );
}
