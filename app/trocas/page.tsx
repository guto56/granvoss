import type { Metadata } from 'next';
import { InfoPage, Block } from '@/components/layout/InfoPage';

export const metadata: Metadata = { title: 'Trocas e devoluções', description: 'Como funcionam as trocas, devoluções e o direito de arrependimento.', alternates: { canonical: '/trocas/' } };

export default function Page() {
  return (
    <InfoPage title={<>Trocas e <span className="italic text-accent">devoluções</span></>} intro="Queremos que você fique feliz com o seu perfume. Se algo não sair como esperado, resolvemos.">
      <Block title="Direito de arrependimento">
        <p>Você tem <strong>7 dias corridos</strong> após o recebimento para desistir da compra, conforme o Código de Defesa do Consumidor. O produto precisa estar lacrado, sem uso, na embalagem original.</p>
      </Block>
      <Block title="Produto errado ou com defeito">
        <p>Se chegar um perfume diferente do pedido, com avaria ou defeito no atomizador, avise em até 7 dias com fotos. A troca é por nossa conta, incluindo o frete.</p>
      </Block>
      <Block title="Como solicitar">
        <ul>
          <li>Chame no WhatsApp com o número do pedido e fotos do produto e da embalagem.</li>
          <li>Enviamos as instruções de postagem.</li>
          <li>Depois de recebermos e conferirmos, enviamos o novo produto ou devolvemos o valor pela mesma forma de pagamento.</li>
        </ul>
      </Block>
      <Block title="O que não tem troca">
        <p>Perfumes com o lacre rompido ou usados, exceto em caso de defeito de fabricação.</p>
      </Block>
    </InfoPage>
  );
}
