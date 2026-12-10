import { site } from '@/content/site.config';
import { formatBRL } from './format';
import { lineInfo, totals, type CartLine } from './pricing';

export const waLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export type OrderForm = {
  name: string;
  city: string;
  uf: string;
  cep?: string;
  payment: 'pix' | 'cartao';
  notes?: string;
};

export function orderMessage(lines: CartLine[], coupon: string | null, f: OrderForm) {
  const t = totals(lines, coupon);
  const items = lines
    .map((l) => {
      const i = lineInfo(l);
      if (!i) return null;
      return `• ${l.qty}x ${i.product.brand} ${i.product.name}, ${l.ml} ml (${formatBRL(i.total)})`;
    })
    .filter(Boolean)
    .join('\n');
  const parts = [
    `Olá, Granvoss Conect! Quero fazer este pedido:`,
    '',
    items,
    '',
    `Subtotal: ${formatBRL(t.subtotal)}`,
    coupon ? `Cupom ${coupon}: −${formatBRL(t.discount)}` : null,
    `Total no Pix: ${formatBRL(t.pix)}`,
    `Total no cartão: ${formatBRL(t.card)} (até ${site.installments}x sem juros)`,
    t.freeShipping ? 'Frete grátis' : 'Frete: a combinar',
    '',
    `Nome: ${f.name}`,
    `Cidade: ${f.city}/${f.uf}`,
    f.cep ? `CEP: ${f.cep}` : null,
    `Pagamento: ${f.payment === 'pix' ? 'Pix' : 'Cartão de crédito'}`,
    f.notes ? `Observações: ${f.notes}` : null,
  ];
  return parts.filter((x) => x !== null).join('\n');
}

export function productMessage(name: string, brand: string, ml: number) {
  return `Olá, Granvoss Conect! Tenho interesse no ${brand} ${name}, ${ml} ml. Ainda tem em estoque?`;
}
