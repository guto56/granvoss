'use client';
import { Icon } from './Icon';

export function Qty({ value, onChange, min = 1, max = 10, label = 'Quantidade', size = 'md' }: { value: number; onChange: (v: number) => void; min?: number; max?: number; label?: string; size?: 'sm' | 'md' }) {
  const h = size === 'sm' ? 'h-10' : 'h-[52px]';
  const btn = `grid w-10 place-items-center ${h} text-muted transition-[color,transform] duration-[var(--d-fast)] ease-out active:scale-[.92] disabled:opacity-30 [@media(hover:hover)_and_(pointer:fine)]:hover:text-text`;
  return (
    <div role="group" aria-label={label} className={`inline-flex items-center rounded-[var(--r-sm)] shadow-[inset_0_0_0_1px_var(--c-line)] ${h}`}>
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Diminuir quantidade">
        <Icon name="minus" size={16} />
      </button>
      <output className="num w-8 text-center t-small" aria-live="polite">
        {value}
      </output>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Aumentar quantidade">
        <Icon name="plus" size={16} />
      </button>
    </div>
  );
}
