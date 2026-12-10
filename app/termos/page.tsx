import type { Metadata } from 'next';
import { InfoPage, Block } from '@/components/layout/InfoPage';
import { site } from '@/content/site.config';

export const metadata: Metadata = { title: 'Termos de uso', description: 'Condições de uso do site e de compra.', alternates: { canonical: '/termos/' } };

export default function Page() {
  return (
    <InfoPage title={<>Termos <span className="italic text-accent">de uso</span></>} intro={`Ao usar o site da ${site.name}, você concorda com as condições abaixo.`}>
      <Block title="Pedidos">
        <p>O site funciona como vitrine. O pedido é confirmado no WhatsApp, depois da checagem de estoque e da combinação de frete e pagamento. Até a confirmação, preços e disponibilidade podem mudar.</p>
      </Block>
      <Block title="Preços e pagamento">
        <p>Os preços estão em reais. O desconto no Pix e o parcelamento sem juros valem para o valor dos produtos. Cupons não são cumulativos, salvo aviso.</p>
      </Block>
      <Block title="Imagens">
        <p>As fotos de produto do site são ilustrativas. Podemos enviar fotos e vídeos do frasco real antes da compra.</p>
      </Block>
      <Block title="Marcas">
        <p>Os nomes de perfumes e marcas citados pertencem aos seus fabricantes e são usados apenas para identificar os produtos revendidos.</p>
      </Block>
      <Block title="Trocas">
        <p>As condições de troca e devolução estão na página de trocas e seguem o Código de Defesa do Consumidor.</p>
      </Block>
    </InfoPage>
  );
}
