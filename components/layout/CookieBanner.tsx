'use client';
import Link from '@/components/ui/Link';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useUI } from '@/lib/ui-store';
import { EASE_ARR } from '@/lib/ease';
import { Button } from '@/components/ui/Button';

const KEY = 'granvoss-cookies';

// LGPD: o site só usa armazenamento essencial (sacola e esta escolha). Sem rastreadores.
export function CookieBanner() {
  const ready = useUI((s) => s.ready);
  const [show, setShow] = useState(false);
  // Aparece depois da primeira interação (rolar, tocar ou teclar), sem cobrir a primeira tela
  useEffect(() => {
    if (!ready || localStorage.getItem(KEY)) return;
    let t = 0;
    const evs = ['scroll', 'pointerdown', 'keydown', 'wheel', 'touchstart'] as const;
    const go = () => {
      evs.forEach((e) => window.removeEventListener(e, go));
      t = window.setTimeout(() => setShow(true), 900);
    };
    evs.forEach((e) => window.addEventListener(e, go, { passive: true, once: true }));
    return () => {
      clearTimeout(t);
      evs.forEach((e) => window.removeEventListener(e, go));
    };
  }, [ready]);
  const choose = (v: 'aceito' | 'recusado') => {
    localStorage.setItem(KEY, v);
    setShow(false);
  };
  return (
    <AnimatePresence>
      {show && (
        <motion.aside
          role="region"
          aria-label="Aviso de cookies"
          className="fixed inset-x-3 bottom-3 max-w-[440px] rounded-[var(--r-md)] bg-surface-2 p-5 shadow-[var(--shadow-overlay)] md:inset-x-auto md:bottom-6 md:left-6 md:p-6"
          style={{ zIndex: 'var(--z-cookie)' }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_ARR.out } }}
          exit={{ opacity: 0, y: 16, transition: { duration: 0.24, ease: EASE_ARR.out } }}
        >
          <p className="t-small">
            Usamos apenas o armazenamento essencial para guardar sua sacola e suas preferências. Nada de rastreamento ou anúncios.{' '}
            <Link href="/privacidade/" className="link text-accent">
              Política de privacidade
            </Link>
          </p>
          <div className="mt-4 flex gap-2">
            <Button size="sm" onClick={() => choose('aceito')}>
              Entendi
            </Button>
            <Button size="sm" variant="secondary" onClick={() => choose('recusado')}>
              Recusar
            </Button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
