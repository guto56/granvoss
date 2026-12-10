import type { ReactNode } from 'react';
import { cn } from '@/lib/format';

// Título do topo da página: sobe de trás da máscara só com CSS (aparece já na primeira pintura, sem esperar JavaScript).
export function PageTitle({ children, className, as: Tag = 'h1', id }: { children: ReactNode; className?: string; as?: 'h1' | 'h2'; id?: string }) {
  return (
    <Tag id={id} className={cn('t-h1', className)}>
      <span className="line-mask">
        <span className="rise block">{children}</span>
      </span>
    </Tag>
  );
}
