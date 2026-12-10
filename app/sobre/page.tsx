import type { Metadata } from 'next';
import { InfoPage, Block } from '@/components/layout/InfoPage';
import { Img } from '@/components/ui/Img';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { sectionImg } from '@/lib/media';
import { site } from '@/content/site.config';

export const metadata: Metadata = { title: 'Sobre', description: 'Quem somos: uma casa de perfumes importados que leva árabes, nicho e grife do Oriente ao seu pulso.', alternates: { canonical: '/sobre/' } };

export default function Page() {
  return (
    <InfoPage
      title={<>Do Oriente <span className="italic text-accent">ao seu pulso.</span></>}
      intro="A Granvoss Conect nasceu de uma paixão simples: perfume bom, original e acessível. Trazemos árabes, nicho e grife importados com procedência e entregamos em todo o Brasil."
      aside={
        <Reveal kind="clip" className="overflow-hidden lg:sticky lg:top-[calc(var(--header-h)+24px)]">
          <Img {...sectionImg('origem')} alt="Lascas de oud, âmbar e açafrão sobre pedra escura" ratio="4 / 5" sizes="(min-width:1024px) 33vw, 100vw" />
        </Reveal>
      }
    >
      <Block title="O que fazemos">
        <p>Selecionamos perfumes que valem cada borrifada. Dos árabes que conquistaram o mundo com oud, âmbar e especiarias às assinaturas das grandes casas de perfumaria.</p>
        <p>Cada frasco é importado, conferido e enviado lacrado, na caixa original da fábrica.</p>
      </Block>
      <Block title="Como trabalhamos">
        <ul>
          <li><strong>Atendimento de pessoa para pessoa.</strong> Você fala com a gente no WhatsApp, do primeiro “oi” ao código de rastreio.</li>
          <li><strong>Procedência registrada.</strong> Guardamos a nota de cada remessa e mostramos quando você pedir.</li>
          <li><strong>Preço justo.</strong> Pix com {Math.round(site.pixDiscount * 100)}% de desconto e parcelamento sem juros no cartão.</li>
        </ul>
      </Block>
      <Block title="Para quem é">
        <p>Para quem já coleciona e para quem está escolhendo o primeiro perfume importado. Se não souber por onde começar, conte do que gosta e a gente sugere.</p>
        <div className="mt-4">
          <Button href="/catalogo/" arrow>
            Ver o catálogo
          </Button>
        </div>
      </Block>
    </InfoPage>
  );
}
