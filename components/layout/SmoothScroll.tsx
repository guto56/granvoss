'use client';
import Lenis from 'lenis';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { registerGsap, finePointer, reducedMotion, gsap, ScrollTrigger } from '@/lib/motion';

// Lenis só no desktop com mouse; celular usa a rolagem nativa.
export function SmoothScroll() {
  const path = usePathname();
  useEffect(() => {
    registerGsap();
    if (!finePointer() || reducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);
  useEffect(() => {
    const w = window as unknown as { __lenis?: Lenis };
    if (!window.location.hash) {
      w.__lenis?.scrollTo(0, { immediate: true });
      window.scrollTo(0, 0);
    }
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [path]);
  return null;
}
