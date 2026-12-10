'use client';
import Link from '@/components/ui/Link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef } from 'react';
import { useUI } from '@/lib/ui-store';
import { lockScroll, unlockScroll } from '@/lib/scroll-lock';
import { useFocusTrap } from '@/lib/use-focus-trap';
import { EASE_ARR } from '@/lib/ease';
import { site } from '@/content/site.config';
import { Icon } from '@/components/ui/Icon';
import { menuNav } from './nav';

export function Menu() {
  const open = useUI((s) => s.menuOpen);
  const setMenu = useUI((s) => s.setMenu);
  const path = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const close = useCallback(() => setMenu(false), [setMenu]);
  useFocusTrap(ref, open, close);
  useEffect(() => {
    if (!open) return;
    lockScroll();
    return () => unlockScroll();
  }, [open]);
  useEffect(() => close(), [path, close]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="menu"
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 flex flex-col bg-surface pt-[var(--header-h)]"
          style={{ zIndex: 'var(--z-menu)' }}
          initial={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
          animate={reduce ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)', transition: { duration: 0.48, ease: EASE_ARR.drawer } }}
          exit={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.32, ease: EASE_ARR.drawer, delay: 0.06 } }}
        >
          <div className="container-x flex min-h-0 flex-1 flex-col justify-between gap-10 overflow-y-auto pt-6 pb-[max(32px,env(safe-area-inset-bottom))] lg:flex-row lg:items-end lg:pb-16" data-lenis-prevent>
            <nav aria-label="Menu">
              <ul className="grid gap-1">
                {menuNav.map((n, i) => (
                  <li key={n.href} className="line-mask">
                    <motion.span
                      className="block"
                      initial={reduce ? false : { y: '105%' }}
                      animate={{ y: 0, transition: { duration: 0.8, ease: EASE_ARR.reveal, delay: 0.16 + i * 0.05 } }}
                      exit={reduce ? undefined : { y: '105%', transition: { duration: 0.24, ease: EASE_ARR.out } }}
                    >
                      <Link
                        href={n.href}
                        onClick={close}
                        className="group inline-flex items-baseline gap-4 font-display text-[clamp(44px,7vw,96px)] leading-[1.02] font-light tracking-[-0.02em] text-text transition-colors duration-[var(--d-fast)] hover:text-accent aria-[current=page]:text-accent"
                        aria-current={path === n.href ? 'page' : undefined}
                      >
                        {n.label}
                        <Icon name="arrowOut" size={28} className="-translate-x-2 opacity-0 transition-[opacity,transform] duration-[var(--d-base)] ease-out group-hover:translate-x-0 group-hover:opacity-100" />
                      </Link>
                    </motion.span>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="grid gap-6 lg:max-w-xs lg:text-right"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_ARR.out, delay: 0.5 } }}
              exit={{ opacity: 0, transition: { duration: 0.16 } }}
            >
              <p className="font-display text-[28px] italic leading-tight text-accent">{site.slogan}</p>
              <ul className="grid gap-3 t-small text-muted">
                <li><a className="link hover:text-text" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp {site.whatsappDisplay}</a></li>
                <li><a className="link hover:text-text" href={site.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram @{site.instagram}</a></li>
                <li><a className="link hover:text-text" href={`mailto:${site.email}`}>{site.email}</a></li>
                <li>{site.hours}</li>
              </ul>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
