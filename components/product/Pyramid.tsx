'use client';
import { useEffect, useRef } from 'react';
import type { Product } from '@/content/products';
import { loadGsap } from '@/lib/load-gsap';

const TIERS = [
  { key: 'top', label: 'Saída', time: 'os primeiros minutos', w: 'w-[58%] md:w-[44%]' },
  { key: 'heart', label: 'Coração', time: 'de 30 minutos a 4 horas', w: 'w-[80%] md:w-[70%]' },
  { key: 'base', label: 'Fundo', time: 'o que fica até o fim do dia', w: 'w-full' },
] as const;

// Pirâmide olfativa: fundo → coração → saída surgem em camadas; linhas finas se desenham.
// scrub: atrelado ao scroll (home) · reveal: toca uma vez ao entrar (página de produto)
export function Pyramid({ product, mode = 'reveal' }: { product: Product; mode?: 'scrub' | 'reveal' }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let ctx: { revert: () => void } | null = null;
    let dead = false;
    void loadGsap().then(({ gsap, reducedMotion, EASE }) => {
      if (dead) return;
      ctx = gsap.context(() => {
      const tiers = gsap.utils.toArray<HTMLElement>('[data-tier]').reverse(); // fundo primeiro
      const lines = gsap.utils.toArray<HTMLElement>('[data-tier-line]').reverse();
      if (reducedMotion()) {
        gsap.set([...tiers], { opacity: 0 });
        gsap.to(tiers, { opacity: 1, duration: 0.2, scrollTrigger: { trigger: el, start: 'top 80%', once: true } });
        gsap.set(lines, { scaleX: 1 });
        return;
      }
      const tl = gsap.timeline(
        mode === 'scrub'
          ? { scrollTrigger: { trigger: el, start: 'top 85%', end: 'center 45%', scrub: 0.6 } }
          : { scrollTrigger: { trigger: el, start: 'top 80%', once: true } },
      );
      tiers.forEach((t, i) => {
        tl.fromTo(lines[i], { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: EASE.reveal }, i * 0.28);
        tl.fromTo(t.querySelectorAll('[data-tier-inner]'), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, ease: EASE.reveal, stagger: 0.06 }, i * 0.28 + 0.1);
      });
      }, el);
    });
    return () => {
      dead = true;
      ctx?.revert();
    };
  }, [mode]);

  return (
    <div ref={root} className="flex flex-col items-center">
      {TIERS.map((t) => (
        <div key={t.key} data-tier className={`${t.w} relative py-7 text-center md:py-9`}>
          <span data-tier-line className="absolute inset-x-0 top-0 h-px origin-center bg-line-strong" aria-hidden />
          <p data-tier-inner className="t-small text-accent">
            {t.label} <span className="muted">· {t.time}</span>
          </p>
          <p data-tier-inner className="mt-3 font-display text-[clamp(22px,2.4vw,34px)] leading-[1.15] font-light">
            {product.notes[t.key].join(', ')}
          </p>
        </div>
      ))}
      <span className="h-px w-full bg-line-strong" aria-hidden />
    </div>
  );
}
