'use client';
import Link from '@/components/ui/Link';
import { forwardRef, type ReactNode, type ButtonHTMLAttributes, type AnchorHTMLAttributes } from 'react';
import { cn } from '@/lib/format';
import { Icon } from './Icon';
import s from './Button.module.css';

type Common = {
  variant?: 'primary' | 'secondary' | 'ghost' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  full?: boolean;
  arrow?: boolean;
  state?: 'idle' | 'loading' | 'success';
  successLabel?: string;
  children: ReactNode;
  className?: string;
};

type AsButton = Common & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AsLink = Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; external?: boolean };

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, AsButton | AsLink>(function Button(props, ref) {
  const { variant = 'primary', size = 'md', full, arrow, state = 'idle', successLabel, children, className, ...rest } = props;
  const cls = cn(
    s.btn,
    s[variant],
    size !== 'md' && s[size],
    full && s.full,
    state === 'loading' && s.loading,
    state === 'success' && s.success,
    className,
  );
  const inner = (
    <>
      <span className={s.label}>
        {children}
        {arrow && <Icon name="arrow" size={18} className={s.arrow} />}
      </span>
      <span className={cn(s.stateLayer, s.stateLoading)} aria-hidden>
        <Icon name="spinner" size={20} className="spin" />
      </span>
      <span className={cn(s.stateLayer, s.stateSuccess)} aria-hidden>
        <span className={s.label} style={{ opacity: 1, transform: 'none' }}>
          <Icon name="check" size={18} /> {successLabel}
        </span>
      </span>
      <span className="sr-only" aria-live="polite">
        {state === 'loading' ? 'Carregando' : state === 'success' ? successLabel : ''}
      </span>
    </>
  );

  if ('href' in rest && rest.href) {
    const { href, external, ...a } = rest as AsLink;
    if (external || href.startsWith('http')) {
      return (
        <a ref={ref as React.Ref<HTMLAnchorElement>} href={href} className={cls} target="_blank" rel="noopener noreferrer" {...a}>
          {inner}
        </a>
      );
    }
    return (
      <Link ref={ref as React.Ref<HTMLAnchorElement>} href={href} className={cls} {...a}>
        {inner}
      </Link>
    );
  }
  const b = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} type={b.type ?? 'button'} className={cls} aria-busy={state === 'loading' || undefined} {...b}>
      {inner}
    </button>
  );
});
