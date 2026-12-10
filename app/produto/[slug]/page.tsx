import type { Metadata } from 'next';
import Link from '@/components/ui/Link';
import { notFound } from 'next/navigation';
import { getProduct, genderLabel, lineLabel, products } from '@/content/products';
import { site } from '@/content/site.config';
import { productImg } from '@/lib/media';
import { Gallery } from '@/components/product/Gallery';
import { BuyBox } from '@/components/product/BuyBox';
import { Pyramid } from '@/components/product/Pyramid';
import { PerformanceBars } from '@/components/product/PerformanceBars';
import { ProductCard } from '@/components/catalog/ProductCard';
import { Reveal } from '@/components/ui/Reveal';
import { Icon } from '@/components/ui/Icon';

export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const title = `${p.name}, ${p.brand}`;
  return {
    title,
    description: `${p.short} ${p.concentration}, ${p.sizes.map((s) => `${s.ml} ml`).join(' ou ')}. Original e lacrado, com envio para todo o Brasil.`,
    alternates: { canonical: `/produto/${p.slug}/` },
    openGraph: { title, images: [{ url: productImg(p.slug, 1).src, width: 820, height: 1025 }] },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const related = products
    .filter((x) => x.slug !== p.slug)
    .map((x) => ({ x, score: (x.family === p.family ? 2 : 0) + (x.line === p.line ? 1 : 0) + (x.gender === p.gender ? 1 : 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((r) => r.x);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${p.brand} ${p.name}`,
    brand: { '@type': 'Brand', name: p.brand },
    image: `${site.url}${productImg(p.slug, 1).src}`,
    description: p.description,
    offers: p.sizes.map((s) => ({ '@type': 'Offer', priceCurrency: 'BRL', price: s.price, availability: 'https://schema.org/InStock', name: `${s.ml} ml`, url: `${site.url}/produto/${p.slug}/` })),
  };

  return (
    <article className="pt-[calc(var(--header-h)+24px)] lg:pt-[calc(var(--header-h)+40px)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container-x">
        <nav aria-label="Trilha" className="t-small mb-6 text-muted lg:mb-10">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/catalogo/" className="link hover:text-text">Catálogo</Link></li>
            <li aria-hidden>/</li>
            <li><Link href={`/catalogo/?c=${p.line}`} className="link hover:text-text">{lineLabel[p.line]}</Link></li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-text">{p.name}</li>
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Gallery slug={p.slug} name={p.name} />
            <p className="t-micro mt-3 muted">Foto ilustrativa. Peça fotos do frasco real pelo WhatsApp.</p>
          </div>
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+24px)]">
              <p className="t-small text-accent">{p.brand}</p>
              <h1 className="t-h1 mt-3">{p.name}</h1>
              <p className="t-small mt-4 muted">
                {p.concentration} · {genderLabel[p.gender]} · {p.family}
              </p>
              <p className="t-body-lg mt-6 max-w-[44ch]">{p.short}</p>
              <div className="mt-10">
                <BuyBox product={p} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <section aria-labelledby="notes-title" className="section">
        <div className="container-x">
          <Reveal as="h2" kind="lines" id="notes-title" className="t-h2 text-center">
            Pirâmide olfativa
          </Reveal>
          <div className="mx-auto mt-14 max-w-[960px] lg:mt-20">
            <Pyramid product={p} />
          </div>
        </div>
      </section>

      <section aria-labelledby="about-title" className="border-t border-line py-[var(--s-section)]">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal as="h2" kind="lines" id="about-title" className="t-h2">
              Sobre o perfume
            </Reveal>
            <Reveal kind="fade" delay={0.1}>
              <p className="t-body-lg mt-8 max-w-[52ch]">{p.description}</p>
              <p className="t-body mt-6 max-w-[52ch] muted">
                <span className="text-text">Quando usar:</span> {p.occasion}
              </p>
            </Reveal>
          </div>
          <Reveal kind="fade" delay={0.15} className="lg:col-span-5 lg:col-start-8">
            <h3 className="t-h4">Desempenho na pele</h3>
            <div className="mt-8">
              <PerformanceBars longevity={p.longevity} projection={p.projection} />
            </div>
            <p className="t-micro mt-6 muted">Varia com a pele, o clima e a quantidade aplicada.</p>
            <div className="mt-12 rounded-[var(--r-md)] bg-surface p-6 shadow-[inset_0_0_0_1px_var(--c-line)]">
              <p className="flex items-center gap-3 t-body">
                <Icon name="shield" size={22} className="text-accent" /> Garantia de procedência
              </p>
              <p className="t-small mt-3 muted">
                Frasco original, lacrado na caixa da fábrica. Se não for o que você pediu, a troca é por nossa conta.{' '}
                <Link href="/originalidade/" className="link text-accent">
                  Como garantimos
                </Link>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="rel-title" className="border-t border-line py-[var(--s-section)]">
        <div className="container-x">
          <div className="flex items-end justify-between gap-6">
            <Reveal as="h2" kind="lines" id="rel-title" className="t-h2">
              Você também pode gostar
            </Reveal>
            <Link href="/catalogo/" className="link t-small hidden shrink-0 items-center gap-2 text-accent md:inline-flex">
              Ver catálogo <Icon name="arrow" size={16} />
            </Link>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 lg:mt-16 lg:grid-cols-4 lg:gap-x-6">
            {related.map((r, i) => (
              <Reveal as="li" key={r.slug} kind="fade" delay={i * 0.05}>
                <ProductCard product={r} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
