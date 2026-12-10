'use client';
// Sequência de quadros para o hero.
// Guarda os quadros comprimidos (Blob, ~40 KB) e só decodifica uma janela ao redor
// da posição atual (ImageBitmap, decodificado fora da thread principal). Memória limitada.

export type SeqSpec = { base: string; count: number; width: number; height: number };

export const SEQS = {
  mobile: { base: '/hero/m828/', count: 190, width: 828, height: 1472 },
  d1280: { base: '/hero/d1280/', count: 190, width: 1280, height: 720 },
  d1920: { base: '/hero/d1920/', count: 190, width: 1920, height: 1080 },
} satisfies Record<string, SeqSpec>;

export function pickSeq(w: number, h: number, dpr: number): SeqSpec {
  if (w / h < 1) return SEQS.mobile;
  return w * Math.min(dpr, 2) > 1700 ? SEQS.d1920 : SEQS.d1280;
}

const pad = (i: number) => String(i).padStart(3, '0');
// O preloader libera a tela com o quadro 0 + 1 a cada 24 (8 arquivos); o resto vem em segundo plano.
const KEY_STEP = 24;

type Frame = HTMLImageElement | ImageBitmap;

export class FrameSequence {
  spec: SeqSpec;
  blobs: (Blob | null)[];
  decoded = new Map<number, Frame>();
  pending = new Set<number>();
  aborted = false;
  maxDecoded: number;
  slow: boolean;
  keyframes: number[];
  onProgress?: (loaded: number, total: number) => void;
  onFrame?: () => void;
  private ctrl = new AbortController();
  private decoding = 0;
  private wanted = 0;
  private dir = 1;

  constructor(spec: SeqSpec, opts: { slow: boolean }) {
    this.spec = spec;
    this.blobs = new Array(spec.count).fill(null);
    this.slow = opts.slow;
    this.maxDecoded = spec === SEQS.d1920 ? 24 : 32;
    const k: number[] = [];
    for (let i = 0; i < spec.count; i += KEY_STEP) k.push(i);
    if (k[k.length - 1] !== spec.count - 1) k.push(spec.count - 1);
    this.keyframes = k;
  }

  url(i: number) {
    return `${this.spec.base}${pad(i)}.webp`;
  }

  private async fetchOne(i: number) {
    if (this.blobs[i] || this.aborted) return;
    try {
      const r = await fetch(this.url(i), { signal: this.ctrl.signal, cache: 'force-cache' });
      if (!r.ok) return;
      this.blobs[i] = await r.blob();
    } catch {
      /* abortado ou falha de rede: fica o quadro vizinho */
    }
  }

  private async pool(list: number[], conc: number, each?: () => void) {
    let idx = 0;
    const worker = async () => {
      while (idx < list.length && !this.aborted) {
        const i = list[idx++];
        await this.fetchOne(i);
        each?.();
      }
    };
    await Promise.all(Array.from({ length: conc }, worker));
  }

  /** Fase 1: quadro 0 + 1 a cada 8. Resolve quando todos chegaram. */
  async loadKeyframes() {
    let done = 0;
    const list = this.keyframes;
    await this.fetchOne(0);
    await this.decode(0);
    this.onProgress?.(++done, list.length);
    await this.pool(list.slice(1), 6, () => this.onProgress?.(++done, list.length));
  }

  /** Fase 2: o resto, a partir da posição atual. Em rede lenta, só 1 a cada 4. */
  async loadRest() {
    const all: number[] = [];
    for (let i = 0; i < this.spec.count; i++) {
      if (this.blobs[i]) continue;
      if (this.slow && i % 4) continue;
      all.push(i);
    }
    const cur = this.wanted;
    all.sort((a, b) => Math.abs(a - cur) - Math.abs(b - cur));
    await this.pool(all, 4);
  }

  private async decode(i: number) {
    if (this.decoded.has(i) || this.pending.has(i) || !this.blobs[i] || this.aborted) return;
    this.pending.add(i);
    this.decoding++;
    try {
      let f: Frame;
      if ('createImageBitmap' in window) {
        f = await createImageBitmap(this.blobs[i]!);
      } else {
        const img = new Image();
        img.src = URL.createObjectURL(this.blobs[i]!);
        await img.decode();
        f = img;
      }
      if (this.aborted) {
        if ('close' in f) f.close();
        return;
      }
      this.decoded.set(i, f);
      this.evict();
      this.onFrame?.();
    } catch {
      /* ignora */
    } finally {
      this.pending.delete(i);
      this.decoding--;
    }
  }

  private evict() {
    if (this.decoded.size <= this.maxDecoded) return;
    const keys = [...this.decoded.keys()].sort((a, b) => Math.abs(b - this.wanted) - Math.abs(a - this.wanted));
    while (this.decoded.size > this.maxDecoded && keys.length) {
      const k = keys.shift()!;
      if (k === this.wanted) continue;
      const f = this.decoded.get(k);
      if (f && 'close' in f) f.close();
      this.decoded.delete(k);
    }
  }

  /** Pede o quadro i e prepara os próximos na direção do scroll. */
  want(i: number) {
    if (i !== this.wanted) this.dir = i > this.wanted ? 1 : -1;
    const dir = this.dir;
    this.wanted = i;
    const order = [i, i + dir, i + 2 * dir, i - dir, i + 3 * dir, i + 4 * dir, i + 6 * dir, i + 8 * dir];
    for (const j of order) {
      if (j < 0 || j >= this.spec.count) continue;
      if (this.decoding >= 3) break;
      void this.decode(j);
    }
  }

  /** Quadro decodificado mais próximo de i. */
  nearest(i: number): Frame | null {
    const f = this.decoded.get(i);
    if (f) return f;
    for (let d = 1; d < this.spec.count; d++) {
      const a = this.decoded.get(i - d) ?? this.decoded.get(i + d);
      if (a) return a;
    }
    return null;
  }

  destroy() {
    this.aborted = true;
    this.ctrl.abort();
    this.decoded.forEach((f) => 'close' in f && f.close());
    this.decoded.clear();
  }
}
