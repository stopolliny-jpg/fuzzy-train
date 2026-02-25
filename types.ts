
export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isSubscribed: boolean;
  avatar?: string;
}

export interface RouteStep {
  id: string;
  title: string;
  description: string;
  checklist: string[];
}

export interface RouteChannel {
  id: string;
  slug: string;
  title: string;
  category: 'Marketplaces' | 'Ecommerce' | 'Social Commerce' | 'Afiliados' | 'Serviços' | 'Conteúdo' | 'SaaS/IA';
  level: 'Iniciante' | 'Intermediário' | 'Avançado';
  timeEstimate: string;
  requirements: string[];
  iconSlug: string; // For SimpleIcons
  customIcon?: string; // For fallback SVGs
  steps: RouteStep[];
}

export interface UserProject {
  id: string;
  title: string;
  routeId: string;
  status: 'active' | 'completed' | 'paused';
  progress: number;
  createdAt: string;
}

export interface AffiliateLink {
  id: number;
  user_id: string;
  platform: string;
  title: string;
  destination_url: string;
  short_code: string;
  created_at: string;
  clicks?: number;
}

export interface UserMetric {
  id: number;
  user_id: string;
  date: string;
  visits: number;
  clicks: number;
  leads: number;
  sales: number;
}

export interface UserAction {
  date: string;
  count: number;
}

export interface AffiliateEarning {
  id: number;
  user_id: string;
  date: string;
  platform: string;
  amount_brl: number;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  period: string;
  popular?: boolean;
}
