import { cn } from '@/lib/format';

// Wordmark provisório (troque por <img src="/logo.svg"> quando o logo chegar).
export function Wordmark({ className, size = 'md' }: { className?: string; size?: 'md' | 'xl' }) {
  return (
    <span className={cn('font-display leading-none whitespace-nowrap', size === 'xl' ? 'tracking-[-0.02em]' : 'text-[22px] tracking-[0.01em] lg:text-[24px]', className)}>
      Granvoss <span className="italic text-accent">Conect</span>
    </span>
  );
}
