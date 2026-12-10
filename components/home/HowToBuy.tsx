import { Reveal } from '@/components/ui/Reveal';
import { SectionHead } from '@/components/ui/SectionHead';
import { site } from '@/content/site.config';

const STEPS = [
  { t: 'Monte sua sacola', b: 'Escolha os perfumes e os tamanhos. Aplique seu cupom, se tiver.' },
  { t: 'Envie pelo WhatsApp', b: 'O pedido vai pronto numa mensagem. Confirmamos estoque, frete e pagamento por lá.' },
  { t: 'Receba em casa', b: `Postamos com código de rastreio. O prazo costuma ser de ${site.shippingDays}.` },
];

export function HowToBuy() {
  return (
    <section aria-labelledby="how-title" className="section border-t border-line">
      <div className="container-x">
        <SectionHead title={<span id="how-title">Comprar é simples</span>} intro="Sem cadastro e sem senha. Você fala com uma pessoa de verdade do começo ao fim." />
        <ol className="mt-16 grid gap-12 md:grid-cols-3 md:gap-6 lg:mt-20">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.t} kind="fade" delay={i * 0.07} className="border-t border-line pt-8">
              <p className="num font-display text-[clamp(56px,6vw,96px)] leading-none font-light text-accent">{i + 1}</p>
              <h3 className="t-h3 mt-8">{s.t}</h3>
              <p className="t-body mt-3 max-w-[34ch] muted">{s.b}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
