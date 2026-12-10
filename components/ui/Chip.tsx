'use client';
import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/format';
import s from './Chip.module.css';

export function Chip({ active, count, className, children, role, ...rest }: { active?: boolean; count?: number } & ButtonHTMLAttributes<HTMLButtonElement>) {
  const a11y = role === 'radio' ? { role, 'aria-checked': !!active } : { 'aria-pressed': !!active };
  return (
    <button type="button" className={cn(s.chip, className)} {...a11y} {...rest}>
      {children}
      {count !== undefined && <span className={s.count}>{count}</span>}
    </button>
  );
}
