'use client';
import { useEffect, useRef, useState } from 'react';
import type { Product } from '@/content/products';
import { useCart } from '@/lib/cart-store';
import { useUI } from '@/lib/ui-store';
import { productMessage, waLink } from '@/lib/whatsapp';
import { productImg } from '@/lib/media';
import { reducedMotion, EASE } from '@/lib/ease';
import { site } from '@/content/site.config';
import { Button } from '@/components/ui/Button';
import { Price } from '@/components/ui/Price';
import { Qty } from '@/components/ui/Qty';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/format';

export function BuyBox({ product: p }: { product: Product }) {
  const [ml, setMl] = useState(p.sizes[p.sizes.length - 1].ml);
  const [qty, setQty] = useState(1);
  const [state, setState] = useState<'idle' | 'loading' | 'success'>('idle');
  const add = useCart((s) => s.add);
  const toast = useUI((s) => s.toast);
  const setOpen = useCart((s) => s.setOpen);
  const btn = useRef<HTMLButtonElement>(null);
  const timers = useRef<number[]>([]);
  const size = p.sizes.find((s) => s.ml === ml)!;

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const fly = () => {
    if (reducedMotion() || !btn.current) return;
    const target = document.querySelector<HTMLElement>('header [aria-label^="Abrir sacola"]');
    if (!target) return;
    const a = btn.current.getBoundingClientRect();
    const b = target.getBoundingClientRect();
    const img = document.createElement('img');
    img.src = productImg(p.slug, 1).src.replace('-820', '-480');
    img.alt = '';
    Object.assign(img.style, { position: 'fixed', left: `${a.left + a.width / 2 - 28}px`, top: `${a.top - 36}px`, width: '56px', height: '70px', objectFit: 'cover', borderRadius: '2px', zIndex: '100', pointerEvents: 'none', boxShadow: 'var(--shadow-overlay)' });
    document.body.appendChild(img);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2);
    const dy = b.top + b.height / 2 - (a.top - 36 + 35);
    // Miniatura voa até a sacola (WAAPI, só transform e opacity)
    const anim = img.animate(
      [
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
        { transform: `translate(${dx * 0.5}px, ${dy * 0.25}px) scale(0.7)`, opacity: 1, offset: 0.5 },
        { transform: `translate(${dx}px, ${dy}px) scale(0.2)`, opacity: 0 },
      ],
      { duration: 600, easing: EASE.inOut, fill: 'forwards' },
    );
    anim.onfinish = () => img.remove();
  };

  const onAdd = () => {
    if (state !== 'idle') return;
    setState('loading');
    timers.current.push(
      window.setTimeout(() => {
        add(p.slug, ml, qty);
        fly();
        setState('success');
        toast({ title: 'Adicionado à sacola', body: `${p.name}, ${ml} ml${qty > 1 ? ` · ${qty} unidades` : ''}` });
        timers.current.push(window.setTimeout(() => setState('idle'), 1800));
      }, 380),
    );
  };

  return (
    <div className="grid gap-8">
      <div>
        <Price value={size.price * qty} size="lg" />
        {qty > 1 && <p className="t-micro mt-1 muted num">{qty} × {size.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>}
      </div>

      {p.sizes.length > 1 && (
        <fieldset>
          <legend className="t-small mb-3 muted">Tamanho</legend>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Tamanho">
            {p.sizes.map((s) => (
              <button
                key={s.ml}
                type="button"
                role="radio"
                aria-checked={ml === s.ml}
                onClick={() => setMl(s.ml)}
                className={cn(
                  'flex h-[52px] min-w-24 flex-col items-center justify-center rounded-[var(--r-sm)] px-5 transition-[box-shadow,background-color,color,transform] duration-[var(--d-base)] ease-out active:scale-[.97]',
                  ml === s.ml ? 'bg-surface-2 shadow-[inset_0_0_0_1px_var(--c-accent)]' : 'text-muted shadow-[inset_0_0_0_1px_var(--c-line)] hover:text-text hover:shadow-[inset_0_0_0_1px_var(--c-line-strong)]',
                )}
              >
                <span className="num t-small font-medium">{s.ml} ml</span>
              </button>
            ))}
          </div>
        </fieldset>
      )}
      {p.sizes.length === 1 && (
        <p className="t-small muted">
          Tamanho: <span className="text-text">{p.sizes[0].ml} ml</span>
        </p>
      )}

      <div className="flex gap-3">
        <Qty value={qty} onChange={setQty} />
        <Button ref={btn} full onClick={onAdd} state={state} successLabel="Na sacola">
          Adicionar à sacola
        </Button>
      </div>
      <div className="-mt-5 flex flex-wrap items-center justify-between gap-3">
        <Button href={waLink(productMessage(p.name, p.brand, ml))} variant="ghost" className="!px-0">
          <Icon name="whatsapp" size={18} /> Comprar pelo WhatsApp
        </Button>
        <button type="button" onClick={() => setOpen(true)} className="link t-small text-muted hover:text-text">
          Ver sacola
        </button>
      </div>

      <ul className="grid gap-3 border-t border-line pt-6 t-small muted">
        <li className="flex items-center gap-3"><Icon name="seal" size={18} className="text-accent" /> Original, lacrado, com código de lote</li>
        <li className="flex items-center gap-3"><Icon name="truck" size={18} className="text-accent" /> Frete grátis acima de R$ {site.freeShippingFrom} · {site.shippingDays}</li>
        <li className="flex items-center gap-3"><Icon name="pix" size={18} className="text-accent" /> {Math.round(site.pixDiscount * 100)}% off no Pix ou até {site.installments}x sem juros</li>
      </ul>
    </div>
  );
}
