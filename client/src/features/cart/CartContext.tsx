import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { CartItem } from '@zeleni-horizont/shared';
import { loadCart, saveCart } from './cartStorage';

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  updateQty: (variantId: number, quantity: number) => void;
  removeItem: (variantId: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => loadCart());
  useEffect(() => { saveCart(items); }, [items]);

  const value = useMemo<CartContextValue>(() => ({
    items,
    count: items.reduce((s, i) => s + i.quantity, 0),
    subtotal: items.reduce((s, i) => s + i.unitPriceRsd * i.quantity, 0),
    addItem: (item, quantity = 1) => {
      setItems((prev) => {
        const idx = prev.findIndex((p) => p.variantId === item.variantId);
        if (idx >= 0) {
          const next = [...prev];
          const existing = next[idx];
          if (!existing) return prev;
          const stock = item.stockQty || existing.stockQty || 0;
          const max = stock > 0 ? stock : 9999;
          next[idx] = { ...existing, ...item, quantity: Math.min(max, existing.quantity + quantity) };
          return next;
        }
        const stock = item.stockQty || 0;
        const max = stock > 0 ? stock : 9999;
        return [...prev, { ...item, quantity: Math.min(max, Math.max(1, quantity)) }];
      });
    },
    updateQty: (variantId, quantity) => {
      setItems((prev) => prev.map((i) => {
        if (i.variantId !== variantId) return i;
        const max = i.stockQty > 0 ? i.stockQty : 9999;
        return { ...i, quantity: Math.max(1, Math.min(max, quantity)) };
      }));
    },
    removeItem: (variantId) => setItems((prev) => prev.filter((i) => i.variantId !== variantId)),
    clear: () => setItems([]),
  }), [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
