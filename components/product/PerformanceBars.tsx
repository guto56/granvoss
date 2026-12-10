'use client';
import { useEffect, useRef } from 'react';

const LABEL = ['', 'Discreta', 'Leve', 'Moderada', 'Forte', 'Muito forte'];
const DUR = ['', 'até 2 h', '2 a 4 h', '4 a 6 h', '6 a 8 h', 'mais de 8 h'];

// Barras de fixação e projeção: preenchem (scaleX) ao entrar na tela.
export function PerformanceBars({ longevity, projection }: { longevity: number; projection: number }) {
  const root = useRef<HTMLDListElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.dataset.in = '';
      io.disconnect();
    }, { rootMargin: '0px 0px -15% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const rows = [
    { k: 'Fixação', v: longevity, d: DUR[longevity] },
    { k: 'Projeção', v: projection, d: LABEL[projection] },
  ];
  return (
    <dl ref={root} className="perf-bars grid gap-6">
      {rows.map((r, i) => (
        <div key={r.k} className="grid grid-cols-[auto_1fr] items-baseline gap-x-4">
          <dt className="t-small">{r.k}</dt>
          <dd className="contents">
            <span className="t-small text-right muted">
              {r.d} <span className="num">· {r.v}/5</span>
            </span>
            <span className="col-span-2 mt-3 block h-px bg-line" aria-hidden>
              <span className="perf-bar block h-px origin-left bg-accent" style={{ width: `${(r.v / 5) * 100}%`, transitionDelay: `${i * 80}ms` }} />
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
