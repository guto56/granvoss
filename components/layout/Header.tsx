'use client';
import Link from '@/components/ui/Link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useCart } from '@/lib/cart-store';
import { useUI } from '@/lib/ui-store';
import { cn } from '@/lib/format';
import { Icon } from '@/components/ui/Icon';
import { Wordmark } from './Wordmark';
import { mainNav } from './nav';

export function Header() {
  const path = usePathname();
  const count = useCart((s) => s.lines.reduce((a, l) => a + l.qty, 0));
  const lastAdded = useCart((s) => s.lastAdded);
  const setOpen = useCart((s) => s.setOpen);
  const menuOpen = useUI((s) => s.menuOpen);
  const setMenu = useUI((s) => s.setMenu);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [pulse, setPulse] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 24);
      if (Math.abs(y - last.current) > 6) {
        setHidden(y > last.current && y > 160);
        last.current = y;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!lastAdded) return;
    setHidden(false);
    setPulse(true);
    const t = setTimeout(() => setPulse(false), 600);
    return () => clearTimeout(t);
  }, [lastAdded]);

  const isActive = (href: string) => {
    const [p] = href.split('?');
    return p !== '/' && path === p && !href.includes('?');
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 transition-[transform,background-color,box-shadow] duration-[320ms] ease-out',
        hidden && !menuOpen ? '-translate-y-full' : 'translate-y-0',
        solid && !menuOpen ? 'bg-black/72 shadow-[0_1px_0_var(--c-line)] backdrop-blur-md' : 'bg-transparent',
      )}
      style={{ zIndex: 'var(--z-header)' }}
    >
      <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link href="/" className="relative z-10 -my-2 py-2" aria-label="Granvoss Conect, página inicial">
          <Wordmark />
        </Link>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-10">
            {mainNav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="link t-small text-muted transition-colors duration-[var(--d-fast)] hover:text-text aria-[current=page]:text-text" aria-current={isActive(n.href) ? 'page' : undefined}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="relative z-10 -mr-3 flex items-center">
          <Link href="/catalogo/?busca=1" className="grid size-11 place-items-center text-text transition-[color,transform] duration-[var(--d-fast)] ease-out active:scale-[.92] [@media(hover:hover)_and_(pointer:fine)]:hover:text-accent" aria-label="Buscar perfumes">
            <Icon name="search" size={22} />
          </Link>
          <button type="button" onClick={() => setOpen(true)} className="relative grid size-11 place-items-center text-text transition-[color,transform] duration-[var(--d-fast)] ease-out active:scale-[.92] [@media(hover:hover)_and_(pointer:fine)]:hover:text-accent" aria-label={`Abrir sacola, ${count} ${count === 1 ? 'item' : 'itens'}`}>
            <Icon name="bag" size={22} />
            <span
              className={cn(
                'num absolute top-1.5 right-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-accent px-1 text-[11px] leading-none font-semibold text-[var(--c-on-accent)] transition-[transform,opacity] duration-[var(--d-base)] ease-out',
                count ? 'scale-100 opacity-100' : 'scale-50 opacity-0',
                pulse && 'scale-125',
              )}
              aria-hidden
              suppressHydrationWarning
            >
              {count}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setMenu(!menuOpen)}
            className="group ml-1 flex h-11 items-center gap-3 px-3 t-small transition-colors duration-[var(--d-fast)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-accent"
            aria-expanded={menuOpen}
            aria-controls="menu"
          >
            <span className="hidden sm:inline">{menuOpen ? 'Fechar' : 'Menu'}</span>
            <span className="relative block h-3 w-6" aria-hidden>
              <span className={cn('absolute left-0 h-px w-6 bg-current transition-transform duration-[var(--d-base)] ease-out', menuOpen ? 'top-1.5 rotate-45' : 'top-0.5')} />
              <span className={cn('absolute left-0 h-px w-6 bg-current transition-transform duration-[var(--d-base)] ease-out', menuOpen ? 'top-1.5 -rotate-45' : 'top-2.5')} />
            </span>
            <span className="sr-only sm:hidden">{menuOpen ? 'Fechar menu' : 'Abrir menu'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
