import type { ReactNode } from 'react';
import { cn } from '@/lib/format';
import { Reveal } from './Reveal';

export function SectionHead({ title, intro, aside, className, as = 'h2' }: { title: ReactNode; intro?: ReactNode; aside?: ReactNode; className?: string; as?: 'h1' | 'h2' }) {
  return (
    <div className={cn('flex flex-col justify-between gap-8 lg:flex-row lg:items-end', className)}>
      <div className="max-w-[820px]">
        <Reveal as={as} kind="lines" className={as === 'h1' ? 't-h1' : 't-h2'}>
          {title}
        </Reveal>
        {intro && (
          <Reveal as="p" kind="fade" delay={0.15} className="t-body-lg prose-measure mt-6 muted">
            {intro}
          </Reveal>
        )}
      </div>
      {aside && (
        <Reveal kind="fade" delay={0.2} className="shrink-0">
          {aside}
        </Reveal>
      )}
    </div>
  );
}
