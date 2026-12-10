// Catálogo. Preços de exemplo, em reais, no cartão (até 10x sem juros).
// O preço no Pix é calculado com o desconto de site.config.ts.
// Fotos: public/products/<slug>-1-*.webp (frente) e <slug>-2-*.webp (detalhe).

export type Line = 'arabes' | 'nicho';
export type Gender = 'masculino' | 'feminino' | 'unissex';
export type Family = 'Oriental' | 'Amadeirado' | 'Floral' | 'Fresco' | 'Gourmand' | 'Aromático';

export type Product = {
  slug: string;
  name: string;
  brand: string;
  line: Line;
  gender: Gender;
  family: Family;
  concentration: string;
  sizes: { ml: number; price: number }[];
  notes: { top: string[]; heart: string[]; base: string[] };
  longevity: 1 | 2 | 3 | 4 | 5;
  projection: 1 | 2 | 3 | 4 | 5;
  short: string;
  description: string;
  occasion: string;
  featured?: boolean;
  isNew?: boolean;
};

export const products: Product[] = [
  {
    slug: 'khamrah',
    name: 'Khamrah',
    brand: 'Lattafa',
    line: 'arabes',
    gender: 'unissex',
    family: 'Gourmand',
    concentration: 'Eau de Parfum',
    sizes: [{ ml: 100, price: 320 }],
    notes: {
      top: ['Canela', 'Noz-moscada', 'Bergamota'],
      heart: ['Tâmaras', 'Praliné', 'Tuberosa', 'Mimosa'],
      base: ['Baunilha', 'Fava tonka', 'Benjoim', 'Mirra'],
    },
    longevity: 5,
    projection: 4,
    short: 'Tâmaras, canela e baunilha. Doce, quente e muito duradouro.',
    description:
      'Abre com especiarias de inverno e escorrega para um coração de tâmaras e praliné. No fundo, baunilha e benjoim deixam um rastro de licor que dura o dia inteiro na pele.',
    occasion: 'Noites frias, jantares e encontros.',
    featured: true,
  },
  {
    slug: 'asad',
    name: 'Asad',
    brand: 'Lattafa',
    line: 'arabes',
    gender: 'masculino',
    family: 'Oriental',
    concentration: 'Eau de Parfum',
    sizes: [{ ml: 100, price: 280 }],
    notes: {
      top: ['Pimenta-preta', 'Abacaxi', 'Tabaco'],
      heart: ['Café', 'Íris', 'Patchouli'],
      base: ['Baunilha', 'Âmbar', 'Benjoim', 'Labdanum'],
    },
    longevity: 4,
    projection: 4,
    short: 'Pimenta-preta e baunilha âmbar. Marcante sem esforço.',
    description:
      'Pimenta-preta e tabaco na saída, café e íris no meio, um fundo âmbar e baunilhado que esquenta com a pele. Masculino, seguro e fácil de usar.',
    occasion: 'Do fim da tarde à noite.',
  },
  {
    slug: 'club-de-nuit-intense',
    name: 'Club de Nuit Intense Man',
    brand: 'Armaf',
    line: 'arabes',
    gender: 'masculino',
    family: 'Amadeirado',
    concentration: 'Eau de Toilette',
    sizes: [{ ml: 105, price: 330 }],
    notes: {
      top: ['Limão', 'Abacaxi', 'Groselha-preta', 'Maçã'],
      heart: ['Bétula', 'Jasmim', 'Rosa'],
      base: ['Almíscar', 'Âmbar cinzento', 'Patchouli', 'Baunilha'],
    },
    longevity: 4,
    projection: 5,
    short: 'Abacaxi defumado sobre bétula. Projeção de sobra.',
    description:
      'Frutas cítricas e abacaxi encontram bétula defumada. O fundo de almíscar e âmbar cinzento segura a projeção por horas. Um dos árabes mais pedidos.',
    occasion: 'Trabalho, eventos e noites.',
    featured: true,
  },
  {
    slug: 'yara',
    name: 'Yara',
    brand: 'Lattafa',
    line: 'arabes',
    gender: 'feminino',
    family: 'Gourmand',
    concentration: 'Eau de Parfum',
    sizes: [{ ml: 100, price: 260 }],
    notes: {
      top: ['Orquídea', 'Heliotrópio', 'Tangerina'],
      heart: ['Acorde gourmand', 'Frutas tropicais'],
      base: ['Baunilha', 'Almíscar', 'Sândalo'],
    },
    longevity: 3,
    projection: 3,
    short: 'Cremoso, frutado e macio, como chantili de baunilha.',
    description:
      'Orquídea e tangerina abrem um doce cremoso de frutas tropicais. Fecha em baunilha, almíscar e sândalo, perto da pele e muito confortável.',
    occasion: 'Dia a dia, quando se quer algo aconchegante.',
    isNew: true,
  },
  {
    slug: 'amber-oud-gold',
    name: 'Amber Oud Gold Edition',
    brand: 'Al Haramain',
    line: 'arabes',
    gender: 'unissex',
    family: 'Oriental',
    concentration: 'Eau de Parfum',
    sizes: [{ ml: 120, price: 520 }],
    notes: {
      top: ['Bergamota', 'Notas verdes'],
      heart: ['Melão', 'Abacaxi', 'Âmbar'],
      base: ['Almíscar', 'Baunilha', 'Madeiras'],
    },
    longevity: 5,
    projection: 5,
    short: 'Âmbar dourado e frutas maduras. Presença em qualquer sala.',
    description:
      'Frutas suculentas sobre um âmbar denso e luminoso. Fica horas na pele e deixa rastro por onde passa. Uma aplicação basta.',
    occasion: 'Eventos e noites especiais.',
    featured: true,
  },
  {
    slug: '9pm',
    name: '9PM',
    brand: 'Afnan',
    line: 'arabes',
    gender: 'masculino',
    family: 'Oriental',
    concentration: 'Eau de Parfum',
    sizes: [{ ml: 100, price: 290 }],
    notes: {
      top: ['Maçã', 'Canela', 'Lavanda', 'Bergamota'],
      heart: ['Flor de laranjeira', 'Lírio-do-vale'],
      base: ['Baunilha', 'Fava tonka', 'Âmbar', 'Patchouli'],
    },
    longevity: 4,
    projection: 4,
    short: 'Maçã com canela e um fundo de baunilha. Feito para a noite.',
    description:
      'Maçã e canela na abertura, flor de laranjeira no meio e um fundo doce de baunilha e fava tonka. Envolvente, jovem e muito elogiado.',
    occasion: 'Festas, baladas e encontros.',
  },
  {
    slug: 'hawas',
    name: 'Hawas for Him',
    brand: 'Rasasi',
    line: 'arabes',
    gender: 'masculino',
    family: 'Fresco',
    concentration: 'Eau de Parfum',
    sizes: [{ ml: 100, price: 380 }],
    notes: {
      top: ['Maçã', 'Bergamota', 'Limão', 'Canela'],
      heart: ['Ameixa', 'Flor de laranjeira', 'Cardamomo', 'Notas aquáticas'],
      base: ['Âmbar cinzento', 'Almíscar', 'Patchouli', 'Madeira flutuante'],
    },
    longevity: 4,
    projection: 4,
    short: 'Aquático e frutado, fresco até no calor de janeiro.',
    description:
      'Uma brisa de maçã e cítricos com notas aquáticas e um toque de cardamomo. O fundo de âmbar cinzento dá fixação rara para um fresco.',
    occasion: 'Dias quentes, praia e verão.',
    featured: true,
  },
  {
    slug: 'oud-for-glory',
    name: "Bade'e Al Oud Oud for Glory",
    brand: 'Lattafa',
    line: 'arabes',
    gender: 'unissex',
    family: 'Amadeirado',
    concentration: 'Eau de Parfum',
    sizes: [{ ml: 100, price: 300 }],
    notes: {
      top: ['Açafrão', 'Noz-moscada', 'Lavanda'],
      heart: ['Oud', 'Patchouli'],
      base: ['Oud', 'Almíscar', 'Patchouli'],
    },
    longevity: 5,
    projection: 4,
    short: 'Oud e açafrão, escuro e aveludado. Oriente puro.',
    description:
      'Açafrão e lavanda abrem caminho para um oud resinoso e aveludado. Seco, sério e elegante, é a porta de entrada certa para o oud.',
    occasion: 'Noites e estações frias.',
  },
  {
    slug: 'baccarat-rouge',
    name: 'Baccarat Rouge 540',
    brand: 'Maison Francis Kurkdjian',
    line: 'nicho',
    gender: 'unissex',
    family: 'Oriental',
    concentration: 'Eau de Parfum',
    sizes: [
      { ml: 35, price: 1490 },
      { ml: 70, price: 2290 },
    ],
    notes: {
      top: ['Açafrão', 'Jasmim'],
      heart: ['Âmbar cinzento', 'Cedro'],
      base: ['Resina de abeto', 'Âmbar'],
    },
    longevity: 5,
    projection: 5,
    short: 'Açafrão, âmbar e cedro. Ar, açúcar queimado e cristal.',
    description:
      'Açafrão e jasmim sobre um âmbar mineral e luminoso, com cedro e resina de abeto. Etéreo de perto e inconfundível no rastro.',
    occasion: 'Qualquer ocasião em que se queira ser lembrado.',
    featured: true,
  },
  {
    slug: 'aventus',
    name: 'Aventus',
    brand: 'Creed',
    line: 'nicho',
    gender: 'masculino',
    family: 'Amadeirado',
    concentration: 'Eau de Parfum',
    sizes: [
      { ml: 50, price: 1490 },
      { ml: 100, price: 2190 },
    ],
    notes: {
      top: ['Abacaxi', 'Bergamota', 'Groselha-preta', 'Maçã'],
      heart: ['Bétula', 'Patchouli', 'Jasmim', 'Rosa'],
      base: ['Almíscar', 'Musgo de carvalho', 'Âmbar cinzento', 'Baunilha'],
    },
    longevity: 4,
    projection: 4,
    short: 'Abacaxi, bétula defumada e musgo. O clássico moderno.',
    description:
      'Abacaxi e bergamota sobre bétula defumada e musgo de carvalho. Confiante, versátil e reconhecido em qualquer lugar.',
    occasion: 'Trabalho, reuniões e ocasiões importantes.',
  },
  {
    slug: 'sauvage-elixir',
    name: 'Sauvage Elixir',
    brand: 'Dior',
    line: 'nicho',
    gender: 'masculino',
    family: 'Aromático',
    concentration: 'Elixir',
    sizes: [{ ml: 60, price: 1190 }],
    notes: {
      top: ['Toranja', 'Canela', 'Noz-moscada', 'Cardamomo'],
      heart: ['Lavanda'],
      base: ['Alcaçuz', 'Sândalo', 'Âmbar', 'Patchouli', 'Vetiver'],
    },
    longevity: 5,
    projection: 5,
    short: 'Especiarias, lavanda e alcaçuz. Concentrado ao extremo.',
    description:
      'Uma versão densa e especiada: toranja e canela, um coração de lavanda e um fundo de alcaçuz, sândalo e âmbar. Duas borrifadas bastam.',
    occasion: 'Noites e estações frias.',
    isNew: true,
  },
  {
    slug: 'libre',
    name: 'Libre',
    brand: 'Yves Saint Laurent',
    line: 'nicho',
    gender: 'feminino',
    family: 'Floral',
    concentration: 'Eau de Parfum',
    sizes: [
      { ml: 50, price: 690 },
      { ml: 90, price: 890 },
    ],
    notes: {
      top: ['Lavanda', 'Tangerina', 'Groselha-preta', 'Petitgrain'],
      heart: ['Lavanda', 'Flor de laranjeira', 'Jasmim'],
      base: ['Baunilha de Madagascar', 'Almíscar', 'Cedro', 'Âmbar cinzento'],
    },
    longevity: 4,
    projection: 4,
    short: 'Lavanda e flor de laranjeira sobre baunilha. Livre e elegante.',
    description:
      'A frescura da lavanda encontra a sensualidade da flor de laranjeira. A baunilha de Madagascar no fundo deixa tudo mais macio e caloroso.',
    occasion: 'Do escritório ao jantar.',
    featured: true,
  },
  {
    slug: 'tobacco-vanille',
    name: 'Tobacco Vanille',
    brand: 'Tom Ford',
    line: 'nicho',
    gender: 'unissex',
    family: 'Oriental',
    concentration: 'Eau de Parfum',
    sizes: [{ ml: 50, price: 1450 }],
    notes: {
      top: ['Folha de tabaco', 'Especiarias'],
      heart: ['Baunilha', 'Cacau', 'Fava tonka', 'Flor de tabaco'],
      base: ['Frutas secas', 'Madeiras'],
    },
    longevity: 5,
    projection: 4,
    short: 'Folha de tabaco, baunilha e cacau. Um clube inglês em frasco.',
    description:
      'Folha de tabaco e especiarias aquecidas por baunilha, cacau e fava tonka. Rico, cremoso e opulento, com um fundo de frutas secas.',
    occasion: 'Inverno, noites longas e ocasiões formais.',
  },
  {
    slug: 'delina',
    name: 'Delina',
    brand: 'Parfums de Marly',
    line: 'nicho',
    gender: 'feminino',
    family: 'Floral',
    concentration: 'Eau de Parfum',
    sizes: [{ ml: 75, price: 1390 }],
    notes: {
      top: ['Lichia', 'Ruibarbo', 'Bergamota', 'Noz-moscada'],
      heart: ['Rosa turca', 'Peônia', 'Baunilha'],
      base: ['Cashmeran', 'Almíscar', 'Incenso', 'Cedro', 'Vetiver'],
    },
    longevity: 4,
    projection: 3,
    short: 'Rosa turca e lichia. Romântico, fresco e sofisticado.',
    description:
      'Lichia e ruibarbo dão brilho a um buquê de rosa turca e peônia. O fundo de cashmeran e almíscar deixa a pele macia e limpa.',
    occasion: 'Dias de primavera, casamentos e almoços.',
  },
  {
    slug: 'le-male-elixir',
    name: 'Le Male Elixir',
    brand: 'Jean Paul Gaultier',
    line: 'nicho',
    gender: 'masculino',
    family: 'Oriental',
    concentration: 'Parfum',
    sizes: [{ ml: 125, price: 790 }],
    notes: {
      top: ['Lavanda', 'Menta'],
      heart: ['Baunilha', 'Benjoim'],
      base: ['Mel', 'Fava tonka', 'Tabaco'],
    },
    longevity: 5,
    projection: 5,
    short: 'Lavanda, mel e tabaco. Doce, intenso e sedutor.',
    description:
      'A lavanda clássica ganha mel, fava tonka e tabaco. Uma versão mais densa e quente, feita para chamar atenção à noite.',
    occasion: 'Festas e noites de inverno.',
  },
  {
    slug: 'good-girl',
    name: 'Good Girl',
    brand: 'Carolina Herrera',
    line: 'nicho',
    gender: 'feminino',
    family: 'Gourmand',
    concentration: 'Eau de Parfum',
    sizes: [
      { ml: 50, price: 520 },
      { ml: 80, price: 690 },
    ],
    notes: {
      top: ['Amêndoa', 'Café', 'Bergamota', 'Limão'],
      heart: ['Tuberosa', 'Jasmim sambac', 'Flor de laranjeira', 'Rosa'],
      base: ['Fava tonka', 'Cacau', 'Baunilha', 'Praliné', 'Sândalo'],
    },
    longevity: 4,
    projection: 4,
    short: 'Tuberosa, café e cacau. A dualidade em um salto alto.',
    description:
      'Amêndoa e café na saída, tuberosa e jasmim no coração e um fundo de cacau e fava tonka. Luminoso e sombrio ao mesmo tempo.',
    occasion: 'Noites, festas e ocasiões especiais.',
  },
];

export const families: Family[] = ['Oriental', 'Amadeirado', 'Floral', 'Fresco', 'Gourmand', 'Aromático'];

export const genderLabel: Record<Gender, string> = {
  masculino: 'Masculino',
  feminino: 'Feminino',
  unissex: 'Unissex',
};

export const lineLabel: Record<Line, string> = {
  arabes: 'Árabes',
  nicho: 'Nicho e grife',
};

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function minPrice(p: Product) {
  return Math.min(...p.sizes.map((s) => s.price));
}
