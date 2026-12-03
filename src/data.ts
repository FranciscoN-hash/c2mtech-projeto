// Número mantido só com dígitos (código do país + DDD + número).
// wa.me exige esse formato: sem +, espaços, parênteses ou hífen.
export const WHATSAPP_NUMBER = '5531973515365';

export function whatsappLink(message: string) {
  const numeroSanitizado = WHATSAPP_NUMBER.replace(/\D/g, '');
  return `https://wa.me/${numeroSanitizado}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: 'Soluções', href: '#solucoes' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Depoimentos', href: '#depoimentos' },
];

export const MARQUEE_ITEMS = [
  '★★★★★',
  'Sites Institucionais',
  'Landing Pages',
  'E-commerce',
  'React',
  'Three.js',
  'Automação com IA',
  'SEO Técnico',
  'Performance 95+',
];

export const PROBLEMS = [
  {
    title: 'Site lento',
    description: 'Clientes desistem antes mesmo da página carregar por completo.',
  },
  {
    title: 'Design amador',
    description: 'A primeira impressão afasta quem já estava pronto para comprar.',
  },
  {
    title: 'Não aparece no Google',
    description: 'Sua empresa existe, mas é invisível para quem está pesquisando.',
  },
  {
    title: 'Não converte',
    description: 'Muitas visitas, poucos contatos — o site não conduz ninguém à ação.',
  },
  {
    title: 'Sem manutenção',
    description: 'Depois de pronto, o site fica desatualizado e ninguém cuida dele.',
  },
];

export const SOLUTIONS = [
  {
    title: 'Sites Institucionais',
    description: 'Presença profissional que transmite autoridade desde o primeiro clique.',
    icon: 'Globe',
  },
  {
    title: 'Landing Pages de Alta Conversão',
    description: 'Páginas focadas em transformar visitantes em clientes reais.',
    icon: 'Target',
  },
  {
    title: 'Sistemas Sob Medida',
    description: 'Ferramentas internas que automatizam processos do seu negócio.',
    icon: 'Cpu',
  },
  {
    title: 'E-commerce',
    description: 'Lojas virtuais rápidas, seguras e prontas para escalar vendas.',
    icon: 'ShoppingBag',
  },
  {
    title: 'SEO Técnico',
    description: 'Estrutura pensada para o Google encontrar e recomendar seu site.',
    icon: 'Search',
  },
  {
    title: 'Manutenção Contínua',
    description: 'Atualizações, segurança e suporte real depois da entrega.',
    icon: 'ShieldCheck',
  },
];

// Antryon - Identificacao: dados centralizados de conteudo e configuracoes.
export interface ProjetoPortfolio {
  id: number;
  title: string;
  category: string;
  description: string;
  tags: string[];
  mockupUrl: string;
}

// Fonte única do portfólio — Portfolio.tsx consome este array.
// (antes havia uma cópia duplicada e divergente direto no componente)
export const PORTFOLIO: ProjetoPortfolio[] = [
  {
    id: 1,
    title: 'Clínica Odontológica Sorriso+',
    category: 'Health & Medical',
    description:
      'Plataforma médica com ecossistema de agendamento em tempo real sincronizado e otimização de conversão via WhatsApp.',
    tags: ['React', 'UI/UX', 'API Integration'],
    mockupUrl: '/img/img1.jpg',
  },
  {
    id: 2,
    title: "Jhon's Lanches",
    category: 'E-Commerce / Delivery',
    description:
      'Cardápio digital progressivo integrado com gerenciador de pedidos automatizado e infraestrutura serverless de alta velocidade.',
    tags: ['Next.js', 'Tailwind', 'Live Cart'],
    mockupUrl: '/img/img2.jpg',
  },
  {
    id: 3,
    title: 'Baberflow Barbershop',
    category: 'Beleza & Estética',
    description:
      'Plataforma completa para barbearia premium, com agendamento online, catálogo de produtos e painel de gestão com métricas de faturamento em tempo real.',
    tags: ['React', 'Dashboard', 'Agendamento'],
    mockupUrl: '/img/img3.jpg',
  },
];

export const STATS = [
  { value: 100, suffix: '+', label: 'Projetos entregues' },
  { value: 98, suffix: '%', label: 'Satisfação dos clientes' },
  { value: 24, suffix: 'h', label: 'Suporte prioritário' },
  { value: 5, suffix: '★', label: 'Avaliação média' },
];

export const TESTIMONIALS = [
  {
    name: 'Marcelo Andrade',
    role: 'JHON\'S LANCHES — Sorocaba/SP',
    quote:
      'Depois do site novo, os pedidos pelo WhatsApp praticamente dobraram. Ficou com a cara do negócio.',
    rating: 5,
  },
  {
    name: 'Dra. Fernanda Lima',
    role: 'Clínica Sorriso+',
    quote:
      'Finalmente um site que passa confiança antes mesmo do paciente entrar em contato.',
    rating: 5,
  },
  {
    name: 'Rodrigo Souza',
    role: 'Studio Barber Club',
    quote: 'Rápido, bonito e fácil de atualizar. Exatamente o que eu precisava.',
    rating: 5,
  },
];

export const FOUNDER = {
  name: 'Antryon',
  bio:
    'Nascemos para resolver um problema simples: pequenas e médias empresas não deveriam ter que escolher entre um site bonito e um site que vende. Unimos engenharia de software, design e estratégia de conversão em um único processo — pensado para negócios que querem crescer de verdade na internet.',
};
