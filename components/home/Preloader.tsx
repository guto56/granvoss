'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap, EASE, reducedMotion } from '@/lib/motion';

const WORD = 'Granvoss Conect';

// Preloader obrigatório do hero: contador 0–100 ligado aos quadros carregados.
// Sai com a cortina subindo quando `done` vira true.
export function Preloader({ progress, done, onExited }: { progress: number; done: boolean; onExited: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const shown = useRef({ v: 0 });
  const [gone, setGone] = useState(false);

  // Entrada do wordmark letra a letra
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-ch]', { yPercent: 110, duration: 0.9, ease: EASE.reveal, stagger: 0.035, delay: 0.1 });
    }, el);
    return () => ctx.revert();
  }, []);

  // Contador acompanha o progresso real, suavizado
  useEffect(() => {
    const t = gsap.to(shown.current, {
      v: progress * 100,
      duration: 0.5,
      ease: 'power2.out',
      onUpdate: () => {
        if (num.current) num.current.textContent = String(Math.round(shown.current.v));
      },
    });
    return () => {
      t.kill();
    };
  }, [progress]);

  useEffect(() => {
    if (!done || !root.current) return;
    const el = root.current;
    if (document.hidden || reducedMotion()) {
      setGone(true);
      onExited();
      return;
    }
    const tl = gsap.timeline({
      onComplete: () => {
        setGone(true);
        onExited();
      },
    });
    tl.to(shown.current, { v: 100, duration: 0.3, ease: 'power2.out', onUpdate: () => num.current && (num.current.textContent = String(Math.round(shown.current.v))) })
      .to(el.querySelectorAll('[data-ch], [data-fade]'), { yPercent: -110, opacity: 0, duration: 0.5, ease: EASE.inOut, stagger: 0.012 }, '+=0.1')
      .to(el, { yPercent: -100, duration: 0.8, ease: EASE.inOut }, '-=0.25');
    return () => {
      tl.kill();
    };
  }, [done, onExited]);

  if (gone) return null;
  return (
    <div ref={root} className="fixed inset-0 flex flex-col justify-between bg-black px-[var(--gutter)] py-8 lg:py-12" style={{ zIndex: 'var(--z-preloader)' }} role="status" aria-label="Carregando">
      <span className="t-small text-muted" data-fade>
        Do Oriente ao seu pulso.
      </span>
      <div className="flex items-end justify-between gap-6">
        <p className="font-display text-[clamp(44px,9vw,148px)] leading-[0.9] font-light tracking-[-0.02em]" aria-hidden>
          {WORD.split('').map((c, i) => (
            <span key={i} className="inline-block overflow-clip pb-[0.08em] align-bottom">
              <span data-ch className={`inline-block ${i > 8 ? 'italic text-accent' : ''}`}>
                {c === ' ' ? ' ' : c}
              </span>
            </span>
          ))}
        </p>
        <p className="num font-display text-[clamp(32px,5vw,72px)] leading-none font-light text-muted" data-fade>
          <span ref={num}>0</span>
        </p>
      </div>
      <span className="sr-only">Carregando o site</span>
    </div>
  );
}
