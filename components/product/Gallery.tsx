'use client';
import { useRef, useState } from 'react';
import { productImg } from '@/lib/media';
import { Img } from '@/components/ui/Img';
import { cn } from '@/lib/format';

// Desktop: fotos empilhadas (coluna rola ao lado do BuyBox fixo). Celular: swipe com indicador.
export function Gallery({ slug, name }: { slug: string; name: string }) {
  const imgs = [productImg(slug, 1), productImg(slug, 2)];
  const [idx, setIdx] = useState(0);
  const rail = useRef<HTMLDivElement>(null);
  const onScroll = () => {
    const el = rail.current;
    if (!el) return;
    setIdx(Math.round(el.scrollLeft / el.clientWidth));
  };
  const go = (i: number) => rail.current?.scrollTo({ left: i * (rail.current?.clientWidth ?? 0), behavior: 'smooth' });
  return (
    <div>
      <div ref={rail} onScroll={onScroll} className="no-scrollbar -mx-[var(--gutter)] flex snap-x snap-mandatory overflow-x-auto lg:mx-0 lg:grid lg:gap-4 lg:overflow-visible" aria-label={`Fotos de ${name}`} role="region">
        {imgs.map((im, i) => (
          <div key={i} className="w-full shrink-0 snap-center lg:w-auto">
            <Img {...im} alt={i === 0 ? `${name}, frasco ilustrativo de frente` : `${name}, detalhe da tampa e do vidro`} sizes="(min-width: 1024px) 50vw, 100vw" priority={i === 0} />
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-center gap-2 lg:hidden" role="tablist" aria-label="Escolher foto">
        {imgs.map((_, i) => (
          <button key={i} type="button" role="tab" aria-selected={idx === i} aria-label={`Foto ${i + 1}`} onClick={() => go(i)} className="grid h-6 w-8 place-items-center">
            <span className={cn('block h-px transition-[width,background-color] duration-[var(--d-base)] ease-out', idx === i ? 'w-8 bg-accent' : 'w-4 bg-line-strong')} />
          </button>
        ))}
      </div>
    </div>
  );
}
