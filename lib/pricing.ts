import { site } from '@/content/site.config';
import { getProduct } from '@/content/products';

export type CartLine = { slug: string; ml: number; qty: number };

export const pixPrice = (v: number) => Math.round(v * (1 - site.pixDiscount) * 100) / 100;
export const installment = (v: number) => Math.round((v / site.installments) * 100) / 100;

export function lineInfo(l: CartLine) {
  const p = getProduct(l.slug);
  const size = p?.sizes.find((s) => s.ml === l.ml);
  if (!p || !size) return null;
  return { product: p, size, total: size.price * l.qty };
}

export function totals(lines: CartLine[], coupon: string | null) {
  const subtotal = lines.reduce((acc, l) => acc + (lineInfo(l)?.total ?? 0), 0);
  const c = coupon ? site.coupons[coupon] : undefined;
  const discount = c ? Math.round(subtotal * c.percent * 100) / 100 : 0;
  const card = subtotal - discount;
  const pix = pixPrice(card);
  const count = lines.reduce((a, l) => a + l.qty, 0);
  const freeShipping = card >= site.freeShippingFrom;
  const toFree = Math.max(0, site.freeShippingFrom - card);
  return { subtotal, discount, card, pix, count, freeShipping, toFree };
}

export function normalizeCoupon(code: string) {
  const c = code.trim().toUpperCase();
  return site.coupons[c] ? c : null;
}
