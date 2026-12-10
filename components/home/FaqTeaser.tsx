import Link from '@/components/ui/Link';
import { faq } from '@/content/faq';
import { AccordionItem } from '@/components/ui/Accordion';
import { Reveal } from '@/components/ui/Reveal';
import { Icon } from '@/components/ui/Icon';

export function FaqTeaser() {
  return (
    <section aria-labelledby="faq-title" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal as="h2" kind="lines" id="faq-title" className="t-h2">
            Dúvidas
          </Reveal>
          <Reveal kind="fade" delay={0.1}>
            <p className="t-body mt-6 max-w-[30ch] muted">As perguntas que mais recebemos no WhatsApp.</p>
            <Link href="/faq/" className="link t-small mt-6 inline-flex items-center gap-2 text-accent">
              Ver todas as perguntas <Icon name="arrow" size={16} />
            </Link>
          </Reveal>
        </div>
        <Reveal kind="fade" className="border-t border-line lg:col-span-8">
          {faq.slice(0, 4).map((f) => (
            <AccordionItem key={f.q} q={f.q} a={f.a} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
