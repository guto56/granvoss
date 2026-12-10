// Coleções mostradas na home e usadas como atalho de filtro no catálogo.
export type Collection = {
  id: string;
  title: string;
  description: string;
  cover: string; // slug do produto cuja foto vira capa
  href: string;
};

export const collections: Collection[] = [
  {
    id: 'arabes',
    title: 'Árabes',
    description: 'Oud, âmbar e especiarias, com fixação que atravessa o dia.',
    cover: 'oud-for-glory',
    href: '/catalogo/?c=arabes',
  },
  {
    id: 'nicho',
    title: 'Nicho e grife',
    description: 'As assinaturas das grandes casas de perfumaria.',
    cover: 'baccarat-rouge',
    href: '/catalogo/?c=nicho',
  },
  {
    id: 'masculino',
    title: 'Masculino',
    description: 'Madeiras, tabaco e lavanda, do clássico ao intenso.',
    cover: 'sauvage-elixir',
    href: '/catalogo/?g=masculino',
  },
  {
    id: 'feminino',
    title: 'Feminino',
    description: 'Flores brancas, rosa e baunilha, do delicado ao marcante.',
    cover: 'delina',
    href: '/catalogo/?g=feminino',
  },
  {
    id: 'unissex',
    title: 'Unissex',
    description: 'Perfumes que pertencem a quem usa.',
    cover: 'khamrah',
    href: '/catalogo/?g=unissex',
  },
];
