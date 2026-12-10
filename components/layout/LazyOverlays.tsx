'use client';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { useCart } from '@/lib/cart-store';
import { useUI } from '@/lib/ui-store';

// Camadas que começam fechadas. Só carregam na primeira interação (ou quando são abertas),
// para não pesar no carregamento da página.
const load = {
  menu: () => import('./Menu').then((m) => m.Menu),
  cart: () => import('@/components/cart/CartDrawer').then((m) => m.CartDrawer),
  cookie: () => import('./CookieBanner').then((m) => m.CookieBanner),
  toast: () => import('@/components/ui/Toaster').then((m) => m.Toaster),
};
const Menu = dynamic(load.menu, { ssr: false });
const CartDrawer = dynamic(load.cart, { ssr: false });
const CookieBanner = dynamic(load.cookie, { ssr: false });
const Toaster = dynamic(load.toast, { ssr: false });

export function LazyOverlays() {
  const menuOpen = useUI((s) => s.menuOpen);
  const hasToast = useUI((s) => s.toasts.length > 0);
  const cartOpen = useCart((s) => s.open);
  const [warm, setWarm] = useState(false);

  // Primeira interação: pré-carrega tudo e monta o banner de cookies
  useEffect(() => {
    const evs = ['pointerdown', 'touchstart', 'keydown', 'scroll', 'wheel', 'mousemove'] as const;
    const go = () => {
      evs.forEach((e) => window.removeEventListener(e, go));
      setWarm(true);
      void Promise.all(Object.values(load).map((f) => f()));
    };
    evs.forEach((e) => window.addEventListener(e, go, { passive: true, once: true }));
    return () => evs.forEach((e) => window.removeEventListener(e, go));
  }, []);

  return (
    <>
      {(warm || menuOpen) && <Menu />}
      {(warm || cartOpen) && <CartDrawer />}
      {warm && <CookieBanner />}
      {(warm || hasToast) && <Toaster />}
    </>
  );
}
