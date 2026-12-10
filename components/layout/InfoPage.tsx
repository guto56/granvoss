import type { ReactNode } from 'react';
import { Reveal } from '@/components/ui/Reveal';

export function InfoPage({ title, intro, children, aside }: { title: ReactNode; intro?: ReactNode; children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="pt-[calc(var(--header-h)+clamp(48px,8vw,120px))] pb-[var(--s-section)]">
      <div className="container-x">
        <Reveal as="h1" kind="lines" className="t-h1 max-w-[16ch]">
          {title}
        </Reveal>
        {intro && (
          <Reveal kind="fade" delay={0.12} className="mt-8 max-w-[56ch]">
            <p className="t-body-lg muted">{intro}</p>
          </Reveal>
        )}
        <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12">
          <div className="prose-gv lg:col-span-7">{children}</div>
          {aside && <aside className="lg:col-span-4 lg:col-start-9">{aside}</aside>}
        </div>
      </div>
    </div>
  );
}

export function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal as="section" kind="fade" className="border-t border-line pt-8 pb-12">
      <h2 className="t-h3">{title}</h2>
      <div className="mt-5 grid gap-4">{children}</div>
    </Reveal>
  );
}
