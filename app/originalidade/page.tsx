import type { Metadata } from 'next';
import { InfoPage, Block } from '@/components/layout/InfoPage';
import { Img } from '@/components/ui/Img';
import { Reveal } from '@/components/ui/Reveal';
import { sectionImg } from '@/lib/media';

export const metadata: Metadata = { title: 'Originalidade', description: 'Como garantimos que cada perfume é original: lacre de fábrica, código de lote e procedência registrada.', alternates: { canonical: '/originalidade/' } };

export default function Page() {
  return (
    <InfoPage
      title={<>Original, <span className="italic text-accent">sempre.</span></>}
      intro="Perfume importado só vale a pena quando é original. Aqui está o que fazemos para garantir isso e como você pode conferir em casa."
      aside={
        <Reveal kind="clip" className="overflow-hidden lg:sticky lg:top-[calc(var(--header-h)+24px)]">
          <Img {...sectionImg('lacre')} alt="Caixa de perfume lacrada no celofane com faixa dourada" ratio="4 / 5" sizes="(min-width:1024px) 33vw, 100vw" />
        </Reveal>
      }
    >
      <Block title="O que garantimos">
        <ul>
          <li><strong>Lacre de fábrica.</strong> O frasco chega na caixa original, envolta no celofane intacto.</li>
          <li><strong>Código de lote.</strong> Impresso na caixa e na base do frasco, e os dois batem.</li>
          <li><strong>Procedência.</strong> Importação direta, com nota de cada remessa guardada.</li>
          <li><strong>Troca garantida.</strong> Se receber algo diferente do que pediu, a troca é por nossa conta.</li>
        </ul>
      </Block>
      <Block title="Como conferir em casa">
        <ul>
          <li>O celofane é justo, sem bolhas de cola ou dobras irregulares.</li>
          <li>A impressão da caixa é nítida, sem cores lavadas ou letras borradas.</li>
          <li>O código de lote da caixa é o mesmo da base do frasco.</li>
          <li>O atomizador solta uma névoa fina e uniforme.</li>
        </ul>
      </Block>
      <Block title="Ficou com dúvida?">
        <p>Mande uma foto do seu frasco no WhatsApp. A gente confere junto com você.</p>
      </Block>
    </InfoPage>
  );
}
