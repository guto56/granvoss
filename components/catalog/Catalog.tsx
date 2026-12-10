'use client';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from 'react';
import { families, genderLabel, lineLabel, products, type Family, type Gender, type Line } from '@/content/products';
import { filterProducts, PRICE_BANDS, SORTS, matches, type Filters, type PriceBand, type Sort } from '@/lib/catalog';
import { EASE_ARR } from '@/lib/motion';
import { ProductCard } from './ProductCard';
import { Chip } from '@/components/ui/Chip';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { Drawer } from '@/components/ui/Drawer';
import { Reveal } from '@/components/ui/Reveal';

const LINES: Line[] = ['arabes', 'nicho'];
const GENDERS: Gender[] = ['masculino', 'feminino', 'unissex'];

function read(sp: URLSearchParams): Filters {
  const pick = <T extends string>(k: string, ok: readonly T[]) => {
    const v = sp.get(k) as T | null;
    return v && ok.includes(v) ? v : null;
  };
  return {
    q: sp.get('q') ?? '',
    c: pick('c', LINES),
    g: pick('g', GENDERS),
    f: pick('f', families),
    preco: pick('preco', PRICE_BANDS.map((b) => b.id)),
    ordem: pick('ordem', SORTS.map((s) => s.id)) ?? 'destaques',
  };
}

export function Catalog() {
  const sp = useSearchParams();
  const reduce = useReducedMotion();
  const [f, setF] = useState<Filters>(() => read(new URLSearchParams(sp.toString())));
  const [, start] = useTransition();
  const [sheet, setSheet] = useState(false);
  const search = useRef<HTMLInputElement>(null);

  // Links externos para /catalogo/?c=... trocam o filtro
  useEffect(() => {
    setF(read(new URLSearchParams(sp.toString())));
    if (sp.get('busca')) requestAnimationFrame(() => search.current?.focus());
  }, [sp]);

  const update = useCallback(
    (patch: Partial<Filters>) => {
      setF((cur) => {
        const next = { ...cur, ...patch };
        const u = new URLSearchParams();
        if (next.q) u.set('q', next.q);
        if (next.c) u.set('c', next.c);
        if (next.g) u.set('g', next.g);
        if (next.f) u.set('f', next.f);
        if (next.preco) u.set('preco', next.preco);
        if (next.ordem !== 'destaques') u.set('ordem', next.ordem);
        const qs = u.toString();
        start(() => window.history.replaceState(null, '', `/catalogo/${qs ? `?${qs}` : ''}`));
        return next;
      });
    },
    [],
  );

  const list = useMemo(() => filterProducts(f), [f]);
  const active = [f.c, f.g, f.f, f.preco].filter(Boolean).length;
  const clear = () => update({ c: null, g: null, f: null, preco: null, q: '' });
  const count = (patch: Partial<Filters>) => products.filter((p) => matches(p, { ...f, ...patch })).length;

  const groups = (
    <div className="grid gap-8 lg:gap-5">
      <FilterRow label="Coleção" radio>
        <Chip role="radio" active={!f.c} onClick={() => update({ c: null })}>Todas</Chip>
        {LINES.map((l) => (
          <Chip key={l} role="radio" active={f.c === l} count={count({ c: l })} onClick={() => update({ c: f.c === l ? null : l })}>
            {lineLabel[l]}
          </Chip>
        ))}
      </FilterRow>
      <FilterRow label="Para quem" radio>
        <Chip role="radio" active={!f.g} onClick={() => update({ g: null })}>Todos</Chip>
        {GENDERS.map((g) => (
          <Chip key={g} role="radio" active={f.g === g} count={count({ g })} onClick={() => update({ g: f.g === g ? null : g })}>
            {genderLabel[g]}
          </Chip>
        ))}
      </FilterRow>
      <FilterRow label="Família">
        {families.map((x: Family) => {
          const n = count({ f: x });
          return (
            <Chip key={x} active={f.f === x} count={n} disabled={!n && f.f !== x} onClick={() => update({ f: f.f === x ? null : x })}>
              {x}
            </Chip>
          );
        })}
      </FilterRow>
      <FilterRow label="Preço">
        {PRICE_BANDS.map((b) => {
          const n = count({ preco: b.id });
          return (
            <Chip key={b.id} active={f.preco === b.id} count={n} disabled={!n && f.preco !== b.id} onClick={() => update({ preco: f.preco === b.id ? null : (b.id as PriceBand) })}>
              {b.label}
            </Chip>
          );
        })}
      </FilterRow>
    </div>
  );

  return (
    <div className="pt-[calc(var(--header-h)+clamp(48px,8vw,120px))] pb-[var(--s-section)]">
      <div className="container-x">
        <Reveal as="h1" kind="lines" className="t-h1">
          Catálogo
        </Reveal>
        <Reveal kind="fade" delay={0.1} className="mt-6 max-w-[52ch]">
          <p className="t-body-lg muted">Perfumes árabes, de nicho e de grife. Todos originais, lacrados e com envio para todo o Brasil.</p>
        </Reveal>

        {/* Busca + ordenar */}
        <div className="mt-12 flex flex-col gap-3 border-b border-line pb-6 md:flex-row md:items-center lg:mt-16">
          <label className="group relative flex h-14 flex-1 items-center gap-3 rounded-[var(--r-sm)] bg-surface px-4 shadow-[inset_0_0_0_1px_var(--c-line)] transition-shadow duration-[var(--d-fast)] focus-within:shadow-[inset_0_0_0_1px_var(--c-accent)] hover:shadow-[inset_0_0_0_1px_var(--c-line-strong)]">
            <Icon name="search" size={20} className="text-muted" />
            <span className="sr-only">Buscar perfumes</span>
            <input
              ref={search}
              type="search"
              value={f.q}
              onChange={(e) => update({ q: e.target.value })}
              placeholder="Busque por nome, marca ou nota (ex.: baunilha)"
              className="h-full min-w-0 flex-1 bg-transparent t-body focus-visible:outline-none"
              enterKeyHint="search"
              autoComplete="off"
            />
            {f.q && (
              <button type="button" onClick={() => update({ q: '' })} className="grid size-9 place-items-center rounded-full text-muted transition-colors duration-[var(--d-fast)] hover:text-text" aria-label="Limpar busca">
                <Icon name="close" size={16} />
              </button>
            )}
          </label>
          <div className="flex gap-3">
            <button type="button" onClick={() => setSheet(true)} className="flex h-14 flex-1 items-center justify-center gap-2 rounded-[var(--r-sm)] t-small shadow-[inset_0_0_0_1px_var(--c-line)] transition-[box-shadow,transform] duration-[var(--d-fast)] active:scale-[.98] hover:shadow-[inset_0_0_0_1px_var(--c-line-strong)] lg:hidden">
              <Icon name="filters" size={18} /> Filtros{active ? ` (${active})` : ''}
            </button>
            <label className="relative flex h-14 flex-1 items-center rounded-[var(--r-sm)] shadow-[inset_0_0_0_1px_var(--c-line)] transition-shadow duration-[var(--d-fast)] focus-within:shadow-[inset_0_0_0_1px_var(--c-accent)] hover:shadow-[inset_0_0_0_1px_var(--c-line-strong)] md:w-56 md:flex-none">
              <span className="sr-only">Ordenar por</span>
              <select value={f.ordem} onChange={(e) => update({ ordem: e.target.value as Sort })} className="h-full w-full cursor-pointer appearance-none bg-transparent pr-10 pl-4 t-small focus-visible:outline-none">
                {SORTS.map((s) => (
                  <option key={s.id} value={s.id} className="bg-surface">
                    {s.label}
                  </option>
                ))}
              </select>
              <Icon name="caret" size={16} className="pointer-events-none absolute right-4 text-muted" />
            </label>
          </div>
        </div>

        <div className="hidden pt-6 lg:block">{groups}</div>

        <div className="mt-10 flex items-center justify-between gap-4 lg:mt-12">
          <p className="t-small muted" aria-live="polite">
            <span className="num text-text">{list.length}</span> {list.length === 1 ? 'perfume' : 'perfumes'}
          </p>
          {(active > 0 || f.q) && (
            <button type="button" onClick={clear} className="link t-small text-accent">
              Limpar filtros
            </button>
          )}
        </div>

        {list.length === 0 ? (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_ARR.out } }} className="mt-10 grid place-items-center gap-6 rounded-[var(--r-md)] px-6 py-24 text-center shadow-[inset_0_0_0_1px_var(--c-line)]">
            <Icon name="search" size={32} className="text-accent" />
            <div>
              <p className="t-h3">Nenhum perfume com esses filtros</p>
              <p className="t-body mt-3 muted">Tente outra nota ou tire algum filtro. Se procura algo específico, pergunte no WhatsApp.</p>
            </div>
            <Button variant="secondary" onClick={clear}>
              Limpar filtros
            </Button>
          </motion.div>
        ) : (
          <motion.ul layout={!reduce} className="mt-8 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-16">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((p, i) => (
                <motion.li
                  key={p.slug}
                  layout={!reduce}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1, transition: { duration: 0.4, ease: EASE_ARR.out } }}
                  exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.2, ease: EASE_ARR.out } }}
                  transition={{ layout: { duration: 0.5, ease: EASE_ARR.drawer } }}
                >
                  <ProductCard product={p} priority={i < 4} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
      </div>

      <Drawer
        open={sheet}
        onClose={() => setSheet(false)}
        title="Filtros"
        footer={
          <div className="flex gap-3">
            <Button variant="secondary" onClick={clear} disabled={!active}>
              Limpar
            </Button>
            <Button full onClick={() => setSheet(false)}>
              Ver {list.length} {list.length === 1 ? 'perfume' : 'perfumes'}
            </Button>
          </div>
        }
      >
        {groups}
      </Drawer>
    </div>
  );
}

function FilterRow({ label, children, radio }: { label: string; children: React.ReactNode; radio?: boolean }) {
  return (
    <div role={radio ? 'radiogroup' : 'group'} aria-label={label} className="grid gap-3 lg:grid-cols-[120px_1fr] lg:items-center">
      <p className="t-small muted">{label}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
