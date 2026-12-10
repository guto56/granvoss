'use client';
import { AnimatePresence, motion } from 'motion/react';
import { useUI } from '@/lib/ui-store';
import { EASE_ARR } from '@/lib/ease';
import { Icon } from './Icon';

export function Toaster() {
  const toasts = useUI((s) => s.toasts);
  const dismiss = useUI((s) => s.dismiss);
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 flex flex-col items-center gap-2 p-4 md:top-[calc(var(--header-h)+8px)] md:bottom-auto md:items-end md:px-6" style={{ zIndex: 'var(--z-toast)' }} aria-live="polite" role="status">
      <AnimatePresence initial={false}>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: EASE_ARR.out } }}
            exit={{ opacity: 0, y: 8, scale: 0.98, transition: { duration: 0.24, ease: EASE_ARR.out } }}
            className="pointer-events-auto flex w-full max-w-[380px] items-start gap-3 rounded-[var(--r-md)] bg-surface-2 p-4 shadow-[var(--shadow-overlay)]"
          >
            <span className={t.tone === 'error' ? 'text-error' : 'text-accent'}>
              <Icon name={t.tone === 'error' ? 'warning' : 'check'} size={20} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="t-small font-medium">{t.title}</p>
              {t.body && <p className="t-small muted">{t.body}</p>}
            </div>
            <button type="button" onClick={() => dismiss(t.id)} className="-m-1 grid size-8 place-items-center text-muted transition-colors duration-[var(--d-fast)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-text" aria-label="Fechar aviso">
              <Icon name="close" size={16} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
