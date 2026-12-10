'use client';
import { useState } from 'react';
import { useCart } from '@/lib/cart-store';
import { normalizeCoupon } from '@/lib/pricing';
import { site } from '@/content/site.config';
import { Input } from '@/components/ui/Field';
import { Icon } from '@/components/ui/Icon';

export function CouponField() {
  const coupon = useCart((s) => s.coupon);
  const setCoupon = useCart((s) => s.setCoupon);
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (coupon) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-[var(--r-sm)] bg-black/40 px-4 py-3 shadow-[inset_0_0_0_1px_var(--c-line)]">
        <p className="flex items-center gap-2 t-small">
          <Icon name="tag" size={18} className="text-success" />
          <span>
            <strong className="font-semibold">{coupon}</strong> <span className="muted">· {site.coupons[coupon]?.label}</span>
          </span>
        </p>
        <button type="button" onClick={() => setCoupon(null)} className="link t-small text-muted hover:text-text">
          Remover
        </button>
      </div>
    );
  }

  const apply = () => {
    if (!code.trim()) return setError('Digite um cupom.');
    setBusy(true);
    setTimeout(() => {
      const ok = normalizeCoupon(code);
      setBusy(false);
      if (!ok) return setError('Cupom inválido ou expirado.');
      setError(null);
      setCoupon(ok);
    }, 350);
  };

  return (
    <div>
      <Input
        label="Cupom de desconto"
        optional
        placeholder="Ex.: BEMVINDO10"
        value={code}
        autoComplete="off"
        autoCapitalize="characters"
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            apply();
          }
        }}
        onChange={(e) => {
          setCode(e.target.value.toUpperCase());
          setError(null);
        }}
        error={error}
        trail={
          <button type="button" onClick={apply} disabled={busy} className="mr-1 h-11 shrink-0 rounded-[var(--r-sm)] px-4 t-small font-medium text-accent transition-[color,transform] duration-[var(--d-fast)] ease-out active:scale-[.97] hover:text-accent-hi disabled:opacity-50">
            {busy ? <Icon name="spinner" size={18} className="spin" /> : 'Aplicar'}
          </button>
        }
      />
    </div>
  );
}
