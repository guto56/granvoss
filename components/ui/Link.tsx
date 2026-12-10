'use client';
import NextLink from 'next/link';
import type { ComponentProps } from 'react';

// Link sem prefetch automático na viewport: evita baixar o JS das outras páginas
// durante o carregamento (o site é estático e a navegação já é rápida).
export default function Link({ prefetch = false, ...props }: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={prefetch} {...props} />;
}
