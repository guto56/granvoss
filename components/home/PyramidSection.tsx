import Link from '@/components/ui/Link';
import { getProduct } from '@/content/products';
import { Pyramid } from '@/components/product/Pyramid';
import { SectionHead } from '@/components/ui/SectionHead';
import { Icon } from '@/components/ui/Icon';

export function PyramidSection() {
  const p = getProduct('khamrah')!;
  return (
    <section aria-labelledby="pyr-title" className="section">
      <div className="container-x">
        <SectionHead
          title={<span id="pyr-title">Como um perfume <span className="italic">acontece</span></span>}
          intro={`Todo perfume se abre em três tempos. Veja o ${p.name}, da ${p.brand}: as notas de saída aparecem primeiro, o coração aparece depois e o fundo é o que fica na pele.`}
          aside={
            <Link href={`/produto/${p.slug}/`} className="link t-small inline-flex items-center gap-2 text-accent">
              Conhecer o {p.name} <Icon name="arrow" size={16} />
            </Link>
          }
        />
        <div className="mx-auto mt-16 max-w-[1040px] lg:mt-24">
          <Pyramid product={p} mode="scrub" />
        </div>
      </div>
    </section>
  );
}
