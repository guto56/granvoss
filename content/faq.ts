// Perguntas frequentes. As 4 primeiras aparecem na home.
export type Faq = { q: string; a: string; group: 'Compra' | 'Produtos' | 'Envio' | 'Trocas' };

export const faq: Faq[] = [
  {
    group: 'Produtos',
    q: 'Os perfumes são originais?',
    a: 'Sim. Todos os frascos são originais, chegam lacrados na caixa da fábrica e têm código de lote. Trabalhamos com importação direta e guardamos a nota de cada remessa.',
  },
  {
    group: 'Compra',
    q: 'Como faço o pedido?',
    a: 'Escolha os perfumes, coloque na sacola e toque em "Enviar pedido no WhatsApp". A mensagem já vai pronta, com itens, tamanhos e valores. A gente confirma o estoque, o frete e combina o pagamento por lá.',
  },
  {
    group: 'Envio',
    q: 'Vocês enviam para todo o Brasil?',
    a: 'Sim. Enviamos para todos os estados com código de rastreio. O prazo costuma ser de 3 a 12 dias úteis, conforme a região. Acima de R$ 499 o frete é por nossa conta.',
  },
  {
    group: 'Compra',
    q: 'Quais as formas de pagamento?',
    a: 'Pix com 5% de desconto ou cartão de crédito em até 10x sem juros. O link de pagamento é enviado pelo WhatsApp depois da confirmação do pedido.',
  },
  {
    group: 'Produtos',
    q: 'As fotos são dos frascos reais?',
    a: 'As fotos do site são ilustrativas e mostram frascos inspirados em cada perfume. Se quiser ver o frasco real antes de comprar, peça pelo WhatsApp que enviamos fotos e vídeo do produto em estoque.',
  },
  {
    group: 'Produtos',
    q: 'O que significam fixação e projeção?',
    a: 'Fixação é quanto tempo o perfume dura na pele. Projeção é o quanto ele se espalha ao seu redor. Nas páginas de produto, as duas aparecem numa escala de 1 a 5, com base no uso real.',
  },
  {
    group: 'Envio',
    q: 'Como acompanho meu pedido?',
    a: 'Assim que o pedido é postado, você recebe o código de rastreio pelo WhatsApp. Qualquer dúvida no caminho, é só chamar.',
  },
  {
    group: 'Trocas',
    q: 'Posso trocar ou devolver?',
    a: 'Você tem 7 dias após o recebimento para desistir da compra, com o produto lacrado. Se chegar algo errado ou com defeito, a troca é por nossa conta. Veja os detalhes na página de trocas.',
  },
  {
    group: 'Compra',
    q: 'Como uso o cupom de desconto?',
    a: 'Digite o cupom na sacola ou na tela de finalizar. O desconto aparece na hora e segue junto na mensagem do pedido.',
  },
  {
    group: 'Produtos',
    q: 'Qual a diferença entre EDT, EDP, Parfum e Elixir?',
    a: 'É a concentração de essência. Eau de Toilette é a mais leve, Eau de Parfum fica no meio, Parfum e Elixir são as mais concentradas e costumam durar mais na pele.',
  },
];
