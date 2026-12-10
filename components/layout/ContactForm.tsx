'use client';
import { useState } from 'react';
import { Input, Select, Textarea } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { waLink } from '@/lib/whatsapp';

const TOPICS = ['Dúvida sobre um perfume', 'Pedido em andamento', 'Troca ou devolução', 'Revenda e atacado', 'Outro assunto'];

export function ContactForm() {
  const [v, setV] = useState({ name: '', topic: TOPICS[0], msg: '' });
  const [err, setErr] = useState<{ name?: string; msg?: string }>({});
  const [state, setState] = useState<'idle' | 'loading' | 'success'>('idle');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const e2: typeof err = {};
    if (v.name.trim().length < 2) e2.name = 'Diga como podemos te chamar.';
    if (v.msg.trim().length < 6) e2.msg = 'Escreva um pouco mais sobre o que precisa.';
    setErr(e2);
    if (Object.keys(e2).length) return;
    setState('loading');
    const text = `Olá, Granvoss Conect! Sou ${v.name}.\nAssunto: ${v.topic}\n\n${v.msg}`;
    setTimeout(() => {
      window.open(waLink(text), '_blank', 'noopener,noreferrer');
      setState('success');
      setTimeout(() => setState('idle'), 2400);
    }, 400);
  };

  return (
    <form onSubmit={submit} noValidate className="grid gap-5">
      <Input label="Nome" autoComplete="name" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} error={err.name} />
      <Select label="Assunto" value={v.topic} onChange={(e) => setV({ ...v, topic: e.target.value })}>
        {TOPICS.map((t) => (
          <option key={t}>{t}</option>
        ))}
      </Select>
      <Textarea label="Mensagem" value={v.msg} onChange={(e) => setV({ ...v, msg: e.target.value })} error={err.msg} maxLength={800} />
      <div>
        <Button type="submit" size="lg" state={state} successLabel="WhatsApp aberto">
          <Icon name="whatsapp" size={20} /> Enviar pelo WhatsApp
        </Button>
      </div>
    </form>
  );
}
