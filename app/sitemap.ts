import type { MetadataRoute } from 'next';
import { products } from '@/content/products';
import { site } from '@/content/site.config';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', 'catalogo/', 'sobre/', 'originalidade/', 'faq/', 'envio/', 'trocas/', 'contato/', 'privacidade/', 'termos/'];
  return [
    ...pages.map((p) => ({ url: `${site.url}/${p}`, changeFrequency: 'weekly' as const, priority: p === '' ? 1 : 0.6 })),
    ...products.map((p) => ({ url: `${site.url}/produto/${p.slug}/`, changeFrequency: 'weekly' as const, priority: 0.8 })),
  ];
}
