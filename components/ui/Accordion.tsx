'use client';
import { useId, useRef, useState } from 'react';
import { Icon } from './Icon';

// Acordeão com altura animada (grid-template-rows) e ícone que gira.
export function AccordionItem({ q, a, defaultOpen = false }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const btn = useRef<HTMLButtonElement>(null);
  return (
    <div className="border-b border-line">
      <h3>
        <button
          ref={btn}
          type="button"
          id={`${id}-b`}
          aria-expanded={open}
          aria-controls={`${id}-p`}
          onClick={() => setOpen((o) => !o)}
          className="group flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-[var(--d-fast)] hover:text-accent-hi lg:py-7"
        >
          <span className="font-display text-[clamp(22px,2.2vw,30px)] leading-[1.15]">{q}</span>
          <span className={`grid size-10 shrink-0 place-items-center rounded-full shadow-[inset_0_0_0_1px_var(--c-line)] transition-[transform,box-shadow] duration-[var(--d-base)] ease-out group-hover:shadow-[inset_0_0_0_1px_var(--c-accent)] ${open ? 'rotate-45' : ''}`}>
            <Icon name="plus" size={18} />
          </span>
        </button>
      </h3>
      <div
        id={`${id}-p`}
        role="region"
        aria-labelledby={`${id}-b`}
        className="grid transition-[grid-template-rows,opacity] duration-[var(--d-drawer-in)] ease-[var(--ease-drawer)]"
        style={{ gridTemplateRows: open ? '1fr' : '0fr', opacity: open ? 1 : 0 }}
        inert={!open}
      >
        <div className="overflow-hidden">
          <p className="t-body prose-measure pb-7 muted">{a}</p>
        </div>
      </div>
    </div>
  );
}
