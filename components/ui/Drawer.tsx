'use client';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, type ReactNode } from 'react';
import { lockScroll, unlockScroll } from '@/lib/scroll-lock';
import { useFocusTrap } from '@/lib/use-focus-trap';
import { useMedia } from '@/lib/use-media';
import { EASE_ARR } from '@/lib/motion';
import { Icon } from './Icon';

// Gaveta: lateral no desktop, folha de baixo no celular (arrastável para fechar).
export function Drawer({ open, onClose, title, children, footer }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  const mobile = useMedia('(max-width: 767px)');
  const reduce = useReducedMotion();
  const close = useCallback(() => onClose(), [onClose]);
  useFocusTrap(panel, open, close);
  useEffect(() => {
    if (!open) return;
    lockScroll();
    return () => unlockScroll();
  }, [open]);

  const hidden = reduce ? { opacity: 0 } : mobile ? { y: '100%' } : { x: '100%' };
  const shown = reduce ? { opacity: 1 } : mobile ? { y: 0 } : { x: 0 };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0" style={{ zIndex: 'var(--z-drawer)' }}>
          <motion.div
            className="absolute inset-0 bg-[var(--c-scrim)] backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.48, ease: EASE_ARR.drawer } }}
            exit={{ opacity: 0, transition: { duration: 0.32, ease: EASE_ARR.drawer } }}
            onClick={close}
            aria-hidden
          />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className="absolute flex flex-col bg-surface shadow-[var(--shadow-overlay)] max-md:inset-x-0 max-md:bottom-0 max-md:max-h-[88svh] max-md:rounded-t-[var(--r-md)] md:inset-y-0 md:right-0 md:w-[min(480px,100vw)]"
            initial={hidden}
            animate={{ ...shown, transition: { duration: 0.48, ease: EASE_ARR.drawer } }}
            exit={{ ...hidden, transition: { duration: 0.32, ease: EASE_ARR.drawer } }}
            drag={mobile && !reduce ? 'y' : false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.04, bottom: 0.6 }}
            onDragEnd={(_, i) => {
              if (i.offset.y > 120 || i.velocity.y > 600) close();
            }}
          >
            {mobile && <div className="mx-auto mt-3 h-1 w-10 shrink-0 rounded-full bg-line-strong" aria-hidden />}
            <header className="flex items-center justify-between gap-4 border-b border-line px-6 py-5 md:px-8">
              <h2 className="t-h3">{title}</h2>
              <button type="button" onClick={close} className="-mr-2 grid size-11 place-items-center rounded-full text-muted transition-[color,transform] duration-[var(--d-fast)] ease-out active:scale-[.92] [@media(hover:hover)_and_(pointer:fine)]:hover:text-text" aria-label="Fechar">
                <Icon name="close" size={22} />
              </button>
            </header>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-6 md:px-8" data-lenis-prevent>
              {children}
            </div>
            {footer && <footer className="border-t border-line px-6 pt-5 pb-[max(20px,env(safe-area-inset-bottom))] md:px-8">{footer}</footer>}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
