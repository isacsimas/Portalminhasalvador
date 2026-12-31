export const WHATSAPP_NUMBER = '5571984879243';

export const WHATSAPP_DEFAULT_MESSAGE =
  'Olá! Quero saber como anunciar no Portal Minha Salvador.';

export const WHATSAPP_DEFAULT_URL =
  'https://wa.me/5571984879243?text=Ol%C3%A1!%20Quero%20saber%20como%20anunciar%20no%20Portal%20Minha%20Salvador.';

export const WHATSAPP_DOUBTS_MESSAGE =
  'Olá! Tenho uma dúvida sobre o Portal Minha Salvador e gostaria de falar com a equipe.';

export const WHATSAPP_DOUBTS_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_DOUBTS_MESSAGE
)}`;

export const WHATSAPP_BRAND_CTA_MESSAGE =
  'Olá! Acessei o site do Portal Minha Salvador, conheci as modalidades de divulgação e tenho interesse em contratar um espaço para minha marca.';

export const WHATSAPP_BRAND_CTA_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_BRAND_CTA_MESSAGE
)}`;

export const INSTAGRAM_URL =
  'https://www.instagram.com/portal.minha.salvador/';

export const PORTAL_LOGO_SRC = '/assets/logo-portal-minha-salvador.png';
export const PORTAL_WORDMARK_SRC = '/assets/logo-wordmark-white.png?v=2';

export function buildPlanWhatsAppUrl(
  planName: string,
  duration: string,
  price: string
): string {
  const message = `Olá! Tenho interesse em contratar o ${planName} (${duration} — por ${price}) no Portal Minha Salvador. Pode me passar os próximos passos?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface NavItem {
  label: string;
  href: string;
  highlight?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Nosso Diferencial', href: '#sobre' },
  { label: 'Métricas', href: '#resultados' },
  { label: 'Regiões', href: '#regioes' },
  { label: 'Condições de Pagamento', href: '#pagamento' },
];

export const FOOTER_NAV_ITEMS: NavItem[] = [
  { label: 'Nosso Diferencial', href: '#sobre' },
  { label: 'Métricas', href: '#resultados' },
  { label: 'Regiões', href: '#regioes' },
  { label: 'Condições de Pagamento', href: '#pagamento' },
  { label: 'Planos', href: '#planos' },
  { label: 'Contato', href: '#contato' },
];

export interface StatItem {
  id: string;
  prefix?: string;
  value: number;
  label: string;
  detail: string;
}

export const PORTAL_STATS: StatItem[] = [
  {
    id: 'followers',
    prefix: '+',
    value: 1900,
    label: 'seguidores que constroem nossa comunidade',
    detail:
      'Uma base que já nos acompanha, cresce todos os dias e pode conhecer a sua marca.',
  },
  {
    id: 'views-30d',
    value: 292155,
    label: 'visualizações registradas em um único mês',
    detail:
      'Prova do alcance já conquistado, ativo hoje e pronto para impulsionar suas próximas campanhas.',
  },
  {
    id: 'interactions-30d',
    value: 16419,
    label: 'interações geradas em ciclo mensal',
    detail:
      'Um público que já reage, compartilha hoje e transforma atenção em resultado para o seu negócio.',
  },
  {
    id: 'reel-views',
    value: 46640,
    label: 'visualizações em Reportagem, Matéria e Publicidade',
    detail:
      'O poder de um conteúdo que já gerou impacto, engaja agora e projeta sua marca mais longe.',
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  duration: string;
  materials: string;
  stories: string;
  fidelity: string;
  originalPrice: string;
  price: string;
  priceCents: string;
  discountText: string;
  dailyCost: string;
  popular?: boolean;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'plano-1',
    name: 'Plano 1',
    duration: '15 dias',
    materials: 'Até 5 materiais de divulgação',
    stories: '1 story por dia',
    fidelity: 'Sem fidelidade',
    originalPrice: 'R$ 60,00',
    price: 'R$40',
    priceCents: '40,00',
    discountText: '-33% no plano',
    dailyCost: '≈ R$ 2,67 por dia de divulgação',
  },
  {
    id: 'plano-2',
    name: 'Plano 2',
    duration: '20 dias',
    materials: 'Até 5 materiais de divulgação',
    stories: '1 story por dia',
    fidelity: 'Sem fidelidade',
    originalPrice: 'R$ 70,00',
    price: 'R$45',
    priceCents: '45,00',
    discountText: '-36% no plano',
    dailyCost: '≈ R$ 2,25 por dia de divulgação',
  },
  {
    id: 'plano-3',
    name: 'Plano 3',
    duration: '30 dias',
    materials: 'Até 10 materiais de divulgação',
    stories: '1 a 2 stories por dia',
    fidelity: 'Sem fidelidade',
    originalPrice: 'R$ 80,00',
    price: 'R$55',
    priceCents: '55,00',
    discountText: '-31% no plano',
    dailyCost: '≈ R$ 1,83 por dia de divulgação',
    popular: true,
  },
  {
    id: 'plano-4',
    name: 'Plano 4',
    duration: '30 dias',
    materials: 'Até 15 materiais de divulgação',
    stories: '1 a 2 stories por dia',
    fidelity: 'Sem fidelidade',
    originalPrice: 'R$ 95,00',
    price: 'R$65',
    priceCents: '65,00',
    discountText: '-32% no plano',
    dailyCost: '≈ R$ 2,17 por dia de divulgação',
  },
];

export function buildCustomWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface SeasonalPlan {
  id: string;
  duration: string;
  materials: string;
  storiesPerDay: string;
  originalPrice: string;
  price: string;
  discountText: string;
}

export const SEASONAL_VALIDITY = '15/12/2026';
export const SEASONAL_DESCRIPTION =
  'Os materiais serão publicados nos Stories do Portal Minha Salvador de forma rotativa, durante o período previamente definido para cada campanha, evento ou ação comercial. As publicações serão organizadas conforme a vigência de cada divulgação, garantindo a circulação dos materiais ao longo do período contratado.';

export const SEASONAL_PLANS: SeasonalPlan[] = [
  {
    id: 'sazonal-3',
    duration: '3 Dias',
    materials: 'Até 5',
    storiesPerDay: '1 a 2',
    originalPrice: 'R$ 15,00',
    price: 'R$ 10,00',
    discountText: '-33%',
  },
  {
    id: 'sazonal-5',
    duration: '5 Dias',
    materials: 'Até 5',
    storiesPerDay: '1 a 2',
    originalPrice: 'R$ 18,00',
    price: 'R$ 12,00',
    discountText: '-33%',
  },
  {
    id: 'sazonal-7',
    duration: '7 Dias',
    materials: 'Até 5',
    storiesPerDay: '1 a 2',
    originalPrice: 'R$ 20,00',
    price: 'R$ 15,00',
    discountText: '-25%',
  },
];

export interface RepostPlan {
  id: string;
  stories: string;
  repost: string;
  duration: string;
  originalPrice: string;
  price: string;
  discountText: string;
}

export const REPOST_VALIDITY = '15/12/2026';
export const REPOST_DESCRIPTION =
  'O cliente envia o card ou vídeo para divulgação direta nos Stories, incluindo repostagens de conteúdos já publicados no Instagram, como Reels e prévias. Ideal para shows, bandas e eventos.';
export const REPOST_NOTE =
  'Período de até 7 dias, com possibilidade de dias adicionais mediante taxa extra.';

export const REPOST_PLANS: RepostPlan[] = [
  {
    id: 'repost-1',
    stories: '1',
    repost: '1',
    duration: 'Até 7 dias',
    originalPrice: 'R$ 35,00',
    price: 'R$ 23,00',
    discountText: '-34%',
  },
  {
    id: 'repost-2',
    stories: '2',
    repost: '2',
    duration: 'Até 7 dias',
    originalPrice: 'R$ 38,00',
    price: 'R$ 25,00',
    discountText: '-34%',
  },
  {
    id: 'repost-5',
    stories: 'Até 5',
    repost: 'Até 5',
    duration: 'Até 7 dias',
    originalPrice: 'R$ 45,00',
    price: 'R$ 30,00',
    discountText: '-33%',
  },
];

export interface SingleStoryPlan {
  id: string;
  stories: string;
  duration: string;
  originalPrice: string;
  price: string;
  discountText: string;
}

export const SINGLE_STORY_VALIDITY = '15/12/2026';
export const SINGLE_STORY_DESCRIPTION =
  'Publicação individual nos Stories do Portal Minha Salvador. Cada publicação permanece disponível por 24 horas, podendo o parceiro contratar novas divulgações sempre que desejar, sem compromisso de recorrência mensal.';

export const SINGLE_STORY_PLANS: SingleStoryPlan[] = [
  {
    id: 'avulsa-1',
    stories: '1',
    duration: '24H',
    originalPrice: 'R$ 15,00',
    price: 'R$ 13,00',
    discountText: '-13%',
  },
  {
    id: 'avulsa-2',
    stories: '2',
    duration: '24H',
    originalPrice: 'R$ 18,00',
    price: 'R$ 15,00',
    discountText: '-17%',
  },
  {
    id: 'avulsa-3',
    stories: '3',
    duration: '24H',
    originalPrice: 'R$ 25,00',
    price: 'R$ 20,00',
    discountText: '-20%',
  },
  {
    id: 'avulsa-5',
    stories: 'Até 5',
    duration: '24H',
    originalPrice: 'R$ 30,00',
    price: 'R$ 25,00',
    discountText: '-17%',
  },
];

export interface DepositTier {
  id: string;
  fromValue: string;
  depositValue: string;
}

export const DEPOSIT_VALIDITY = '09/12/2026';
export const DEPOSIT_TITLE =
  'Tabela de sinal · Reportagem, Matéria e Publicidade';
export const DEPOSIT_DESCRIPTION =
  'Os valores de Reportagem, Matéria e Publicidade são a partir de R$ 460,00, com valor final definido conforme o escopo da produção. O sinal garante a reserva da agenda, deslocamento da equipe e despesas operacionais.';
export const DEPOSIT_OBSERVATION =
  'O restante do pagamento é feito depois de receber o material. Alterações no material que sejam fora do escopo podem ser cobradas adicionais.';

export interface ReportagemAction {
  id: string;
  label: string;
  whatsappMessage: string;
}

export const REPORTAGEM_ACTIONS: ReportagemAction[] = [
  {
    id: 'acao-reportagem',
    label: 'Reportagem',
    whatsappMessage:
      'Olá! Tenho interesse em contratar uma Reportagem no Portal Minha Salvador. Gostaria de alinhar o escopo da produção e o valor (a partir de R$ 460,00).',
  },
  {
    id: 'acao-materia',
    label: 'Matéria',
    whatsappMessage:
      'Olá! Tenho interesse em contratar uma Matéria no Portal Minha Salvador. Gostaria de alinhar o escopo da produção e o valor (a partir de R$ 460,00).',
  },
  {
    id: 'acao-publicidade',
    label: 'Publicidade',
    whatsappMessage:
      'Olá! Tenho interesse em contratar uma Publicidade no Portal Minha Salvador. Gostaria de alinhar o escopo da produção e o valor (a partir de R$ 460,00).',
  },
];

export const DEPOSIT_TIERS: DepositTier[] = [
  { id: 'sinal-460', fromValue: 'R$ 460,00', depositValue: 'R$ 290,00' },
  { id: 'sinal-500', fromValue: 'R$ 500,00', depositValue: 'R$ 310,00' },
  { id: 'sinal-550', fromValue: 'R$ 550,00', depositValue: 'R$ 340,00' },
  { id: 'sinal-600', fromValue: 'R$ 600,00', depositValue: 'R$ 360,00' },
  { id: 'sinal-650', fromValue: 'R$ 650,00', depositValue: 'R$ 380,00' },
];

export interface DivulgationModality {
  id: string;
  number: string;
  title: string;
  description: string;
  actionLabel: string;
  targetTab?: 'mensal' | 'avulsa' | 'sazonais' | 'repost' | 'humanizado' | 'collab' | 'sinal';
  whatsappMessage?: string;
}

export const DIVULGATION_MODALITIES: DivulgationModality[] = [
  {
    id: 'mod-stories',
    number: '01',
    title: 'Stories',
    description:
      'Divulgações pontuais, sazonais e recorrentes e, repostagem: sejam fotos, vídeos, links, entre outros.',
    actionLabel: 'Ver planos de Stories',
    targetTab: 'avulsa',
  },
  {
    id: 'mod-reportagem',
    number: '02',
    title: 'Reportagem, Matéria e Publicidade',
    description:
      'Voltado ao Reels/Feed, com collab permanente (quando aplicável), sujeito a identidade visual do Portal Minha Salvador.',
    actionLabel: 'Ver tabela de sinal',
    targetTab: 'sinal',
  },
  {
    id: 'mod-humanizado',
    number: '03',
    title: 'Stories Humanizado',
    description:
      'Divulgação de forma humanizada nos Stories: recebidos, menção, entre outros.',
    actionLabel: 'Ver valor (R$ 80,00)',
    targetTab: 'humanizado',
  },
  {
    id: 'mod-permutas',
    number: '04',
    title: 'Permutas: Recebidos/Divulgação no @',
    description: 'Trocas de serviços sem a necessidade de dinheiro.',
    actionLabel: 'Propor permuta no WhatsApp',
    whatsappMessage:
      'Olá! Tenho interesse em conversar sobre Permutas (Recebidos/Divulgação no @) no Portal Minha Salvador.',
  },
  {
    id: 'mod-collabs',
    number: '05',
    title: 'Collabs',
    description:
      'Podem ser cobrados valores ou não, sujeito a identidade visual do Portal Minha Salvador, quando aplicável.',
    actionLabel: 'Ver tabela de Collabs',
    targetTab: 'collab',
  },
];

export const HUMANIZED_STORIES = {
  title: 'Stories Humanizado',
  subtitle: 'Divulgação humanizada nos Stories',
  price: 'R$ 80,00',
  priceCents: '80,00',
  description:
    'Divulgação de forma humanizada nos Stories: recebidos, menção, entre outros.',
  highlights: [
    'Apresentação natural e próxima do público de Salvador',
    'Recebidos, menção ou destaque de produto/serviço',
    'Alinhamento direto pelo WhatsApp antes da publicação',
  ],
};

export interface CollabPlan {
  id: string;
  type: string;
  duration: string;
  quantity: string;
  location: string;
  originalPrice: string;
  price: string;
  discountText: string;
}

export const COLLAB_VALIDITY = '28/12/2026';
export const COLLAB_DESCRIPTIONS = [
  'O cliente poderá enviar o vídeo pronto ou convidar o Portal Minha Salvador para uma colaboração. A legenda poderá ser elaborada pelo cliente ou pela nossa equipe, mediante alinhamento prévio. A capa deverá seguir a identidade visual do portal. Não serão aceitos vídeos produzidos por IA nessa modalidade em alguns casos.',
  'As collabs poderão ser gratuitas ou pagas, conforme a finalidade, o contexto e o interesse comercial da publicação. Normalmente, quando destinadas à divulgação de marcas, empresas, produtos ou serviços, serão cobradas, mediante alinhamento prévio. Collabs realizadas em entrevistas, eventos ou coberturas editoriais poderão seguir outros critérios.',
  'Após a publicação, a remoção da collab não dará direito a reembolso ou estorno do valor pago.',
];

export const COLLAB_PLANS: CollabPlan[] = [
  {
    id: 'collab-1',
    type: 'Collab',
    duration: 'Permanente',
    quantity: '1',
    location: 'Reels/Feed',
    originalPrice: 'R$ 150,00',
    price: 'R$ 100,00',
    discountText: '-33%',
  },
  {
    id: 'collab-2',
    type: 'Collab',
    duration: 'Permanente',
    quantity: '2',
    location: 'Reels/Feed',
    originalPrice: 'R$ 200,00',
    price: 'R$ 120,00',
    discountText: '-40%',
  },
  {
    id: 'collab-3',
    type: 'Collab',
    duration: 'Permanente',
    quantity: '3',
    location: 'Reels/Feed',
    originalPrice: 'R$ 250,00',
    price: 'R$ 150,00',
    discountText: '-40%',
  },
];

export interface PaymentMethod {
  id: string;
  title: string;
  description: string;
}

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'pay-cash',
    title: 'Dinheiro em espécie',
    description: 'Pagamento presencial, quando aplicável ao serviço.',
  },
  {
    id: 'pay-pix',
    title: 'Pix',
    description: 'Transferência rápida e prática.',
  },
  {
    id: 'pay-card',
    title: 'Cartão físico ou virtual',
    description: 'Em até 12x, com juros da operadora.',
  },
  {
    id: 'pay-combo',
    title: 'Pagamento combinado',
    description: 'Parte em dinheiro, Pix e/ou cartão.',
  },
];

export const PAYMENT_IMPORTANT_NOTES = [
  'Como somos um portal de comunicação e atendemos diferentes regiões, com serviços presenciais e online, a forma de pagamento é definida caso a caso, conforme o objetivo e os custos operacionais.',
  'Por isso, alguns serviços podem ser exclusivamente em Pix, outros somente no cartão, e outros podem combinar modalidades, como Pix + dinheiro.',
  'As opções acima são as condições que oferecemos. A modalidade válida é a combinada no fechamento do seu serviço.',
];

export function buildNeighborhoodWhatsAppUrl(neighborhood: string): string {
  const message = `Olá! Acessei o site do Portal Minha Salvador e quero fazer uma divulgação ou saber mais sobre atendimento no bairro ${neighborhood}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const SALVADOR_NEIGHBORHOODS: string[] = [
  'Águas Claras',
  'Alto do Cabrito',
  'Amaralina',
  'Armação',
  'Barbalho',
  'Barra',
  'Barris',
  'Boca do Rio',
  'Brotas',
  'Cabula',
  "Caixa d'Água",
  'Cajazeiras',
  'Caminho das Árvores',
  'Campinas de Pirajá',
  'Canabrava',
  'Canela',
  'Centro Histórico',
  'Chame-Chame',
  'Comércio',
  'Costa Azul',
  'Dois de Julho',
  'Engenho Velho de Brotas',
  'Fazenda Coutos',
  'Fazenda Grande do Retiro',
  'Federação',
  'Garcia',
  'Graça',
  'Horto Florestal',
  'IAPI',
  'Ilha Amarela',
  'Imbuí',
  'Itacaranha',
  'Itaigara',
  'Itapuã',
  'Jardim Apipema',
  'Lapinha',
  'Liberdade',
  'Lobato',
  'Marechal Rondon',
  'Matatu',
  'Mussurunga',
  'Nazaré',
  'Nova Brasília',
  'Ondina',
  'Palestina',
  'Paripe',
  'Patamares',
  'Pau da Lima',
  'Periperi',
  'Pernambués',
  'Pero Vaz',
  'Piatã',
  'Pirajá',
  'Pituba',
  'Plataforma',
  'Praia do Flamengo',
  'Rio Sena',
  'Rio Vermelho',
  'Santo Antônio',
  'São Caetano',
  'São Cristóvão',
  'São Marcos',
  'São Tomé de Paripe',
  'Saúde',
  'Stella Maris',
  'Sussuarana',
  'Tancredo Neves',
  'Tororó',
  'Trobogy',
  'Valéria',
  'Vitória',
].sort((a, b) => a.localeCompare(b, 'pt-BR'));
