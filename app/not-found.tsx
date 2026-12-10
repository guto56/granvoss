'use client';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="grid min-h-[100svh] place-content-center px-[var(--gutter)] text-center">
      <p className="num font-display text-[clamp(120px,22vw,320px)] leading-[0.8] font-light text-accent">404</p>
      <h1 className="t-h2 mt-8">Esta página evaporou</h1>
      <p className="t-body mx-auto mt-4 max-w-[40ch] muted">O endereço pode ter mudado ou o link estava incompleto. Que tal voltar ao catálogo?</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button href="/catalogo/" arrow>
          Ver o catálogo
        </Button>
        <Button href="/" variant="secondary">
          Página inicial
        </Button>
      </div>
    </div>
  );
}
