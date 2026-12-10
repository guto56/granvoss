'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { reducedMotion } from '@/lib/motion';
import { useMedia } from '@/lib/use-media';
import type { BottleDrive } from '@/components/three/BottleScene';

const BottleScene = dynamic(() => import('@/components/three/BottleScene'), { ssr: false });

const PARTS = [
  { title: 'Vidro facetado', body: 'Paredes grossas e arestas lapidadas que seguram a luz e protegem o perfume do calor.', side: 'left' },
  { title: 'Concentração', body: 'EDT, EDP, Parfum ou Elixir. Quanto mais essência, mais horas na pele.', side: 'right' },
  { title: 'Atomizador', body: 'Uma névoa fina e uniforme a cada borrifada, sem desperdício.', side: 'left' },
  { title: 'Tampa', body: 'Pesada, lapidada e bem ajustada. É ela que conserva o perfume por anos.', side: 'right' },
] as const;

const clamp = (v: number) => Math.min(1, Math.max(0, v));

// Frasco 3D preso no centro (300vh). O scroll gira o frasco e aproxima a câmera;
// 4 textos entram e saem. Dá para girar arrastando.
export function Anatomy3D() {
  const root = useRef<HTMLElement>(null);
  const drive = useRef<BottleDrive>({ p: 0, drag: 0 });
  const texts = useRef<(HTMLDivElement | null)[]>([]);
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduce, setReduce] = useState(false);
  const lite = useMedia('(max-width: 1023px), (pointer: coarse)');

  useEffect(() => setReduce(reducedMotion()), []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io1 = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '800px 0px' });
    const io2 = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: '100px 0px' });
    io1.observe(el);
    io2.observe(el);
    return () => {
      io1.disconnect();
      io2.disconnect();
    };
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || reduce) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? clamp(-r.top / total) : 0;
      drive.current.p = p;
      PARTS.forEach((_, i) => {
        const t = texts.current[i];
        if (!t) return;
        const c = 0.14 + i * 0.24; // centro da faixa
        const v = clamp(1 - Math.abs(p - c) / 0.12);
        t.style.opacity = String(v);
        t.style.transform = `translate3d(0, ${(1 - v) * (p < c ? 24 : -24)}px, 0)`;
        t.style.visibility = v < 0.01 ? 'hidden' : 'visible';
      });
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, [reduce]);

  // Arraste: gira o frasco; ao soltar volta devagar (mola), exceto com movimento reduzido
  useEffect(() => {
    const el = root.current?.querySelector<HTMLElement>('[data-drag]');
    if (!el) return;
    let startX = 0;
    let base = 0;
    let dragging = false;
    let raf = 0;
    const down = (e: PointerEvent) => {
      dragging = true;
      startX = e.clientX;
      base = drive.current.drag;
      cancelAnimationFrame(raf);
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      drive.current.drag = base + ((e.clientX - startX) / el.clientWidth) * Math.PI * 2;
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      if (reduce) return;
      const back = () => {
        drive.current.drag *= 0.92;
        if (Math.abs(drive.current.drag) > 0.002) raf = requestAnimationFrame(back);
        else drive.current.drag = 0;
      };
      raf = requestAnimationFrame(back);
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
    };
  }, [reduce]);

  return (
    <section ref={root} aria-labelledby="anat-title" className="relative" style={{ height: reduce ? 'auto' : '300vh' }}>
      <div className={reduce ? 'relative py-[var(--s-section)]' : 'sticky top-0 flex h-[100svh] flex-col overflow-hidden'}>
        <div className="container-x pt-[calc(var(--header-h)+24px)]">
          <h2 id="anat-title" className="t-h2">
            Anatomia <span className="italic text-accent">de um frasco</span>
          </h2>
          <p className="t-small mt-3 muted">Arraste para girar.</p>
        </div>

        <div className={reduce ? 'relative mx-auto mt-8 h-[60svh] w-full max-w-[720px]' : 'absolute inset-0'}>
          <div className="pointer-events-none absolute top-1/2 left-1/2 size-[min(70vw,640px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(200_160_106/0.14),transparent)]" aria-hidden />
          <div data-drag className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing" role="img" aria-label="Frasco de perfume em 3D. Arraste para girar.">
            {near && <BottleScene drive={drive} active={inView} lite={lite} />}
          </div>
        </div>

        {reduce ? (
          <ul className="container-x mt-10 grid gap-8 md:grid-cols-2">
            {PARTS.map((t) => (
              <li key={t.title}>
                <h3 className="t-h3">{t.title}</h3>
                <p className="t-body mt-2 muted">{t.body}</p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="container-x pointer-events-none relative mt-auto mb-[max(40px,env(safe-area-inset-bottom))] h-40 lg:absolute lg:inset-x-0 lg:top-1/2 lg:mb-0 lg:h-0">
            {PARTS.map((t, i) => (
              <div
                key={t.title}
                ref={(el) => {
                  texts.current[i] = el;
                }}
                className={`absolute inset-x-[var(--gutter)] bottom-0 max-w-[340px] lg:bottom-auto lg:-translate-y-1/2 ${t.side === 'left' ? 'lg:left-[var(--gutter)]' : 'lg:right-[var(--gutter)] lg:left-auto lg:text-right'}`}
                style={{ opacity: 0, visibility: 'hidden' }}
              >
                <p className="num t-small text-accent">0{i + 1}</p>
                <h3 className="t-h3 mt-2">{t.title}</h3>
                <p className="t-body mt-3 muted">{t.body}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
