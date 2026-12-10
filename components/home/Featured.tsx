import { products } from '@/content/products';
import { ProductCard } from '@/components/catalog/ProductCard';
import { SectionHead } from '@/components/ui/SectionHead';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

export function Featured() {
  const list = products.filter((p) => p.featured).slice(0, 6);
  return (
    <section aria-labelledby="feat-title" className="section">
      <div className="container-x">
        <SectionHead title={<span id="feat-title">Os mais pedidos</span>} intro="Os frascos que mais saem daqui. Escolhas seguras para quem está começando e para quem já coleciona." />
        <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:mt-20 lg:gap-x-6 lg:gap-y-16">
          {list.map((p, i) => (
            <Reveal as="li" key={p.slug} kind="fade" delay={(i % 3) * 0.06}>
              <ProductCard product={p} sizes="(min-width: 768px) 33vw, 50vw" />
            </Reveal>
          ))}
        </ul>
        <div className="mt-16 flex justify-center">
          <Button href="/catalogo/" variant="secondary" arrow>
            Ver o catálogo completo
          </Button>
        </div>
      </div>
    </section>
  );
}
