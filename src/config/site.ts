/**
 * Configuração da DUO Personalizados.
 * É aqui que você preenche os contatos. Nada é inventado: enquanto os campos
 * ficarem vazios, os botões avisam que o contato ainda não foi configurado.
 */
export const site = {
  name: 'DUO Personalizados',
  short: 'DUO',
  slogan: '2 corações, 2 objetivos, 1 propósito',
  description:
    'Estampas personalizadas em camisetas, ecobags, bolsas e copos, do seu jeito. Veja as peças que a DUO já estampou e peça a sua pelo WhatsApp. DUO Personalizados, de Yasmin e Gabriel.',
  year: 2026,

  /** PREENCHA: WhatsApp com DDD. Pode ter máscara. Exemplo: '11 91234-5678'. */
  whatsapp: '',

  /** PREENCHA: usuário do Instagram, sem o @. Exemplo: 'duo.personalizados'. */
  instagram: '',

  /** Endereço final do site (para o link de compartilhamento). Exemplo: 'https://www.seudominio.com.br'. */
  url: '',
};

export const products = ['Camiseta', 'Ecobag', 'Bolsa', 'Copo'] as const;

export const sizes = ['P', 'M', 'G', 'GG', 'XG'] as const;

/**
 * Camisetas que a DUO já estampou, na ordem em que aparecem na arara.
 * Para trocar ou acrescentar: coloque a foto (fundo transparente, .webp ou .png)
 * em public/pecas/ e adicione uma linha aqui.
 */
export const shirts: {
  id: string;
  name: string;
  image: string;
  width: number;
  height: number;
  note: string;
  colors: { name: string; hex: string }[];
}[] = [
  {
    id: 'raglan-estrela',
    name: 'Raglan Estrela',
    image: '/pecas/duo-01.webp',
    width: 908,
    height: 1000,
    note: 'Logo DUO e estrela em areia no peito, sobre camiseta café com recortes areia.',
    colors: [
      { name: 'Café', hex: '#4a2c22' },
      { name: 'Areia', hex: '#d8ccbb' },
    ],
  },
  {
    id: 'areia-invertida',
    name: 'Areia Invertida',
    image: '/pecas/duo-02.webp',
    width: 920,
    height: 1000,
    note: 'Estrela e logo DUO em café, sobre camiseta areia com mangas café.',
    colors: [
      { name: 'Areia', hex: '#d8ccbb' },
      { name: 'Café', hex: '#4a2c22' },
    ],
  },
  {
    id: 'ombro-areia',
    name: 'Ombro Areia',
    image: '/pecas/duo-03.webp',
    width: 888,
    height: 1000,
    note: 'Logo DUO em areia no centro do peito, sobre camiseta café com ombros areia.',
    colors: [
      { name: 'Café', hex: '#4a2c22' },
      { name: 'Areia', hex: '#d8ccbb' },
    ],
  },
  {
    id: 'vivo-duplo',
    name: 'Vivo Duplo',
    image: '/pecas/duo-04.webp',
    width: 958,
    height: 1000,
    note: 'Logo DUO em areia no peito, sobre camiseta café com vivo e recortes curvos.',
    colors: [
      { name: 'Café', hex: '#4a2c22' },
      { name: 'Areia', hex: '#d8ccbb' },
    ],
  },
  {
    id: 'onda-lateral',
    name: 'Onda Lateral',
    image: '/pecas/duo-05.webp',
    width: 891,
    height: 1000,
    note: 'Logo DUO em areia no peito, sobre camiseta café com faixas em onda.',
    colors: [
      { name: 'Café', hex: '#4a2c22' },
      { name: 'Areia', hex: '#d8ccbb' },
    ],
  },
];

/** Só dígitos, com 55 na frente. Vazio se não configurado. */
export function whatsappDigits(): string {
  const d = site.whatsapp.replace(/\D/g, '');
  if (!d) return '';
  return d.length <= 11 ? `55${d}` : d;
}

export function instagramUrl(): string {
  const u = site.instagram.replace(/^@/, '').trim();
  return u ? `https://www.instagram.com/${u}/` : '';
}
