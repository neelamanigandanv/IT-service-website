export type PageId =
  | 'home'
  | 'what-we-do-overview'
  | 'business-growth-consulting'
  | 'business-growth-case-study'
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
  | 'privacy'
  | 'cookies';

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

export type BlogCategory =
  | 'Business Growth & Consulting'
  | 'Tech & Engineering'
  | 'AI Automation & Intelligent Solutions'
  | 'Digital Growth & Experience';

export type BlockType =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'quote'; text: string; by?: string }
  | { type: 'images'; items: { src: string; alt: string }[] };

export interface PostSection {
  id: string;
  heading: string;
  blocks: BlockType[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  metaDescription: string;
  category: BlogCategory;
  readTime: string;
  date: string; // ISO date
  image: string;
  imageAlt: string;
  author: { name: string; bio: string };
  intro: string;
  sections: PostSection[];
  takeaways: string[];
  cta: { text: string; button: string };
  sidebarNote?: string;
  talkLinkLabel?: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  service: string;
  impactMetrics: { stat: string; label: string }[];
  challenge: string;
  approach: string;
  solution: string;
  outcome: string;
  techStack: string[];
  quote: { text: string; author: string; role: string };
  detailHeroImage?: string;
  detailHeroImageAlt?: string;
  detailIntro?: string;
  overviewParagraphs?: string[];
  overviewSideParagraphs?: string[];
  overviewImage?: string;
  overviewImageAlt?: string;
  challengeIntro?: string;
  challengePoints?: { title: string; text: string }[];
  solutionIntro?: string;
  solutionSteps?: { title: string; text: string }[];
  solutionExtra?: string[];
  solutionImage?: string;
  solutionImageAlt?: string;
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
