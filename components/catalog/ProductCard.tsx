import Link from '@/components/ui/Link';
import type { Product } from '@/content/products';
import { genderLabel, minPrice } from '@/content/products';
import { productImg } from '@/lib/media';
import { Img } from '@/components/ui/Img';
import { Icon } from '@/components/ui/Icon';
import { Price } from '@/components/ui/Price';
import s from './ProductCard.module.css';

export function ProductCard({ product: p, priority, sizes = '(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw', heading: H = 'h3' }: { product: Product; priority?: boolean; sizes?: string; heading?: 'h2' | 'h3' }) {
  const a = productImg(p.slug, 1);
  const b = productImg(p.slug, 2);
  return (
    <Link href={`/produto/${p.slug}/`} className={s.card} aria-label={`${p.brand} ${p.name}, a partir de ${minPrice(p)} reais`}>
      <div className={s.media}>
        {p.isNew && <span className={s.badge}>Novidade</span>}
        <Img {...a} alt={`${p.name}, frasco ilustrativo`} sizes={sizes} priority={priority} imgClassName={s.img} />
        <span className={s.alt} aria-hidden>
          <Img {...b} alt="" sizes={sizes} imgClassName={s.img} />
        </span>
      </div>
      <div className={s.meta}>
        <div className="min-w-0">
          <p className="t-micro muted">
            {p.brand} · {genderLabel[p.gender]}
          </p>
          <H className={`${s.name} mt-1.5`}>{p.name}</H>
          <Price value={minPrice(p)} from={p.sizes.length > 1} size="sm" className="mt-2.5" />
        </div>
        <Icon name="arrowOut" size={20} className={s.go} />
      </div>
    </Link>
  );
}
