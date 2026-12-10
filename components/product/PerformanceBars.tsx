'use client';
import { useLayoutEffect, useRef } from 'react';
import { registerGsap, gsap, reducedMotion, EASE } from '@/lib/motion';

const LABEL = ['', 'Discreta', 'Leve', 'Moderada', 'Forte', 'Muito forte'];
const DUR = ['', 'até 2 h', '2 a 4 h', '4 a 6 h', '6 a 8 h', 'mais de 8 h'];

export function PerformanceBars({ longevity, projection }: { longevity: number; projection: number }) {
  const root = useRef<HTMLDListElement>(null);
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    registerGsap();
    const bars = el.querySelectorAll('[data-bar]');
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(bars, { scaleX: 0, duration: 0.9, ease: EASE.reveal, stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
    }, el);
    return () => ctx.revert();
  }, []);
  const rows = [
    { k: 'Fixação', v: longevity, d: DUR[longevity] },
    { k: 'Projeção', v: projection, d: LABEL[projection] },
  ];
  return (
    <dl ref={root} className="grid gap-6">
      {rows.map((r) => (
        <div key={r.k}>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="t-small">{r.k}</dt>
            <dd className="t-small muted">
              {r.d} <span className="num">· {r.v}/5</span>
            </dd>
          </div>
          <div className="mt-3 h-px bg-line" aria-hidden>
            <div data-bar className="h-px origin-left bg-accent" style={{ width: `${(r.v / 5) * 100}%` }} />
          </div>
        </div>
      ))}
    </dl>
  );
}
