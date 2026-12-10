'use client';
import { useEffect, useRef, type ReactNode } from 'react';
import { finePointer, reducedMotion } from '@/lib/ease';
import { loadGsap } from '@/lib/load-gsap';

// Atração magnética de até 6px (só com mouse, sem movimento reduzido).
export function Magnetic({ children, strength = 6, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !finePointer() || reducedMotion()) return;
    let xTo = (_: number) => {};
    let yTo = (_: number) => {};
    void loadGsap().then(({ gsap }) => {
      xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
      yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      xTo(dx * strength);
      yTo(dy * strength);
    };
    const leave = () => { xTo(0); yTo(0); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [strength]);
  return (
    <span ref={ref} className={className} style={{ display: 'inline-flex' }}>
      {children}
    </span>
  );
}
