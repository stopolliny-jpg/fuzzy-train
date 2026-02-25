import { RouteChannel, Plan } from './types';

export const PLANS: Plan[] = [
  { id: 'monthly', name: 'Mensal', price: 97.20, period: 'mês' },
  { id: 'quarterly', name: 'Trimestral', price: 147.20, period: '3 meses', popular: true },
  { id: 'lifetime', name: 'Vitalício', price: 247.20, period: 'único' },
];

export const FAQ_ITEMS = [
  { q: "O Longevità garante ganhos?", a: "Não. Somos uma plataforma de execução. O resultado depende inteiramente da sua dedicação ao seguir as rotas e ferramentas." },
  { q: "Preciso ter experiência prévia?", a: "Temos rotas para todos os níveis, do iniciante ao avançado em cada categoria." },
  { q: "O acesso é imediato?", a: "Sim, assim que o pagamento é confirmado, todas as ferramentas e rotas são liberadas." },
  { q: "Quais são as formas de pagamento?", a: "Cartão de crédito, PIX e boleto bancário via checkout seguro." },
  { q: "Posso cancelar minha assinatura?", a: "Sim, você pode cancelar a qualquer momento diretamente nas configurações." },
  { q: "Como funciona o suporte?", a: "Oferecemos suporte via chat interno e e-mail para todos os assinantes." },
  { q: "O que é uma 'Rota'?", a: "É um guia passo a passo estruturado para executar um modelo de negócio específico (ex: Vender na Shopee)." },
  { q: "As ferramentas de IA são pagas à parte?", a: "Não, o acesso às ferramentas de otimização está incluso em todos os planos." },
  { q: "É necessário investir dinheiro nas rotas?", a: "Algumas rotas exigem investimento zero, outras podem precisar de verba para anúncios ou estoque." },
  { q: "Posso acessar pelo celular?", a: "Sim, a plataforma é totalmente responsiva e funciona como um PWA." },
  { q: "Existe garantia de reembolso?", a: "Sim, oferecemos a garantia legal de 7 dias para arrependimento." },
  { q: "Como são atualizadas as rotas?", a: "Nossa equipe revisa as etapas mensalmente para garantir que os métodos continuem funcionando." }
];

export const REVIEWS = [
  { name: 'Usuário Alfa', role: 'Vendedor Shopee', label: 'EXEMPLO', rating: 5, text: 'A checklist me poupou tempo e parou de virar bagunça. Agora eu sei exatamente o próximo passo na minha loja.' },
  { name: 'Freelancer Beta', role: 'Social Media', label: 'EXEMPLO', rating: 5, text: 'O gerador de anúncio ajudou a organizar título e descrição num padrão profissional — sem promessas mágicas.' },
  { name: 'Admin Gama', role: 'E-commerce', label: 'EXEMPLO', rating: 4, text: 'A calculadora de preço clareou margem e taxa. Ficou muito mais fácil comparar cenários de venda.' },
];

export const ROUTES_DATA: RouteChannel[] = [
  // Marketplaces
  {
    id: 'm-shopee',
    slug: 'shopee',
    title: 'Shopee',
    category: 'Marketplaces',
    level: 'Iniciante',
    timeEstimate: '2h/dia',
    requirements: ['CPF ou CNPJ', 'Smartphone', 'Conta Bancária'],
    iconSlug: 'shopee',
    steps: [
      { id: 's1', title: 'Abertura de Conta', description: 'Configure seu perfil de vendedor e vincule sua conta bancária.', checklist: ['Criar conta', 'Validar documentos', 'Vincular banco'] },
      { id: 's2', title: 'Mineração de Produtos', description: 'Encontre produtos com alta demanda e baixa concorrência.', checklist: ['Pesquisa de tendências', 'Análise de margem', 'Fornecedores nacionais'] }
    ]
  },
  {
    id: 'm-ml',
    slug: 'mercadolivre',
    title: 'Mercado Livre',
    category: 'Marketplaces',
    level: 'Iniciante',
    timeEstimate: '3h/dia',
    requirements: ['CPF ou CNPJ', 'Impressora', 'Estoque inicial (opcional)'],
    iconSlug: 'mercadolivre',
    steps: [
        { id: 'ml1', title: 'Reputação Inicial', description: 'As primeiras 10 vendas para ativar o termômetro.', checklist: ['Anúncios básicos', 'Estratégia de preço agressivo', 'Envio rápido'] }
    ]
  },
  {
    id: 'm-amazon',
    slug: 'amazon',
    title: 'Amazon',
    category: 'Marketplaces',
    level: 'Intermediário',
    timeEstimate: '2h/dia',
    requirements: ['CNPJ recomendado', 'Familiaridade com planilhas'],
    iconSlug: 'amazon',
    steps: []
  },
  { id: 'm-ali', slug: 'aliexpress', title: 'AliExpress', category: 'Marketplaces', level: 'Intermediário', timeEstimate: '2h/dia', requirements: [], iconSlug: 'aliexpress', steps: [] },
  { id: 'm-magalu', slug: 'magalu', title: 'Magalu', category: 'Marketplaces', level: 'Iniciante', timeEstimate: '2h/dia', requirements: [], iconSlug: 'magalu', steps: [] },
  { id: 'm-olx', slug: 'olx', title: 'OLX', category: 'Marketplaces', level: 'Iniciante', timeEstimate: '1h/dia', requirements: [], iconSlug: 'olx', steps: [] },
  { id: 'm-enjoei', slug: 'enjoei', title: 'Enjoei', category: 'Marketplaces', level: 'Iniciante', timeEstimate: '1h/dia', requirements: [], iconSlug: 'enjoei', steps: [] },
  
  // Ecommerce
  { id: 'e-shopify', slug: 'shopify', title: 'Shopify', category: 'Ecommerce', level: 'Avançado', timeEstimate: '4h/dia', requirements: ['Verba para anúncios'], iconSlug: 'shopify', steps: [] },
  { id: 'e-woo', slug: 'woocommerce', title: 'WooCommerce', category: 'Ecommerce', level: 'Avançado', timeEstimate: '4h/dia', requirements: ['Hospedagem', 'Domínio'], iconSlug: 'woocommerce', steps: [] },
  { id: 'e-nuvem', slug: 'nuvemshop', title: 'Nuvemshop', category: 'Ecommerce', level: 'Intermediário', timeEstimate: '3h/dia', requirements: [], iconSlug: 'nuvemshop', steps: [] },

  // Social
  { id: 's-insta', slug: 'instagram', title: 'Instagram Business', category: 'Social Commerce', level: 'Intermediário', timeEstimate: '3h/dia', requirements: [], iconSlug: 'instagram', steps: [] },
  { id: 's-tiktok', slug: 'tiktok', title: 'TikTok Shop', category: 'Social Commerce', level: 'Intermediário', timeEstimate: '3h/dia', requirements: [], iconSlug: 'tiktok', steps: [] },
  { id: 's-whatsapp', slug: 'whatsapp', title: 'WhatsApp Business', category: 'Social Commerce', level: 'Iniciante', timeEstimate: '2h/dia', requirements: [], iconSlug: 'whatsapp', steps: [] },

  // Afiliados
  { id: 'a-hot', slug: 'hotmart', title: 'Hotmart', category: 'Afiliados', level: 'Iniciante', timeEstimate: '2h/dia', requirements: [], iconSlug: 'hotmart', steps: [] },
  { id: 'a-eduzz', slug: 'eduzz', title: 'Eduzz', category: 'Afiliados', level: 'Iniciante', timeEstimate: '2h/dia', requirements: [], iconSlug: 'eduzz', steps: [] },
  { id: 'a-mon', slug: 'monetizze', title: 'Monetizze', category: 'Afiliados', level: 'Iniciante', timeEstimate: '2h/dia', requirements: [], iconSlug: 'monetizze', steps: [] },

  // Freelance
  { id: 'f-fiverr', slug: 'fiverr', title: 'Fiverr', category: 'Serviços', level: 'Iniciante', timeEstimate: '3h/dia', requirements: ['Habilidade técnica', 'Inglês básico'], iconSlug: 'fiverr', steps: [] },
  { id: 'f-upwork', slug: 'upwork', title: 'Upwork', category: 'Serviços', level: 'Avançado', timeEstimate: '3h/dia', requirements: ['Inglês fluente'], iconSlug: 'upwork', steps: [] },
  { id: 'f-workana', slug: 'workana', title: 'Workana', category: 'Serviços', level: 'Intermediário', timeEstimate: '3h/dia', requirements: [], iconSlug: 'workana', steps: [] },
  { id: 'f-local', slug: 'servicos-locais', title: 'Serviços Locais', category: 'Serviços', level: 'Iniciante', timeEstimate: 'Variável', requirements: [], iconSlug: 'google', steps: [] },

  // SaaS / IA
  { id: 's-msaas', slug: 'microsaas', title: 'Criar MicroSaaS', category: 'SaaS/IA', level: 'Avançado', timeEstimate: '5h/dia', requirements: ['Lógica de programação', 'Lovable/Vercel'], iconSlug: 'vercel', steps: [] },
  { id: 's-ai-tool', slug: 'ai-automation', title: 'Automação IA', category: 'SaaS/IA', level: 'Intermediário', timeEstimate: '3h/dia', requirements: ['Make/Zapier'], iconSlug: 'zapier', steps: [] },
  { id: 's-stripe', slug: 'stripe', title: 'Pagamentos Stripe', category: 'SaaS/IA', level: 'Avançado', timeEstimate: '1h/dia', requirements: [], iconSlug: 'stripe', steps: [] },
];


export type LessonItem = {
  id: string;
  track: 'MicroSaaS' | 'Marketplace' | 'Afiliado' | 'Serviço' | 'Tráfego';
  title: string;
  description: string;
  level: 'Iniciante' | 'Intermediário' | 'Avançado';
  minutes: number;
  youtubeId: string;
};

export const LESSON_CATALOG: Record<LessonItem['track'], LessonItem[]> = {
  MicroSaaS: [
    { id: 'ms-idea', track: 'MicroSaaS', title: 'Como validar uma ideia de SaaS antes de construir', description: 'Validação prática: problema, ICP e prova de demanda.', level: 'Iniciante', minutes: 14, youtubeId: 'O_1G9fZyu0g' },
    { id: 'ms-mvp', track: 'MicroSaaS', title: 'Como criar um MVP de MicroSaaS usando No-Code', description: 'Estruture um MVP funcional e evite excesso de features.', level: 'Iniciante', minutes: 22, youtubeId: '2UZdw3iuPKE' },
    { id: 'ms-customers', track: 'MicroSaaS', title: 'Como conseguir os primeiros clientes para o seu SaaS', description: 'Canais de aquisição e abordagem inicial para vender.', level: 'Intermediário', minutes: 18, youtubeId: 'JgFGGYXgdOg' },
    { id: 'ms-landing', track: 'MicroSaaS', title: 'Landing page para SaaS que converte', description: 'Como montar headline, oferta, CTA e prova.', level: 'Iniciante', minutes: 16, youtubeId: 'Lnfnwhkin54' },
  ],
  Marketplace: [
    { id: 'shopee-sell', track: 'Marketplace', title: 'Como vender na Shopee do zero (passo a passo)', description: 'Cadastro, primeiros anúncios e boas práticas.', level: 'Iniciante', minutes: 25, youtubeId: 'gd0fWoN_C8Y' },
    { id: 'shopee-ads', track: 'Marketplace', title: 'Shopee Ads: como anunciar e escalar', description: 'Campanhas, segmentação e otimização.', level: 'Intermediário', minutes: 20, youtubeId: 'SYO5HfS6wHo' },
    { id: 'ml-sell', track: 'Marketplace', title: 'Como vender no Mercado Livre do zero', description: 'Configuração, reputação e primeiras vendas.', level: 'Iniciante', minutes: 18, youtubeId: 'XMVy6ZRMHnM' },
    { id: 'ml-ads', track: 'Marketplace', title: 'Mercado Ads: guia de campanhas', description: 'Estratégia de anúncios dentro do Mercado Livre.', level: 'Intermediário', minutes: 19, youtubeId: '6xevI7puhK8' },
    { id: 'ml-listing', track: 'Marketplace', title: 'Como anunciar produto no Mercado Livre (passo a passo)', description: 'Cadastro de produto, fotos e atributos.', level: 'Iniciante', minutes: 16, youtubeId: 'Cmm33xIXpE0' },
  ],
  Afiliado: [
    { id: 'shopee-aff', track: 'Afiliado', title: 'Shopee Afiliados: como funciona e como vender', description: 'Cadastro, link, comissões e estratégias.', level: 'Iniciante', minutes: 17, youtubeId: 'eF0oMSv2ty4' },
  ],
  Serviço: [],
  'Tráfego': [],
};

