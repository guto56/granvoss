'use client';
// Trava o scroll da página (Lenis + nativo) enquanto gaveta/menu estão abertos.
let locks = 0;
export function lockScroll() {
  locks++;
  if (locks > 1) return;
  const w = window as unknown as { __lenis?: { stop: () => void } };
  w.__lenis?.stop();
  const sb = window.innerWidth - document.documentElement.clientWidth;
  document.documentElement.style.overflow = 'hidden';
  document.documentElement.style.paddingRight = sb ? `${sb}px` : '';
}
export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks) return;
  const w = window as unknown as { __lenis?: { start: () => void } };
  w.__lenis?.start();
  document.documentElement.style.overflow = '';
  document.documentElement.style.paddingRight = '';
}
