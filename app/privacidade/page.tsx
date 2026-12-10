import type { Metadata } from 'next';
import { InfoPage, Block } from '@/components/layout/InfoPage';
import { site } from '@/content/site.config';

export const metadata: Metadata = { title: 'Política de privacidade', description: 'Como tratamos seus dados, de acordo com a LGPD.', alternates: { canonical: '/privacidade/' } };

export default function Page() {
  return (
    <InfoPage title={<>Política de <span className="italic text-accent">privacidade</span></>} intro="Coletamos o mínimo necessário para atender você. Esta política segue a Lei Geral de Proteção de Dados (Lei 13.709/2018).">
      <Block title="O que fica no seu navegador">
        <p>O site usa apenas armazenamento local essencial: os itens da sua sacola, o cupom aplicado e a sua escolha sobre este aviso. Não usamos cookies de publicidade, pixels de rastreamento nem ferramentas de análise de terceiros.</p>
      </Block>
      <Block title="Dados que você nos envia">
        <p>Ao finalizar um pedido ou usar o formulário de contato, a mensagem é aberta no WhatsApp com os dados que você preencheu (nome, cidade, estado, CEP e observações). Nada é gravado em servidor pelo site. Usamos essas informações só para atender o seu pedido e calcular o frete.</p>
      </Block>
      <Block title="Compartilhamento">
        <p>Compartilhamos dados apenas com a transportadora, para a entrega, e com o meio de pagamento escolhido. Nunca vendemos seus dados.</p>
      </Block>
      <Block title="Seus direitos">
        <p>Você pode pedir acesso, correção ou exclusão dos seus dados a qualquer momento pelo e-mail <a href={`mailto:${site.email}`}>{site.email}</a> ou pelo WhatsApp.</p>
      </Block>
      <Block title="Atualizações">
        <p>Esta política pode mudar. A versão em vigor é sempre a publicada nesta página.</p>
      </Block>
    </InfoPage>
  );
}
