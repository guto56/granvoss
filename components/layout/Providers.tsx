'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useCart } from '@/lib/cart-store';
import { useUI } from '@/lib/ui-store';

export function Providers() {
  const path = usePathname();
  const setReady = useUI((s) => s.setReady);
  useEffect(() => {
    useCart.persist.rehydrate();
    // Na home quem libera é o preloader do hero; nas demais páginas, libera já.
    if (path !== '/') setReady();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}
