import { formatBRL, cn } from '@/lib/format';
import { installment, pixPrice } from '@/lib/pricing';
import { site } from '@/content/site.config';

export function Price({ value, from, size = 'md', detail = true, className }: { value: number; from?: boolean; size?: 'sm' | 'md' | 'lg'; detail?: boolean; className?: string }) {
  const main = size === 'lg' ? 't-h3' : size === 'md' ? 't-h4' : 't-body';
  return (
    <div className={cn('grid gap-1', className)}>
      <p className={cn('num', main, size === 'lg' && 'font-display')}>
        {from && <span className="t-small muted mr-1.5 font-text">a partir de</span>}
        {formatBRL(value)}
      </p>
      {detail && (
        <p className="t-small muted num">
          <span className="text-accent">{formatBRL(pixPrice(value))} no Pix</span>
          {size !== 'sm' && <> ou {site.installments}x de {formatBRL(installment(value))}</>}
        </p>
      )}
    </div>
  );
}
