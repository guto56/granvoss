'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { preload } from 'react-dom';
import { FrameSequence, pickSeq, type SeqSpec } from '@/lib/frame-sequence';
import { reducedMotion, gsap, EASE } from '@/lib/motion';
import { useUI } from '@/lib/ui-store';
import { site } from '@/content/site.config';
import { Button } from '@/components/ui/Button';
import { Magnetic } from '@/components/ui/Magnetic';
import { Preloader } from './Preloader';

// Jornada: começa no macro do vidro com o líquido âmbar (frame A) e termina no frasco inteiro,
// centralizado no preto (frame B). O progresso p (0→1) do scroll controla o quadro do vídeo,
// as 3 headlines, a gota dourada, o contador de ml, a barra e o logo na plaquinha.

const HEADLINES = [
  { from: 0, to: 0.3, title: ['Do Oriente', 'ao seu pulso.'], sub: 'Perfumes árabes, de nicho e de grife.' },
  { from: 0.35, to: 0.65, title: ['Originais, lacrados,', 'com procedência.'], sub: 'Cada frasco chega na caixa da fábrica, com código de lote.' },
  { from: 0.7, to: 1.01, title: ['Enviamos para', 'todo o Brasil.'], sub: `Pix com ${Math.round(site.pixDiscount * 100)}% off ou até ${site.installments}x sem juros.` },
];
const FADE = 0.06;

// Plaquinha dourada do frasco nos últimos quadros (em fração do quadro), medida nos arquivos.
const PLAQUE = {
  mobile: { a: { f: 170, x0: 0.468, y0: 0.47, x1: 0.683, y1: 0.555 }, b: { f: 189, x0: 0.466, y0: 0.471, x1: 0.67, y1: 0.549 } },
  desktop: { a: { f: 170, x0: 0.489, y0: 0.46, x1: 0.575, y1: 0.56 }, b: { f: 189, x0: 0.486, y0: 0.456, x1: 0.573, y1: 0.56 } },
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function HeroCinema() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const poster = useRef<HTMLPictureElement>(null);
  const heads = useRef<(HTMLDivElement | null)[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLDivElement>(null);
  const cta = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const setReady = useUI((s) => s.setReady);
  const ready = useUI((s) => s.ready);

  // Poster (frame A) com prioridade alta, por orientação
  preload('/hero/poster-m828.webp', { as: 'image', fetchPriority: 'high', media: '(orientation: portrait)' });
  preload('/hero/poster-d1920.webp', { as: 'image', fetchPriority: 'high', media: '(orientation: landscape)' });

  const onExited = useCallback(() => setReady(), [setReady]);

  useEffect(() => {
    const sec = section.current;
    const cv = canvas.current;
    if (!sec || !cv) return;
    const ctx = cv.getContext('2d', { alpha: false });
    if (!ctx) return;

    const reduce = reducedMotion();
    const conn = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const slow = !!conn && (conn.saveData || /(^|-)(2g|3g)$/.test(conn.effectiveType ?? ''));

    let spec: SeqSpec = pickSeq(window.innerWidth, window.innerHeight, window.devicePixelRatio);
    let seq = new FrameSequence(spec, { slow });
    let raf = 0;
    let target = 0; // p alvo (scroll)
    let p = 0; // p suavizado
    let lastDrawn = -1;
    let lastFrameObj: unknown = null;
    let cw = 0;
    let ch = 0;
    let dpr = 1;
    let fallback = 0;
    let restTimer = 0;
    let cleanupRest = () => {};
    let disposed = false;
    let needsDraw = true;

    const drops = Array.from(stage.current?.querySelectorAll<SVGPathElement>('[data-drop]') ?? []);
    const mls = Array.from(stage.current?.querySelectorAll<HTMLElement>('[data-ml]') ?? []);

    // ---- helpers (declarados antes do bind) ----
    const measure = () => {
      const r = sec.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      target = total > 0 ? clamp(-r.top / total) : 0;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = cv.clientWidth;
      ch = cv.clientHeight;
      cv.width = Math.round(cw * dpr);
      cv.height = Math.round(ch * dpr);
      lastDrawn = -1;
      needsDraw = true;
    };

    const cover = () => {
      const s = Math.max(cw / spec.width, ch / spec.height);
      return { s, dx: (cw - spec.width * s) / 2, dy: (ch - spec.height * s) / 2 };
    };

    const draw = (fi: number) => {
      seq.want(fi);
      const f = seq.nearest(fi);
      if (!f) return;
      if (f === lastFrameObj && lastDrawn === fi && !needsDraw) return;
      const { s, dx, dy } = cover();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(f as CanvasImageSource, dx, dy, spec.width * s, spec.height * s);
      lastFrameObj = f;
      lastDrawn = fi;
      needsDraw = false;
    };

    const apply = (pp: number) => {
      const fi = Math.round(pp * (spec.count - 1));
      draw(fi);

      // Headlines por faixa de p
      HEADLINES.forEach((h, i) => {
        const el = heads.current[i];
        if (!el) return;
        const vin = i === 0 ? 1 : clamp((pp - h.from) / FADE);
        const vout = i === HEADLINES.length - 1 ? 1 : clamp((h.to - pp) / FADE);
        const v = Math.min(vin, vout);
        const leaving = vout < 1;
        el.style.opacity = String(v);
        el.style.visibility = v <= 0.001 ? 'hidden' : 'visible';
        const lines = el.querySelectorAll<HTMLElement>('[data-line]');
        lines.forEach((ln, j) => {
          const lv = clamp(v * 1.25 - j * 0.12);
          const y = (1 - lv) * (leaving ? -100 : 100);
          ln.style.transform = `translate3d(0, ${y}%, 0)`;
        });
      });

      // Detalhe temático: a gota se desenha e o frasco "enche" de 0 a 100 ml
      const mlTxt = String(Math.round(pp * 100)).padStart(3, '0');
      drops.forEach((d) => (d.style.strokeDashoffset = String(1 - pp)));
      mls.forEach((m) => m.textContent !== mlTxt && (m.textContent = mlTxt));
      if (bar.current) bar.current.style.transform = `scaleX(${pp})`;
      if (hint.current) hint.current.style.opacity = String(clamp(1 - pp / 0.04));

      // CTA no fim
      if (cta.current) {
        const v = clamp((pp - 0.8) / 0.08);
        cta.current.style.opacity = String(v);
        cta.current.style.transform = `translate3d(0, ${(1 - v) * 16}px, 0)`;
        cta.current.style.pointerEvents = v > 0.5 ? 'auto' : 'none';
        cta.current.style.visibility = v <= 0.001 ? 'hidden' : 'visible';
      }

      // Logo aplicado na plaquinha (só nos quadros finais, quando o frasco está assentado)
      if (logo.current) {
        const pl = spec.width < spec.height ? PLAQUE.mobile : PLAQUE.desktop;
        const t = clamp((fi - pl.a.f) / (pl.b.f - pl.a.f));
        const vis = clamp((fi - pl.a.f) / 8);
        const x0 = lerp(pl.a.x0, pl.b.x0, t);
        const y0 = lerp(pl.a.y0, pl.b.y0, t);
        const x1 = lerp(pl.a.x1, pl.b.x1, t);
        const y1 = lerp(pl.a.y1, pl.b.y1, t);
        const { s, dx, dy } = cover();
        const px = dx + x0 * spec.width * s;
        const py = dy + y0 * spec.height * s;
        const w = (x1 - x0) * spec.width * s;
        const hgt = (y1 - y0) * spec.height * s;
        logo.current.style.opacity = String(vis * 0.92);
        logo.current.style.visibility = vis <= 0.001 ? 'hidden' : 'visible';
        logo.current.style.transform = `translate3d(${px}px, ${py}px, 0) scale(${w / 200}, ${hgt / 200})`;
      }
    };

    const tick = () => {
      raf = 0;
      if (disposed) return;
      const k = reduce ? 1 : 0.14;
      const prev = p;
      p = lerp(p, target, k);
      if (Math.abs(target - p) < 0.0004) p = target;
      apply(p);
      if (p !== target || needsDraw || prev !== p) raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      measure();
      if (document.hidden) {
        p = target;
        apply(p);
        return;
      }
      kick();
    };
    const onResize = () => {
      const next = pickSeq(window.innerWidth, window.innerHeight, window.devicePixelRatio);
      resize();
      if (next.base !== spec.base) {
        // Mudou a orientação: troca a sequência
        seq.destroy();
        spec = next;
        seq = new FrameSequence(spec, { slow });
        seq.onFrame = () => {
          needsDraw = true;
          kick();
        };
        void seq.loadKeyframes().then(() => seq.loadRest());
      }
      measure();
      kick();
    };

    // ---- bind ----
    resize();
    measure();
    p = target;
    seq.onFrame = () => {
      needsDraw = true;
      kick();
    };
    seq.onProgress = (l, t) => setProgress(l / t);

    let released = false;
    const release = () => {
      if (released) return;
      released = true;
      clearTimeout(fallback);
      setLoaded(true);
      // Fase 2 em segundo plano: começa no primeiro scroll/toque ou 2,5 s depois, sem disputar a primeira tela
      let started = false;
      const evs = ['scroll', 'wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
      const begin = () => {
        if (started || disposed) return;
        started = true;
        evs.forEach((e) => window.removeEventListener(e, begin));
        void seq.loadRest();
      };
      evs.forEach((e) => window.addEventListener(e, begin, { passive: true, once: true }));
      restTimer = window.setTimeout(begin, 2500);
      cleanupRest = () => evs.forEach((e) => window.removeEventListener(e, begin));
    };
    // Fallback de 6 s: libera a tela mesmo se a rede estiver lenta
    fallback = window.setTimeout(release, 6000);
    void seq.loadKeyframes().then(release);

    apply(p);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    const onVis = () => {
      if (!document.hidden) onScroll();
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      clearTimeout(fallback);
      clearTimeout(restTimer);
      cleanupRest();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
      seq.destroy();
    };
  }, []);

  // Entrada do primeiro título e da dica de rolagem depois do preloader
  useEffect(() => {
    if (!ready) return;
    const el = heads.current[0];
    if (!el || reducedMotion()) return;
    const tl = gsap.timeline();
    tl.from(el.querySelectorAll('[data-line] > span'), { yPercent: 110, duration: 0.9, ease: EASE.reveal, stagger: 0.06 })
      .from(el.querySelectorAll('[data-sub]'), { opacity: 0, y: 12, duration: 0.9, ease: EASE.reveal }, '-=0.6')
      .from('[data-hero-aside]', { opacity: 0, duration: 0.9, ease: EASE.out }, '-=0.7');
    return () => {
      tl.revert();
    };
  }, [ready]);

  return (
    <>
      <Preloader progress={progress} done={loaded} onExited={onExited} />
      <section ref={section} aria-label="Apresentação" className="relative bg-black" style={{ height: '480vh' }}>
        <div ref={stage} className="sticky top-0 h-[100svh] w-full overflow-hidden">
          <picture ref={poster} className="absolute inset-0" aria-hidden>
            <source media="(orientation: portrait)" srcSet="/hero/poster-m828.webp" />
            <img src="/hero/poster-d1920.webp" alt="" className="h-full w-full object-cover" fetchPriority="high" decoding="async" />
          </picture>
          <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden />

          {/* Logo da marca aplicado na plaquinha dourada do frasco */}
          <div ref={logo} aria-hidden className="pointer-events-none absolute top-0 left-0 grid size-[200px] origin-top-left place-content-center text-center mix-blend-multiply" style={{ opacity: 0, visibility: 'hidden' }}>
            <span className="font-display text-[44px] leading-none font-normal tracking-[0.02em] text-[#3b2a14]">Granvoss</span>
            <span className="mt-3 font-text text-[17px] leading-none font-semibold tracking-[0.5em] text-[#3b2a14] [padding-left:0.5em]">CONECT</span>
          </div>

          {/* Escurece a base para o texto e o brilho do chão */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-[linear-gradient(to_top,rgb(0_0_0/0.92),rgb(0_0_0/0.55)_40%,transparent)]" aria-hidden />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[linear-gradient(to_bottom,rgb(0_0_0/0.6),transparent)]" aria-hidden />

          <div className="container-x pointer-events-none absolute inset-x-0 bottom-0 pb-[max(88px,calc(env(safe-area-inset-bottom)+72px))] lg:pb-28">
            <div className="relative grid">
              {HEADLINES.map((h, i) => (
                <div
                  key={i}
                  ref={(el) => {
                    heads.current[i] = el;
                  }}
                  className="col-start-1 row-start-1 self-end"
                  style={i === 0 ? undefined : { opacity: 0, visibility: 'hidden' }}
                >
                  {i === 0 ? (
                    <h1 className="t-display max-w-[11ch]">
                      {h.title.map((l, j) => (
                        <span key={j} className="line-mask">
                          <span data-line className="block will-change-transform">
                            <span className={`block ${j === 1 ? 'italic' : ''}`}>{l}</span>
                          </span>
                        </span>
                      ))}
                    </h1>
                  ) : (
                    <p className="t-display max-w-[12ch]" role="heading" aria-level={2}>
                      {h.title.map((l, j) => (
                        <span key={j} className="line-mask">
                          <span data-line className="block will-change-transform">
                            <span className={`block ${j === 1 ? 'italic' : ''}`}>{l}</span>
                          </span>
                        </span>
                      ))}
                    </p>
                  )}
                  <p data-sub className="t-body-lg mt-5 max-w-[34ch] text-text/80 lg:mt-7">
                    {h.sub}
                  </p>
                </div>
              ))}

              {/* Detalhe temático: gota + contador de ml (desktop à direita) */}
              <div data-hero-aside className="absolute right-0 bottom-0 hidden items-end gap-5 md:flex" aria-hidden>
                <svg width="44" height="64" viewBox="0 0 44 64" fill="none" className="mb-1">
                  <path data-drop d="M22 2 C22 2 4 26 4 40 a18 18 0 0 0 36 0 C40 26 22 2 22 2 Z" pathLength={1} stroke="var(--c-accent)" strokeWidth="1" strokeDasharray="1" strokeDashoffset="1" vectorEffect="non-scaling-stroke" />
                </svg>
                <p className="num font-display text-[64px] leading-[0.8] font-light">
                  <span data-ml>000</span>
                  <span className="ml-2 font-text text-[14px] tracking-[0.04em] text-muted">ml</span>
                </p>
              </div>
            </div>

            <div ref={cta} className="mt-8 flex flex-wrap items-center gap-3 lg:mt-10" style={{ opacity: 0, visibility: 'hidden' }}>
              <Magnetic>
                <Button href="/catalogo/" size="lg" arrow>
                  Ver o catálogo
                </Button>
              </Magnetic>
            </div>
          </div>

          {/* Detalhe temático no celular: topo direito */}
          <div data-hero-aside className="pointer-events-none absolute top-[calc(var(--header-h)+12px)] right-[var(--gutter)] flex items-center gap-2.5 md:hidden" aria-hidden>
            <svg width="16" height="24" viewBox="0 0 44 64" fill="none">
              <path data-drop d="M22 2 C22 2 4 26 4 40 a18 18 0 0 0 36 0 C40 26 22 2 22 2 Z" pathLength={1} stroke="var(--c-accent)" strokeWidth="1.5" strokeDasharray="1" strokeDashoffset="1" vectorEffect="non-scaling-stroke" />
            </svg>
            <p className="num t-small"><span data-ml>000</span> <span className="text-muted">ml</span></p>
          </div>

          {/* Dica de rolagem */}
          <div ref={hint} className="pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 lg:bottom-10" aria-hidden>
            <span className="t-micro text-muted">Role para descobrir</span>
            <span className="relative block h-10 w-px overflow-hidden bg-line">
              <span className="absolute inset-x-0 top-0 h-full origin-top animate-[scroll-hint_2.2s_var(--ease-in-out)_infinite] bg-accent" />
            </span>
          </div>

          {/* Barra de progresso */}
          <div className="absolute inset-x-0 bottom-0 h-px bg-line/60" aria-hidden>
            <div ref={bar} className="h-full origin-left bg-accent" style={{ transform: 'scaleX(0)' }} />
          </div>
        </div>
      </section>
    </>
  );
}
