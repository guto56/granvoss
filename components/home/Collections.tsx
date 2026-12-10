'use client';
import Link from '@/components/ui/Link';
import { useLayoutEffect, useRef } from 'react';
import { collections } from '@/content/collections';
import { products } from '@/content/products';
import { productImg } from '@/lib/media';
import { registerGsap, gsap, ScrollTrigger, reducedMotion } from '@/lib/motion';
import { Img } from '@/components/ui/Img';
import { Icon } from '@/components/ui/Icon';
import { SectionHead } from '@/components/ui/SectionHead';

const countFor = (id: string) =>
  products.filter((p) => (id === 'arabes' || id === 'nicho' ? p.line === id : p.gender === id)).length;

// Coleções em scroll horizontal. Desktop: faixa presa, o scroll vertical move os cards.
// Celular: swipe nativo com scroll-snap. Cards ganham perspectiva conforme a posição na tela.
export function Collections() {
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    const tr = rail.current;
    if (!el || !tr) return;
    registerGsap();
    const reduce = reducedMotion();
    const cards = Array.from(tr.querySelectorAll<HTMLElement>('[data-card]'));
    const tilt = () => {
      if (reduce) return;
      const vw = window.innerWidth;
      for (const c of cards) {
        const r = c.getBoundingClientRect();
        const d = (r.left + r.width / 2 - vw / 2) / vw; // -0.5..0.5 aprox.
        const ry = Math.max(-8, Math.min(8, -d * 16));
        c.style.transform = `perspective(1200px) rotateY(${ry.toFixed(2)}deg)`;
      }
    };

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (pointer: fine)', () => {
      if (reduce) return;
      const dist = () => tr.scrollWidth - window.innerWidth + parseFloat(getComputedStyle(tr).paddingLeft);
      gsap.to(tr, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, onUpdate: tilt },
      });
      tilt();
    });
    mm.add('(max-width: 1023px), (pointer: coarse)', () => {
      const onScroll = () => requestAnimationFrame(tilt);
      tr.addEventListener('scroll', onScroll, { passive: true });
      tilt();
      return () => tr.removeEventListener('scroll', onScroll);
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="col-title" className="relative overflow-hidden py-[var(--s-section)] lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:py-0">
      <div className="container-x">
        <SectionHead
          title={<span id="col-title">Coleções</span>}
          intro="Do oud mais escuro ao floral mais leve. Comece pelo caminho que combina com você."
          aside={
            <Link href="/catalogo/" className="link t-small inline-flex items-center gap-2 text-accent">
              Ver todos os perfumes <Icon name="arrow" size={16} />
            </Link>
          }
        />
      </div>
      <div
        ref={rail}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-2 [scroll-padding-inline:var(--gutter)] lg:mt-16 lg:snap-none lg:gap-6 lg:overflow-visible lg:will-change-transform"
        tabIndex={-1}
      >
        {collections.map((c) => {
          const img = productImg(c.cover, 1);
          return (
            <Link
              key={c.id}
              href={c.href}
              data-card
              className="group relative block w-[78vw] shrink-0 snap-start overflow-hidden rounded-[var(--r-md)] bg-surface sm:w-[44vw] lg:w-[min(30vw,440px)] [transform-style:preserve-3d] will-change-transform"
            >
              <Img {...img} alt="" sizes="(min-width:1024px) 30vw, 78vw" className="aspect-[4/5]" imgClassName="transition-transform duration-[900ms] ease-[var(--ease-reveal)] group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(0_0_0/0.85),transparent_55%)]" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 lg:p-7">
                <div>
                  <h3 className="t-h3 transition-colors duration-[var(--d-fast)] group-hover:text-accent-hi">{c.title}</h3>
                  <p className="t-small mt-2 max-w-[28ch] text-text/75">{c.description}</p>
                </div>
                <span className="num t-small shrink-0 text-muted">{String(countFor(c.id)).padStart(2, '0')}</span>
              </div>
            </Link>
          );
        })}
        <div className="w-px shrink-0 lg:w-[calc(var(--gutter))]" aria-hidden />
      </div>
    </section>
  );
}
