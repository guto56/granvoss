'use client';
import { useEffect, useRef } from 'react';
import { site } from '@/content/site.config';
import { gsap, reducedMotion, finePointer } from '@/lib/motion';

const ITEMS = ['Originais e lacrados', 'Envio para todo o Brasil', `${Math.round(site.pixDiscount * 100)}% off no Pix`, `Até ${site.installments}x sem juros`, `Frete grátis acima de R$ ${site.freeShippingFrom}`];

// Faixa contínua (40 s por volta). Desacelera no hover; parada com movimento reduzido.
export function Marquee() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!track.current || !root.current || reducedMotion()) return;
    const tw = gsap.to(track.current, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 });
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? tw.play() : tw.pause()));
    io.observe(root.current);
    const el = root.current;
    const slow = () => gsap.to(tw, { timeScale: 0.25, duration: 0.6, ease: 'power2.out' });
    const fast = () => gsap.to(tw, { timeScale: 1, duration: 0.6, ease: 'power2.out' });
    if (finePointer()) {
      el.addEventListener('pointerenter', slow);
      el.addEventListener('pointerleave', fast);
    }
    return () => {
      io.disconnect();
      el.removeEventListener('pointerenter', slow);
      el.removeEventListener('pointerleave', fast);
      tw.kill();
    };
  }, []);
  const row = (
    <ul className="flex shrink-0 items-center gap-12 pr-12" aria-hidden>
      {ITEMS.map((t) => (
        <li key={t} className="flex items-center gap-12 whitespace-nowrap font-display text-[clamp(28px,3.4vw,48px)] font-light italic">
          {t}
          <svg width="10" height="14" viewBox="0 0 44 64" className="text-accent" aria-hidden>
            <path d="M22 2 C22 2 4 26 4 40 a18 18 0 0 0 36 0 C40 26 22 2 22 2 Z" fill="currentColor" />
          </svg>
        </li>
      ))}
    </ul>
  );
  return (
    <section ref={root} aria-label="Vantagens" className="relative overflow-hidden border-y border-line py-7 lg:py-9">
      <p className="sr-only">{ITEMS.join('. ')}.</p>
      <div ref={track} className="flex w-max will-change-transform">
        {row}
        {row}
      </div>
    </section>
  );
}
