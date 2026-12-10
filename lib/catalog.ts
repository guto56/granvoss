import { products, minPrice, type Family, type Gender, type Line, type Product } from '@/content/products';

export type Sort = 'destaques' | 'menor' | 'maior' | 'az';
export type PriceBand = 'ate400' | '400a1000' | 'acima1000';
export type Filters = { q: string; c: Line | null; g: Gender | null; f: Family | null; preco: PriceBand | null; ordem: Sort };

export const PRICE_BANDS: { id: PriceBand; label: string; test: (v: number) => boolean }[] = [
  { id: 'ate400', label: 'Até R$ 400', test: (v) => v <= 400 },
  { id: '400a1000', label: 'R$ 400 a 1.000', test: (v) => v > 400 && v <= 1000 },
  { id: 'acima1000', label: 'Acima de R$ 1.000', test: (v) => v > 1000 },
];

export const SORTS: { id: Sort; label: string }[] = [
  { id: 'destaques', label: 'Destaques' },
  { id: 'menor', label: 'Menor preço' },
  { id: 'maior', label: 'Maior preço' },
  { id: 'az', label: 'Nome, A a Z' },
];

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export function matches(p: Product, f: Omit<Filters, 'ordem'>) {
  if (f.c && p.line !== f.c) return false;
  if (f.g && p.gender !== f.g) return false;
  if (f.f && p.family !== f.f) return false;
  if (f.preco && !PRICE_BANDS.find((b) => b.id === f.preco)!.test(minPrice(p))) return false;
  if (f.q) {
    const hay = norm([p.name, p.brand, p.family, p.short, ...p.notes.top, ...p.notes.heart, ...p.notes.base].join(' '));
    return norm(f.q).split(/\s+/).filter(Boolean).every((w) => hay.includes(w));
  }
  return true;
}

export function filterProducts(f: Filters) {
  const list = products.filter((p) => matches(p, f));
  const order = products.map((p) => p.slug);
  switch (f.ordem) {
    case 'menor':
      return list.sort((a, b) => minPrice(a) - minPrice(b));
    case 'maior':
      return list.sort((a, b) => minPrice(b) - minPrice(a));
    case 'az':
      return list.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    default:
      return list.sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || order.indexOf(a.slug) - order.indexOf(b.slug));
  }
}
