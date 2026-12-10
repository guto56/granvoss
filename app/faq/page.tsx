import type { Metadata } from 'next';
import { faq } from '@/content/faq';
import { AccordionItem } from '@/components/ui/Accordion';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { site } from '@/content/site.config';

export const metadata: Metadata = { title: 'Perguntas frequentes', description: 'Originalidade, pedidos, pagamento, envio e trocas: as respostas para as dúvidas mais comuns.', alternates: { canonical: '/faq/' } };

const GROUPS = ['Produtos', 'Compra', 'Envio', 'Trocas'] as const;

export default function Page() {
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
  return (
    <div className="pt-[calc(var(--header-h)+clamp(48px,8vw,120px))] pb-[var(--s-section)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="container-x">
        <Reveal as="h1" kind="lines" className="t-h1">
          Perguntas frequentes
        </Reveal>
        <Reveal kind="fade" delay={0.1} className="mt-8 max-w-[52ch]">
          <p className="t-body-lg muted">Não achou o que procurava? Fale com a gente no WhatsApp, {site.hours.toLowerCase()}.</p>
        </Reveal>
        <div className="mt-16 grid gap-16 lg:mt-24">
          {GROUPS.map((g) => (
            <section key={g} aria-labelledby={`g-${g}`} className="grid gap-6 lg:grid-cols-12">
              <h2 id={`g-${g}`} className="t-h3 lg:col-span-3">
                {g}
              </h2>
              <div className="border-t border-line lg:col-span-8 lg:col-start-5">
                {faq
                  .filter((f) => f.group === g)
                  .map((f) => (
                    <AccordionItem key={f.q} q={f.q} a={f.a} />
                  ))}
              </div>
            </section>
          ))}
        </div>
        <div className="mt-20 flex justify-center">
          <Button href={`https://wa.me/${site.whatsapp}`} variant="secondary">
            Perguntar no WhatsApp
          </Button>
        </div>
      </div>
    </div>
  );
}
