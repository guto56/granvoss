// Configuração da loja. Edite aqui: WhatsApp, frete, descontos, cupons e contatos.
export const site = {
  name: 'Granvoss Conect',
  slogan: 'Do Oriente ao seu pulso.',
  description:
    'Perfumes árabes, de nicho e de grife, originais e lacrados, importados com procedência e enviados para todo o Brasil.',
  url: 'https://granvossconect.com.br',

  // Número no formato internacional, só dígitos (55 + DDD + número). Exemplo fictício.
  whatsapp: '5500000000000',
  whatsappDisplay: '+55 (00) 00000-0000',
  email: 'contato@granvossconect.com.br',
  instagram: 'granvossconect',
  instagramUrl: 'https://instagram.com/granvossconect',
  hours: 'Segunda a sábado, das 9h às 19h',

  // Comercial
  freeShippingFrom: 499, // R$
  pixDiscount: 0.05, // 5%
  installments: 10, // sem juros
  shippingDays: '3 a 12 dias úteis, conforme a região',
  coupons: {
    BEMVINDO10: { label: '10% na primeira compra', percent: 0.1 },
  } as Record<string, { label: string; percent: number }>,
} as const;

export type SiteConfig = typeof site;
