'use client';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { CartLine } from './pricing';

type CartState = {
  lines: CartLine[];
  coupon: string | null;
  open: boolean;
  lastAdded: number; // timestamp, dispara o pulso do contador
  add: (slug: string, ml: number, qty?: number) => void;
  setQty: (slug: string, ml: number, qty: number) => void;
  remove: (slug: string, ml: number) => void;
  setCoupon: (c: string | null) => void;
  clear: () => void;
  setOpen: (o: boolean) => void;
};

const MAX_QTY = 10;

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      coupon: null,
      open: false,
      lastAdded: 0,
      add: (slug, ml, qty = 1) =>
        set((s) => {
          const i = s.lines.findIndex((l) => l.slug === slug && l.ml === ml);
          const lines = [...s.lines];
          if (i >= 0) lines[i] = { ...lines[i], qty: Math.min(MAX_QTY, lines[i].qty + qty) };
          else lines.push({ slug, ml, qty: Math.min(MAX_QTY, qty) });
          return { lines, lastAdded: Date.now() };
        }),
      setQty: (slug, ml, qty) =>
        set((s) => ({
          lines: s.lines
            .map((l) => (l.slug === slug && l.ml === ml ? { ...l, qty: Math.max(0, Math.min(MAX_QTY, qty)) } : l))
            .filter((l) => l.qty > 0),
        })),
      remove: (slug, ml) => set((s) => ({ lines: s.lines.filter((l) => !(l.slug === slug && l.ml === ml)) })),
      setCoupon: (coupon) => set({ coupon }),
      clear: () => set({ lines: [], coupon: null }),
      setOpen: (open) => set({ open }),
    }),
    {
      name: 'granvoss-sacola',
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ lines: s.lines, coupon: s.coupon }),
      skipHydration: true,
    },
  ),
);

export { MAX_QTY };
