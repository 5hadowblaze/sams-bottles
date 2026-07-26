"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import {
  products,
  summitFlask,
  type ProductSize,
} from "@/lib/products";

export type CartLine = {
  productId: string;
  size: ProductSize;
  colorId: string;
  qty: number;
};

type CartActions = {
  add: (item: {
    productId: string;
    size: ProductSize;
    colorId: string;
    qty?: number;
  }) => void;
  remove: (productId: string, size: ProductSize, colorId: string) => void;
  setQty: (
    productId: string,
    size: ProductSize,
    colorId: string,
    qty: number
  ) => void;
  clear: () => void;
  openCart: () => void;
  closeCart: () => void;
  setCartOpen: (open: boolean) => void;
  openCheckout: () => void;
  closeCheckout: () => void;
  setCheckoutOpen: (open: boolean) => void;
  /** Clears cart, closes checkout/cart, returns a fake order id. */
  completeOrder: () => string;
};

type CartState = {
  lines: CartLine[];
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  lastOrderId: string | null;
} & CartActions;

function lineKey(line: Pick<CartLine, "productId" | "size" | "colorId">) {
  return `${line.productId}:${line.size}:${line.colorId}`;
}

function findProduct(productId: string) {
  return products.find((p) => p.id === productId) ?? summitFlask;
}

export function getLineUnitPriceCents(line: CartLine): number {
  return findProduct(line.productId).priceCents[line.size];
}

export function getLineSubtotalCents(line: CartLine): number {
  return getLineUnitPriceCents(line) * line.qty;
}

export function getCartSubtotalCents(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + getLineSubtotalCents(line), 0);
}

export function getCartItemCount(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.qty, 0);
}

export function formatGBP(cents: number): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(cents / 100);
}

function makeOrderId(): string {
  const stamp = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `SB-${stamp}-${rand}`;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      isCartOpen: false,
      isCheckoutOpen: false,
      lastOrderId: null,

      add: ({ productId, size, colorId, qty = 1 }) => {
        const amount = Math.max(1, Math.floor(qty));
        set((state) => {
          const key = lineKey({ productId, size, colorId });
          const existing = state.lines.find((l) => lineKey(l) === key);
          if (existing) {
            return {
              lines: state.lines.map((l) =>
                lineKey(l) === key ? { ...l, qty: l.qty + amount } : l
              ),
            };
          }
          return {
            lines: [...state.lines, { productId, size, colorId, qty: amount }],
          };
        });
      },

      remove: (productId, size, colorId) => {
        const key = lineKey({ productId, size, colorId });
        set((state) => ({
          lines: state.lines.filter((l) => lineKey(l) !== key),
        }));
      },

      setQty: (productId, size, colorId, qty) => {
        const key = lineKey({ productId, size, colorId });
        const next = Math.floor(qty);
        if (next <= 0) {
          get().remove(productId, size, colorId);
          return;
        }
        set((state) => ({
          lines: state.lines.map((l) =>
            lineKey(l) === key ? { ...l, qty: next } : l
          ),
        }));
      },

      clear: () => set({ lines: [] }),

      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),
      setCartOpen: (open) => set({ isCartOpen: open }),

      openCheckout: () => set({ isCheckoutOpen: true, isCartOpen: false }),
      closeCheckout: () => set({ isCheckoutOpen: false }),
      setCheckoutOpen: (open) => set({ isCheckoutOpen: open }),

      completeOrder: () => {
        const orderId = makeOrderId();
        set({
          lines: [],
          isCartOpen: false,
          isCheckoutOpen: true,
          lastOrderId: orderId,
        });
        return orderId;
      },
    }),
    {
      name: "sams-bottles-cart",
      partialize: (state) => ({ lines: state.lines }),
    }
  )
);
