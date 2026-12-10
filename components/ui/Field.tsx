'use client';
import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/format';
import { Icon } from './Icon';
import s from './Field.module.css';

type Base = { label: string; hint?: string; error?: string | null; success?: string | null; optional?: boolean; lead?: ReactNode; trail?: ReactNode };

function Wrap({ id, label, hint, error, success, optional, disabled, children }: Base & { id: string; disabled?: boolean; children: ReactNode }) {
  return (
    <div className={cn(s.field, error && s.invalid, success && s.valid, disabled && s.disabled)}>
      <label className={s.label} htmlFor={id}>
        <span>{label}</span>
        {optional && <span className={s.optional}>opcional</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-msg`} className={cn(s.hint, s.error)} role="alert">
          <Icon name="warning" size={16} /> {error}
        </p>
      ) : success ? (
        <p id={`${id}-msg`} className={cn(s.hint, s.success)} role="status">
          <Icon name="check" size={16} /> {success}
        </p>
      ) : hint ? (
        <p id={`${id}-msg`} className={s.hint}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function Input({ label, hint, error, success, optional, lead, trail, className, ...rest }: Base & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <Wrap id={id} {...{ label, hint, error, success, optional }} disabled={rest.disabled}>
      <div className={s.control}>
        {lead && <span className={s.lead}>{lead}</span>}
        <input id={id} className={cn(s.input, className)} aria-invalid={!!error || undefined} aria-describedby={hint || error || success ? `${id}-msg` : undefined} {...rest} />
        {trail}
      </div>
    </Wrap>
  );
}

export function Textarea({ label, hint, error, optional, className, ...rest }: Base & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <Wrap id={id} {...{ label, hint, error, optional }} disabled={rest.disabled}>
      <div className={s.control}>
        <textarea id={id} className={cn(s.input, className)} aria-invalid={!!error || undefined} aria-describedby={hint || error ? `${id}-msg` : undefined} {...rest} />
      </div>
    </Wrap>
  );
}

export function Select({ label, hint, error, optional, children, className, ...rest }: Base & SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId();
  return (
    <Wrap id={id} {...{ label, hint, error, optional }} disabled={rest.disabled}>
      <div className={s.control}>
        <select id={id} className={cn(s.input, s.select, className)} aria-invalid={!!error || undefined} {...rest}>
          {children}
        </select>
        <span className={s.adornment}>
          <Icon name="caret" size={16} />
        </span>
      </div>
    </Wrap>
  );
}
