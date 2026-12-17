export type PageId =
  | 'home'
  | 'what-we-do-overview'
  | 'business-growth-consulting'
  | 'tech-engineering'
  | 'ai-automation'
  | 'digital-growth'
  | 'solutions'
  | 'blog'
  | 'case-studies'
  | 'about-us'
  | 'careers'
  | 'partners'
  | 'contact'
  | 'terms'
  | 'privacy';

export interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  functional: boolean;
  marketing: boolean;
  authorized: boolean;
  timestamp: string | null;
}

export interface ServicePillar {
  id: string;
  pageId: PageId;
  short: string;
  name: string;
  tagline: string;
  title: string;
  audience: string;
  quote: string;
  summary: string;
  icon: 'code' | 'spark' | 'chart' | 'compass';
  tags: string[];
  services: string[];
  capabilities: { title: string; description: string }[];
  deliverables: string[];
  kpis: { stat: string; label: string }[];
}

export interface BlogPost {
  id: string;
  title: string;
  category: 'AI & Automation' | 'Tech & Engineering' | 'Digital Growth' | 'Strategy & Consulting';
  readTime: string;
  date: string;
  author: { name: string; role: string; avatar: string };
  excerpt: string;
  content: string[];
  takeaways: string[];
  image: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  service: string;
  impactMetrics: { stat: string; label: string }[];
  challenge: string;
  solution: string;
  outcome: string;
  quote: { text: string; author: string; role: string };
}

export interface CareerRole {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
}

export interface PartnerTier {
  category: string;
  description: string;
  partners: { name: string; tag: string; description: string }[];
}
