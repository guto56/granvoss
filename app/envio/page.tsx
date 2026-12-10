import type { Metadata } from 'next';
import { InfoPage, Block } from '@/components/layout/InfoPage';
import { site } from '@/content/site.config';

export const metadata: Metadata = { title: 'Envio e prazos', description: `Enviamos para todo o Brasil com rastreio. Frete grátis acima de R$ ${site.freeShippingFrom}.`, alternates: { canonical: '/envio/' } };

export default function Page() {
  return (
    <InfoPage title={<>Envio e <span className="italic text-accent">prazos</span></>} intro="Enviamos para todos os estados do Brasil, com embalagem reforçada e código de rastreio.">
      <Block title="Prazos">
        <p>O prazo costuma ser de <strong>{site.shippingDays}</strong>, contado a partir da confirmação do pagamento. Capitais e regiões Sul e Sudeste costumam receber antes.</p>
      </Block>
      <Block title="Frete">
        <ul>
          <li><strong>Grátis</strong> em pedidos acima de R$ {site.freeShippingFrom}.</li>
          <li>Abaixo disso, o valor é calculado pelo CEP e informado no WhatsApp antes do pagamento.</li>
        </ul>
      </Block>
      <Block title="Rastreio">
        <p>Assim que o pedido é postado, enviamos o código de rastreio no seu WhatsApp. Se algo sair do previsto no caminho, a gente acompanha junto com você.</p>
      </Block>
      <Block title="Embalagem">
        <p>Cada frasco vai na caixa original, protegido por plástico bolha e caixa de papelão reforçada. Se for presente, avise nas observações do pedido.</p>
      </Block>
    </InfoPage>
  );
}
