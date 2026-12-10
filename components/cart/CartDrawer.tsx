'use client';
import Link from '@/components/ui/Link';
import { AnimatePresence, motion } from 'motion/react';
import { useCart } from '@/lib/cart-store';
import { lineInfo, totals } from '@/lib/pricing';
import { formatBRL } from '@/lib/format';
import { productImg } from '@/lib/media';
import { EASE_ARR } from '@/lib/ease';
import { site } from '@/content/site.config';
import { Drawer } from '@/components/ui/Drawer';
import { Button } from '@/components/ui/Button';
import { Qty } from '@/components/ui/Qty';
import { Icon } from '@/components/ui/Icon';
import { CouponField } from './CouponField';
import { FreeShippingBar } from './FreeShippingBar';

export function CartDrawer() {
  const { lines, coupon, open, setOpen, setQty, remove } = useCart();
  const t = totals(lines, coupon);
  const close = () => setOpen(false);
  const empty = lines.length === 0;

  return (
    <Drawer
      open={open}
      onClose={close}
      title={empty ? 'Sacola' : `Sacola (${t.count})`}
      footer={
        empty ? undefined : (
          <div className="grid gap-4">
            <dl className="grid gap-2 t-small">
              <div className="flex justify-between"><dt className="muted">Subtotal</dt><dd className="num">{formatBRL(t.subtotal)}</dd></div>
              {t.discount > 0 && <div className="flex justify-between"><dt className="muted">Cupom {coupon}</dt><dd className="num text-success">−{formatBRL(t.discount)}</dd></div>}
              <div className="flex justify-between"><dt className="muted">Frete</dt><dd>{t.freeShipping ? <span className="text-success">Grátis</span> : 'Calculado no WhatsApp'}</dd></div>
              <div className="mt-2 flex items-baseline justify-between border-t border-line pt-3">
                <dt>Total no Pix</dt>
                <dd className="num font-display text-[28px] leading-none text-accent">{formatBRL(t.pix)}</dd>
              </div>
              <p className="text-right muted num">ou {formatBRL(t.card)} em até {site.installments}x sem juros</p>
            </dl>
            <Button href="/finalizar/" full size="lg" arrow onClick={close}>
              Finalizar pedido
            </Button>
          </div>
        )
      }
    >
      {empty ? (
        <div className="grid h-full min-h-[280px] place-content-center justify-items-center gap-5 text-center">
          <span className="grid size-16 place-items-center rounded-full text-accent shadow-[inset_0_0_0_1px_var(--c-line)]">
            <Icon name="bag" size={28} />
          </span>
          <div>
            <p className="t-h3">Sua sacola está vazia</p>
            <p className="t-small mt-2 muted">Os perfumes que você escolher aparecem aqui.</p>
          </div>
          <Button href="/catalogo/" variant="secondary" arrow onClick={close}>
            Ver o catálogo
          </Button>
        </div>
      ) : (
        <div className="grid gap-6">
          <FreeShippingBar total={t.card} />
          <ul className="grid">
            <AnimatePresence initial={false}>
              {lines.map((l) => {
                const i = lineInfo(l);
                if (!i) return null;
                const img = productImg(l.slug, 1);
                return (
                  <motion.li
                    key={`${l.slug}-${l.ml}`}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE_ARR.out } }}
                    exit={{ opacity: 0, x: 24, transition: { duration: 0.2, ease: EASE_ARR.out } }}
                    className="flex gap-4 border-b border-line py-5 first:pt-0"
                  >
                    <Link href={`/produto/${l.slug}/`} onClick={close} className="w-20 shrink-0 overflow-hidden rounded-[var(--r-sm)] bg-black">
                      <img src={img.src.replace('-820', '-480')} alt="" width={80} height={100} className="aspect-[4/5] w-full object-cover" loading="lazy" />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                      <div className="flex justify-between gap-3">
                        <div className="min-w-0">
                          <p className="t-micro muted">{i.product.brand}</p>
                          <Link href={`/produto/${l.slug}/`} onClick={close} className="t-body block truncate hover:text-accent-hi">
                            {i.product.name}
                          </Link>
                          <p className="t-small muted">{l.ml} ml · {i.product.concentration}</p>
                        </div>
                        <p className="num t-small shrink-0">{formatBRL(i.total)}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <Qty size="sm" value={l.qty} onChange={(v) => setQty(l.slug, l.ml, v)} />
                        <button type="button" onClick={() => remove(l.slug, l.ml)} className="flex h-10 items-center gap-1.5 t-small text-muted transition-colors duration-[var(--d-fast)] hover:text-error" aria-label={`Remover ${i.product.name}`}>
                          <Icon name="trash" size={16} /> Remover
                        </button>
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
          <CouponField />
        </div>
      )}
    </Drawer>
  );
}
