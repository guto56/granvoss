'use client';
import { useLayoutEffect, useRef, type ElementType, type ReactNode, type CSSProperties } from 'react';
import { registerGsap, reducedMotion, ScrollTrigger, SplitText, gsap, EASE } from '@/lib/motion';

type Kind = 'lines' | 'fade' | 'clip';

// Revelação ao entrar na tela (uma vez).
// lines: linhas sobem de trás da máscara · fade: sobe 16px e aparece · clip: imagem revelada de baixo para cima
export function Reveal({ as: Tag = 'div', kind = 'fade', delay = 0, className, style, children, start = 'top 88%', id }: { as?: ElementType; kind?: Kind; delay?: number; className?: string; style?: CSSProperties; children: ReactNode; start?: string; id?: string }) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    registerGsap();
    const reduce = reducedMotion();
    let split: SplitText | null = null;
    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set(el, { clipPath: 'none' });
        gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.2, delay, scrollTrigger: { trigger: el, start, once: true } });
        return;
      }
      if (kind === 'lines') {
        split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'line-inner', autoSplit: true,
          onSplit: (self) => {
            gsap.set(el, { opacity: 1 });
            return gsap.from(self.lines, { yPercent: 110, duration: 0.9, ease: EASE.reveal, stagger: 0.06, delay, scrollTrigger: { trigger: el, start, once: true } });
          },
        });
      } else if (kind === 'clip') {
        gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: EASE.reveal, delay, scrollTrigger: { trigger: el, start, once: true } });
      } else {
        gsap.fromTo(el, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9, ease: EASE.reveal, delay, scrollTrigger: { trigger: el, start, once: true } });
      }
    }, el);
    return () => {
      ctx.revert();
      split?.revert();
    };
  }, [kind, delay, start]);
  return (
    <Tag ref={ref} id={id} data-reveal={kind === 'clip' ? 'clip' : ''} className={className} style={style}>
      {children}
    </Tag>
  );
}

export const refreshScroll = () => ScrollTrigger.refresh();
