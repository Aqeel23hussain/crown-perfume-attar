'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Cart, type CartItemProps, type CartSummary } from '@crown/commerce-domain';

interface CartContextValue {
  summary: CartSummary;
  isOpen: boolean;
  isEnquiryOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  openEnquiry: () => void;
  closeEnquiry: () => void;
  addItem: (item: CartItemProps) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  removeItem: (variantId: string) => void;
  clearCart: () => void;
}

const defaultSummary: CartSummary = {
  items: [],
  itemCount: 0,
  subtotalInPaise: 0,
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = 'crown_enquiry_bag_v2';
const LEGACY_STORAGE_KEY = 'crown_cart_v1';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart>(() => new Cart());
  const [isOpen, setIsOpen] = useState(false);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  // Restore existing selections, but intentionally discard obsolete coupon/shipping fields.
  useEffect(() => {
    try {
      const stored =
        localStorage.getItem(STORAGE_KEY) ??
        localStorage.getItem(LEGACY_STORAGE_KEY);

      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed.items)) {
          setCart(new Cart(parsed.items));
        }
      }
      localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {
      // Ignore invalid local data; keep a clean enquiry bag.
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ items: cart.getSummary().items })
      );
    } catch {
      // Storage unavailable or quota exceeded.
    }
  }, [cart, isHydrated]);

  const summary = useMemo(
    () => (isHydrated ? cart.getSummary() : defaultSummary),
    [cart, isHydrated]
  );

  const addItem = (item: CartItemProps) => {
    setCart((previous) => {
      const updated = new Cart(previous.getSummary().items);
      updated.addItem(item);
      return updated;
    });
    setIsOpen(true);
  };

  const updateQuantity = (variantId: string, quantity: number) => {
    setCart((previous) => {
      const updated = new Cart(previous.getSummary().items);
      updated.updateQuantity(variantId, quantity);
      return updated;
    });
  };

  const removeItem = (variantId: string) => {
    setCart((previous) => {
      const updated = new Cart(previous.getSummary().items);
      updated.removeItem(variantId);
      return updated;
    });
  };

  const clearCart = () => setCart(new Cart());

  return (
    <CartContext.Provider
      value={{
        summary,
        isOpen,
        isEnquiryOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        openEnquiry: () => {
          setIsOpen(false);
          setIsEnquiryOpen(true);
        },
        closeEnquiry: () => setIsEnquiryOpen(false),
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
}
