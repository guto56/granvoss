'use client';
import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';
import { reducedMotion } from '@/lib/ease';
import { loadGsap } from '@/lib/load-gsap';

type Kind = 'lines' | 'fade' | 'clip';

// Revelação ao entrar na tela (uma vez).
// O que já está visível ao carregar aparece direto (sem esperar JavaScript, bom para o LCP).
// O que está abaixo fica pendente e revela ao entrar: fade/clip com CSS, lines com GSAP SplitText sob demanda.
export function Reveal({ as: Tag = 'div', kind = 'fade', delay = 0, className, style, children, id }: { as?: ElementType; kind?: Kind; delay?: number; className?: string; style?: CSSProperties; children: ReactNode; start?: string; id?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return; // já visível
    const reduce = reducedMotion();
    el.dataset.pending = '';
    let cleanup = () => {};
    let dead = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (kind !== 'lines' || reduce) {
          requestAnimationFrame(() => delete el.dataset.pending);
          return;
        }
        void loadGsap().then(({ gsap, SplitText, EASE }) => {
          if (dead) return;
          const split = SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'line-inner',
            autoSplit: true,
            onSplit: (self) => {
              delete el.dataset.pending;
              return gsap.from(self.lines, { yPercent: 110, duration: 0.9, ease: EASE.reveal, stagger: 0.06, delay });
            },
          });
          cleanup = () => split.revert();
        });
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    io.observe(el);
    return () => {
      dead = true;
      io.disconnect();
      cleanup();
    };
  }, [kind, delay]);
  return (
    <Tag ref={ref} id={id} data-reveal={kind} className={className} style={{ ...style, transitionDelay: delay ? `${delay}s` : undefined }}>
      {children}
    </Tag>
  );
}
