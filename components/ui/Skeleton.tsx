import { cn } from '@/lib/format';
export const Skeleton = ({ className }: { className?: string }) => <span aria-hidden className={cn('skeleton block rounded-[var(--r-sm)]', className)} />;
