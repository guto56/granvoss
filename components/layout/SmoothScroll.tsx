'use client';
import type Lenis from 'lenis';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { finePointer, reducedMotion } from '@/lib/ease';
import { loadGsap } from '@/lib/load-gsap';

type W = { __lenis?: Lenis; __gsapReady?: boolean };

// Lenis só no desktop com mouse (carregado sob demanda); celular usa a rolagem nativa.
export function SmoothScroll() {
  const path = usePathname();
  useEffect(() => {
    if (!finePointer() || reducedMotion()) return;
    let lenis: Lenis | null = null;
    let dead = false;
    let off = () => {};
    void Promise.all([import('lenis'), loadGsap()]).then(([{ default: L }, { gsap, ScrollTrigger }]) => {
      if (dead) return;
      lenis = new L({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
      (window as unknown as W).__lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (t: number) => lenis?.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      off = () => gsap.ticker.remove(tick);
    });
    return () => {
      dead = true;
      off();
      lenis?.destroy();
      delete (window as unknown as W).__lenis;
    };
  }, []);
  useEffect(() => {
    const w = window as unknown as W;
    if (!window.location.hash) {
      w.__lenis?.scrollTo(0, { immediate: true });
      window.scrollTo(0, 0);
    }
    const id = requestAnimationFrame(() => {
      // Só atualiza o ScrollTrigger se o GSAP já estiver carregado nesta visita
      if ((window as unknown as { __gsap?: boolean }).__gsap) void loadGsap().then(({ ScrollTrigger }) => ScrollTrigger.refresh());
    });
    return () => cancelAnimationFrame(id);
  }, [path]);
  return null;
}
