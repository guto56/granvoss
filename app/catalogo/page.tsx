import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Catalog } from '@/components/catalog/Catalog';

export const metadata: Metadata = {
  title: 'Catálogo',
  description: 'Perfumes árabes, de nicho e de grife. Busque por nome, nota ou família olfativa e filtre por coleção, gênero e preço.',
  alternates: { canonical: '/catalogo/' },
};

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-[100svh]" />}>
      <Catalog />
    </Suspense>
  );
}
