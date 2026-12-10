'use client';
import { create } from 'zustand';

type Toast = { id: number; title: string; body?: string; tone?: 'default' | 'success' | 'error' };
type UI = {
  menuOpen: boolean;
  setMenu: (o: boolean) => void;
  toasts: Toast[];
  toast: (t: Omit<Toast, 'id'>) => void;
  dismiss: (id: number) => void;
  ready: boolean; // preloader terminou
  setReady: () => void;
};

let n = 0;
export const useUI = create<UI>((set, get) => ({
  menuOpen: false,
  setMenu: (menuOpen) => set({ menuOpen }),
  toasts: [],
  toast: (t) => {
    const id = ++n;
    set({ toasts: [...get().toasts.slice(-2), { ...t, id }] });
    setTimeout(() => get().dismiss(id), 4200);
  },
  dismiss: (id) => set({ toasts: get().toasts.filter((x) => x.id !== id) }),
  ready: false,
  setReady: () => set({ ready: true }),
}));
