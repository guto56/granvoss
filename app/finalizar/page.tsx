import type { Metadata } from 'next';
import { Checkout } from '@/components/cart/Checkout';

export const metadata: Metadata = {
  title: 'Finalizar pedido',
  description: 'Revise sua sacola e envie o pedido pelo WhatsApp.',
  robots: { index: false },
};

export default function Page() {
  return <Checkout />;
}
