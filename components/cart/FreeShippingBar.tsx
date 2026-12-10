'use client';
import { formatBRL } from '@/lib/format';
import { site } from '@/content/site.config';

export function FreeShippingBar({ total }: { total: number }) {
  const p = Math.min(1, total / site.freeShippingFrom);
  const left = Math.max(0, site.freeShippingFrom - total);
  return (
    <div>
      <p className="t-small" aria-live="polite">
        {left > 0 ? (
          <>
            Faltam <span className="num text-accent">{formatBRL(left)}</span> para o frete grátis.
          </>
        ) : (
          <span className="text-success">Seu frete é grátis.</span>
        )}
      </p>
      <div className="mt-3 h-px w-full bg-line" aria-hidden>
        <div className="h-px origin-left bg-accent transition-transform duration-[600ms] ease-[var(--ease-reveal)]" style={{ transform: `scaleX(${p})` }} />
      </div>
    </div>
  );
}
