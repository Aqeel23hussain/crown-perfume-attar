'use client';

import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import { Cart, type CartItemProps, type CartSummary } from '@crown/commerce-domain';

interface CartContextValue {
  summary: CartSummary;
  isOpen: boolean;
  isCheckoutOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  openCheckout: () => void;
  closeCheckout: () => void;
  addItem: (item: CartItemProps) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  removeItem: (variantId: string) => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  clearCart: () => void;
}

const defaultSummary: CartSummary = {
  items: [],
  itemCount: 0,
  subtotalInPaise: 0 as any,
  discountInPaise: 0 as any,
  shippingInPaise: 0 as any,
  totalInPaise: 0 as any,
  isEligibleForFreeShipping: false,
  freeShippingGapInPaise: 199900 as any,
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = 'crown_cart_v1';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart>(() => new Cart());
  const [isOpen, setIsOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  // Hydrate from localStorage on client mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed.items)) {
          const restored = new Cart(parsed.items, parsed.coupon);
          setCart(restored);
        }
      }
    } catch {
      // Ignore parse failure; keep clean cart
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Save changes to localStorage after hydration
  useEffect(() => {
    if (!isHydrated) return;
    try {
      const summary = cart.getSummary();
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          items: summary.items,
          coupon: summary.appliedCoupon,
        })
      );
    } catch {
      // Storage unavailable or quota exceeded
    }
  }, [cart, isHydrated]);

  const summary = useMemo(() => {
    return isHydrated ? cart.getSummary() : defaultSummary;
  }, [cart, isHydrated]);

  const addItem = (item: CartItemProps) => {
    setCart((prev) => {
      const updated = new Cart(prev.getSummary().items, prev.getSummary().appliedCoupon);
      updated.addItem(item);
      return updated;
    });
    setIsOpen(true);
  };

  const updateQuantity = (variantId: string, quantity: number) => {
    setCart((prev) => {
      const updated = new Cart(prev.getSummary().items, prev.getSummary().appliedCoupon);
      updated.updateQuantity(variantId, quantity);
      return updated;
    });
  };

  const removeItem = (variantId: string) => {
    setCart((prev) => {
      const updated = new Cart(prev.getSummary().items, prev.getSummary().appliedCoupon);
      updated.removeItem(variantId);
      return updated;
    });
  };

  const applyCoupon = (code: string): boolean => {
    let success = false;
    setCart((prev) => {
      const updated = new Cart(prev.getSummary().items);
      success = updated.applyCoupon(code);
      return updated;
    });
    return success;
  };

  const removeCoupon = () => {
    setCart((prev) => {
      const updated = new Cart(prev.getSummary().items);
      updated.removeCoupon();
      return updated;
    });
  };

  const clearCart = () => {
    setCart(new Cart());
  };

  return (
    <CartContext.Provider
      value={{
        summary,
        isOpen,
        isCheckoutOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        openCheckout: () => {
          setIsOpen(false);
          setIsCheckoutOpen(true);
        },
        closeCheckout: () => setIsCheckoutOpen(false),
        addItem,
        updateQuantity,
        removeItem,
        applyCoupon,
        removeCoupon,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
