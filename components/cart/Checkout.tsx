'use client';
import Link from '@/components/ui/Link';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useCart } from '@/lib/cart-store';
import { lineInfo, totals } from '@/lib/pricing';
import { orderMessage, waLink, type OrderForm } from '@/lib/whatsapp';
import { formatBRL, cn } from '@/lib/format';
import { productImg } from '@/lib/media';
import { EASE_ARR } from '@/lib/ease';
import { site } from '@/content/site.config';
import { Input, Select, Textarea } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Qty } from '@/components/ui/Qty';
import { Skeleton } from '@/components/ui/Skeleton';
import { PageTitle } from '@/components/ui/PageTitle';
import { CouponField } from './CouponField';
import { FreeShippingBar } from './FreeShippingBar';

const UFS = ['AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'];
type Errors = Partial<Record<'name' | 'city' | 'uf' | 'cep', string>>;

const maskCep = (v: string) => {
  const d = v.replace(/\D/g, '').slice(0, 8);
  return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d;
};

function validate(f: OrderForm): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = 'Diga como podemos te chamar.';
  if (f.city.trim().length < 2) e.city = 'Informe sua cidade.';
  if (!f.uf) e.uf = 'Escolha o estado.';
  if (f.cep && f.cep.replace(/\D/g, '').length !== 8) e.cep = 'O CEP tem 8 números.';
  return e;
}

export function Checkout() {
  const { lines, coupon, setQty, remove, clear } = useCart();
  const [hydrated, setHydrated] = useState(false);
  const [f, setF] = useState<OrderForm>({ name: '', city: '', uf: '', cep: '', payment: 'pix', notes: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [state, setState] = useState<'idle' | 'loading' | 'sent'>('idle');
  const [link, setLink] = useState('');
  const t = totals(lines, coupon);

  useEffect(() => {
    const done = () => setHydrated(true);
    if (useCart.persist.hasHydrated()) done();
    return useCart.persist.onFinishHydration(done);
  }, []);

  const set = <K extends keyof OrderForm>(k: K, v: OrderForm[K]) => {
    const next = { ...f, [k]: v };
    setF(next);
    if (touched[k as string]) setErrors(validate(next));
  };
  const blur = (k: string) => {
    setTouched((s) => ({ ...s, [k]: true }));
    setErrors(validate(f));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(f);
    setErrors(errs);
    setTouched({ name: true, city: true, uf: true, cep: true });
    if (Object.keys(errs).length) {
      document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }
    setState('loading');
    const url = waLink(orderMessage(lines, coupon, f));
    setLink(url);
    setTimeout(() => {
      window.open(url, '_blank', 'noopener,noreferrer');
      setState('sent');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 500);
  };

  // A chave troca o nó entre esqueleto e conteúdo: o navegador trata como conteúdo novo, não como deslocamento
  const shell = (children: React.ReactNode) => (
    <div className="min-h-[100svh] pt-[calc(var(--header-h)+clamp(40px,6vw,96px))] pb-[var(--s-section)]">
      <div key={hydrated ? state + lines.length : 'sk'} className="container-x">{children}</div>
    </div>
  );

  if (!hydrated) {
    return shell(
      <div className="grid gap-6" aria-busy="true" aria-label="Carregando sacola">
        <PageTitle>Finalizar pedido</PageTitle>
        <p className="t-body-lg max-w-[52ch] muted">Confira os itens e conte para onde enviar. O pedido vai pronto para o nosso WhatsApp, onde combinamos frete e pagamento.</p>
        <div className="mt-6 grid gap-10 lg:grid-cols-12">
          <Skeleton className="h-[420px] lg:col-span-7" />
          <Skeleton className="h-[420px] lg:col-span-5" />
        </div>
      </div>,
    );
  }

  if (state === 'sent') {
    return shell(
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_ARR.out } }} className="mx-auto grid max-w-[640px] justify-items-center gap-6 py-16 text-center">
        <span className="grid size-16 place-items-center rounded-full text-success shadow-[inset_0_0_0_1px_var(--c-success)]">
          <Icon name="check" size={28} />
        </span>
        <h1 className="t-h1">Pedido enviado</h1>
        <p className="t-body-lg muted">Abrimos o WhatsApp com seu pedido pronto. É só tocar em enviar. Respondemos em minutos, dentro do horário de atendimento ({site.hours.toLowerCase()}).</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <Button href={link} external>
            <Icon name="whatsapp" size={18} /> Abrir o WhatsApp de novo
          </Button>
          <Button
            variant="secondary"
            href="/catalogo/"
            onClick={() => {
              clear();
            }}
          >
            Esvaziar sacola e voltar ao catálogo
          </Button>
        </div>
      </motion.div>,
    );
  }

  if (!lines.length) {
    return shell(
      <div className="mx-auto grid max-w-[560px] justify-items-center gap-6 py-16 text-center">
        <span className="grid size-16 place-items-center rounded-full text-accent shadow-[inset_0_0_0_1px_var(--c-line)]">
          <Icon name="bag" size={28} />
        </span>
        <h1 className="t-h2">Sua sacola está vazia</h1>
        <p className="t-body muted">Escolha seus perfumes no catálogo e volte aqui para enviar o pedido pelo WhatsApp.</p>
        <Button href="/catalogo/" arrow>
          Ver o catálogo
        </Button>
      </div>,
    );
  }

  return shell(
    <>
      <PageTitle>Finalizar pedido</PageTitle>
      <p className="t-body-lg mt-6 max-w-[52ch] muted">Confira os itens e conte para onde enviar. O pedido vai pronto para o nosso WhatsApp, onde combinamos frete e pagamento.</p>

      <form onSubmit={submit} noValidate className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-12">
        <div className="grid content-start gap-10 lg:col-span-7">
          <fieldset className="grid gap-5">
            <legend className="t-h3 mb-6">Seus dados</legend>
            <Input label="Nome" autoComplete="name" value={f.name} onChange={(e) => set('name', e.target.value)} onBlur={() => blur('name')} error={touched.name ? errors.name : null} required />
            <div className="grid gap-5 sm:grid-cols-[1fr_140px]">
              <Input label="Cidade" autoComplete="address-level2" value={f.city} onChange={(e) => set('city', e.target.value)} onBlur={() => blur('city')} error={touched.city ? errors.city : null} required />
              <Select label="Estado" autoComplete="address-level1" value={f.uf} onChange={(e) => set('uf', e.target.value)} onBlur={() => blur('uf')} error={touched.uf ? errors.uf : null} required>
                <option value="" disabled>
                  UF
                </option>
                {UFS.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </Select>
            </div>
            <Input label="CEP" optional inputMode="numeric" autoComplete="postal-code" placeholder="00000-000" value={f.cep} onChange={(e) => set('cep', maskCep(e.target.value))} onBlur={() => blur('cep')} error={touched.cep ? errors.cep : null} hint="Ajuda a calcular o frete mais rápido." />
          </fieldset>

          <fieldset>
            <legend className="t-h3 mb-6">Como prefere pagar</legend>
            <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Forma de pagamento">
              {(
                [
                  { id: 'pix', icon: 'pix', t: 'Pix', d: `${Math.round(site.pixDiscount * 100)}% off · ${formatBRL(t.pix)}` },
                  { id: 'cartao', icon: 'card', t: 'Cartão de crédito', d: `Até ${site.installments}x sem juros · ${formatBRL(t.card)}` },
                ] as const
              ).map((o) => (
                <button
                  key={o.id}
                  type="button"
                  role="radio"
                  aria-checked={f.payment === o.id}
                  onClick={() => set('payment', o.id)}
                  className={cn(
                    'flex items-start gap-4 rounded-[var(--r-md)] p-5 text-left transition-[box-shadow,background-color,transform] duration-[var(--d-base)] ease-out active:scale-[.99]',
                    f.payment === o.id ? 'bg-surface-2 shadow-[inset_0_0_0_1px_var(--c-accent)]' : 'bg-surface shadow-[inset_0_0_0_1px_var(--c-line)] hover:shadow-[inset_0_0_0_1px_var(--c-line-strong)]',
                  )}
                >
                  <Icon name={o.icon} size={24} className={f.payment === o.id ? 'text-accent' : 'text-muted'} />
                  <span>
                    <span className="t-body block">{o.t}</span>
                    <span className="t-small num block muted">{o.d}</span>
                  </span>
                  <span className={cn('ml-auto grid size-5 shrink-0 place-items-center rounded-full shadow-[inset_0_0_0_1px_var(--c-line-strong)] transition-colors', f.payment === o.id && 'bg-accent shadow-none')} aria-hidden>
                    {f.payment === o.id && <span className="size-1.5 rounded-full bg-[var(--c-on-accent)]" />}
                  </span>
                </button>
              ))}
            </div>
            <p className="t-small mt-4 muted">O link de pagamento é enviado no WhatsApp depois que confirmarmos o estoque.</p>
          </fieldset>

          <Textarea label="Observações" optional placeholder="Ex.: é para presente, prefere outro tamanho, melhor horário para contato" value={f.notes} onChange={(e) => set('notes', e.target.value)} maxLength={400} />
        </div>

        <aside className="lg:col-span-5" aria-label="Resumo do pedido">
          <div className="grid gap-6 rounded-[var(--r-md)] bg-surface p-6 shadow-[inset_0_0_0_1px_var(--c-line)] lg:sticky lg:top-[calc(var(--header-h)+24px)] lg:p-8">
            <h2 className="t-h3">Resumo</h2>
            <ul>
              <AnimatePresence initial={false}>
                {lines.map((l) => {
                  const i = lineInfo(l);
                  if (!i) return null;
                  return (
                    <motion.li key={`${l.slug}-${l.ml}`} layout exit={{ opacity: 0, x: 16, transition: { duration: 0.2 } }} className="flex gap-4 border-b border-line py-4 first:pt-0">
                      <img src={productImg(l.slug, 1).src.replace('-820', '-480')} alt="" width={56} height={70} className="aspect-[4/5] w-14 shrink-0 rounded-[var(--r-sm)] object-cover" loading="lazy" />
                      <div className="flex min-w-0 flex-1 flex-col gap-2">
                        <div className="flex justify-between gap-3">
                          <Link href={`/produto/${l.slug}/`} className="t-small truncate hover:text-accent-hi">
                            {i.product.name} <span className="muted">· {l.ml} ml</span>
                          </Link>
                          <span className="num t-small shrink-0">{formatBRL(i.total)}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <Qty size="sm" value={l.qty} onChange={(v) => setQty(l.slug, l.ml, v)} />
                          <button type="button" onClick={() => remove(l.slug, l.ml)} className="t-small flex h-10 items-center gap-1.5 text-muted transition-colors duration-[var(--d-fast)] hover:text-error" aria-label={`Remover ${i.product.name}`}>
                            <Icon name="trash" size={16} />
                          </button>
                        </div>
                      </div>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
            <FreeShippingBar total={t.card} />
            <CouponField />
            <dl className="grid gap-2 t-small">
              <div className="flex justify-between"><dt className="muted">Subtotal</dt><dd className="num">{formatBRL(t.subtotal)}</dd></div>
              {t.discount > 0 && <div className="flex justify-between"><dt className="muted">Cupom {coupon}</dt><dd className="num text-success">−{formatBRL(t.discount)}</dd></div>}
              <div className="flex justify-between"><dt className="muted">Frete</dt><dd>{t.freeShipping ? <span className="text-success">Grátis</span> : 'A combinar no WhatsApp'}</dd></div>
              <div className="mt-2 flex items-baseline justify-between border-t border-line pt-4">
                <dt>{f.payment === 'pix' ? 'Total no Pix' : 'Total no cartão'}</dt>
                <dd className="num font-display text-[32px] leading-none text-accent">{formatBRL(f.payment === 'pix' ? t.pix : t.card)}</dd>
              </div>
            </dl>
            <Button type="submit" size="lg" full state={state === 'loading' ? 'loading' : 'idle'}>
              <Icon name="whatsapp" size={20} /> Enviar pedido no WhatsApp
            </Button>
            <p className="t-micro text-center muted">Você revisa a mensagem antes de enviar.</p>
          </div>
        </aside>
      </form>
    </>,
  );
}
