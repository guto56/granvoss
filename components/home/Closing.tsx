import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { Magnetic } from '@/components/ui/Magnetic';
import { site } from '@/content/site.config';

export function Closing() {
  return (
    <section aria-labelledby="end-title" className="relative overflow-hidden py-[clamp(128px,16vw,240px)]">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto h-[60vw] max-h-[720px] w-[90vw] max-w-[1200px] -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(200_160_106/0.12),transparent)]" aria-hidden />
      <div className="container-x relative text-center">
        <Reveal as="h2" kind="lines" id="end-title" className="t-display mx-auto max-w-[12ch]">
          O seu próximo perfume <span className="italic text-accent">já chegou.</span>
        </Reveal>
        <Reveal kind="fade" delay={0.2} className="mt-12 flex flex-wrap justify-center gap-3">
          <Magnetic>
            <Button href="/catalogo/" size="lg" arrow>
              Ver o catálogo
            </Button>
          </Magnetic>
          <Button href={`https://wa.me/${site.whatsapp}`} size="lg" variant="secondary">
            Falar no WhatsApp
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
