import { PageId } from '../types';

export type TrackIcon = 'code' | 'spark' | 'chart' | 'compass';

export const solutionsHero = {
  eyebrow: 'Solutions',
  title: 'Four solution tracks, built to remove what is holding your business back',
  subtext:
    'Custom engineering, AI automation, digital growth and strategy. Each track has clear deliverables, a typical start and a way to scope it.',
  primaryCta: 'Start a Conversation',
  secondaryCta: 'Explore the Tracks',
  routerLabel: 'JUMP TO A TRACK',
  tracks: [
    { label: 'Tech and custom software', number: '01', id: 'track-01' },
    { label: 'AI automation', number: '02', id: 'track-02' },
    { label: 'Digital growth', number: '03', id: 'track-03' },
    { label: 'Business consulting', number: '04', id: 'track-04' },
  ],
};

export type OutcomeItem = {
  track: string;
  pill: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const solutionsOutcomes: {
  eyebrow: string;
  title: string;
  subtext: string;
  items: OutcomeItem[];
} = {
  eyebrow: 'What you can expect',
  title: 'Outcomes our solutions deliver',
  subtext: 'Start from the result you want, then see how each track gets you there.',
  items: [
    {
      track: 'Track 01',
      pill: 'Tech and custom software',
      headline: 'Zero technical debt',
      description: 'Clean, maintainable systems that ship faster and cost less to change.',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
      imageAlt: 'Developer workspace with clean code on screen',
    },
    {
      track: 'Track 02',
      pill: 'AI automation',
      headline: 'AI-first operations',
      description: 'Repetitive work handled by AI, so your team can focus on decisions.',
      image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?auto=format&fit=crop&w=1200&q=80',
      imageAlt: 'Abstract AI technology visual',
    },
    {
      track: 'Track 03',
      pill: 'Digital growth',
      headline: 'Predictable lead acquisition',
      description: 'A measurable funnel where you know exactly what brings customers in.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
      imageAlt: 'Analytics dashboard with growth charts',
    },
    {
      track: 'Track 04',
      pill: 'Business consulting',
      headline: 'A clear growth roadmap',
      description: 'Priorities, pricing and a plan you can act on from day one.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
      imageAlt: 'Strategy planning session with roadmap notes',
    },
  ],
};

export type SolutionTrack = {
  id: string;
  number: string;
  label: string;
  title: string;
  description: string;
  gets: string[];
  steps: [string, string, string];
  result: string;
  image: { src: string; alt: string };
  pageId: PageId;
  icon: TrackIcon;
};

export const solutionTracks: SolutionTrack[] = [
  {
    id: 'track-01',
    number: '01',
    label: 'Engineering and platforms',
    title: 'Tech and custom software engineering',
    description:
      'Custom software built around how your business actually runs, from first build to long-term support.',
    gets: [
      'Custom web apps and corporate platforms',
      'eCommerce and CRM systems',
      'AI-led products',
      'API and legacy modernization',
      'Cloud, DevOps and SLA support',
    ],
    steps: ['Audit systems', 'Build and migrate', 'Support and scale'],
    result: '[YOUR RESULT]',
    image: {
      src: '/images/look-studio-ywQGGrC4o2A-unsplash.jpg',
      alt: 'Two colleagues collaborating at laptops in a bright office',
    },
    pageId: 'tech-engineering',
    icon: 'code',
  },
  {
    id: 'track-02',
    number: '02',
    label: 'Automation and AI agents',
    title: 'AI automation and intelligent solutions',
    description:
      'Put repetitive work on autopilot with AI that is safe to roll out and easy to supervise.',
    gets: [
      'Process automation',
      'Web and WhatsApp AI agents',
      'Intelligent document processing',
      'Knowledge search and copilots',
      'Smart reporting and alerts',
    ],
    steps: ['Map workflows', 'Build and test agents', 'Roll out safely'],
    result: '[YOUR RESULT]',
    image: {
      src: '/images/businesswoman-interacting-with-ai-hologram-office.jpg',
      alt: 'Professional reviewing AI technology on a screen in an office',
    },
    pageId: 'ai-automation',
    icon: 'spark',
  },
  {
    id: 'track-03',
    number: '03',
    label: 'Demand and conversion',
    title: 'Digital growth and experience',
    description:
      'Turn attention into pipeline with measurable marketing, a better site experience and clean analytics.',
    gets: [
      'Technical SEO',
      'Performance marketing on Google, LinkedIn and Meta',
      'Conversion rate optimization',
      'GA4 and HubSpot analytics',
      'Reporting and automation',
    ],
    steps: ['Audit the funnel', 'Launch and fix', 'Measure and optimise'],
    result: '[YOUR RESULT]',
    image: {
      src: '/images/capability-growth.jpg',
      alt: 'Marketing analytics dashboard showing growth performance metrics',
    },
    pageId: 'digital-growth',
    icon: 'chart',
  },
  {
    id: 'track-04',
    number: '04',
    label: 'Strategy and roadmaps',
    title: 'Business and growth consulting',
    description:
      'A clear plan before you spend: where to focus, what to price and how to scale.',
    gets: [
      '90-day to annual growth roadmaps',
      'Operational and bottleneck audits',
      'Go-to-market strategy',
      'Pricing strategy',
      'Prioritised action plan',
    ],
    steps: ['Diagnose bottlenecks', 'Build the roadmap', 'Plan the first 90 days'],
    result: '[YOUR RESULT]',
    image: {
      src: '/images/annie-spratt-QckxruozjRg-unsplash.jpg',
      alt: 'Team planning strategy together around a table',
    },
    pageId: 'business-growth-consulting',
    icon: 'compass',
  },
];

export const dividerA = {
  eyebrow: 'Featured project',
  metric: '[X%]',
  metricCaption: '[headline result]',
  title: '[Client name]: [one-line project]',
  story: '[the problem, what you built, and the outcome]',
  linkLabel: 'Read the full case study →',
};

export const dividerB = {
  label: 'Platforms and tools we work with',
  items: ['Google', 'LinkedIn', 'Meta', 'GA4', 'HubSpot', 'WhatsApp'],
};

export const dividerC = {
  quote: '[Client quote about the result, one or two sentences.]',
  attribution: '[Name], [Role], [Company]',
};

export const betterTogether = {
  eyebrow: 'Better together',
  title: 'How the four tracks fit together',
  subtext: 'Start with any track and add others later. This is a common order.',
  items: [
    { track: 'Track 04', name: 'Strategy', description: 'Decide what to build and why' },
    { track: 'Track 01', name: 'Engineering', description: 'Build it right' },
    { track: 'Track 02', name: 'Automation', description: 'Remove manual work' },
    { track: 'Track 03', name: 'Growth', description: 'Bring in demand' },
  ],
};

export const howToStart = {
  eyebrow: 'How to start',
  title: 'Three ways to begin with any track',
  items: [
    {
      number: '01',
      title: '14-day audit and scoping',
      description: 'Clarify tech, funnels or MVPs before committing to a full budget.',
    },
    {
      number: '02',
      title: 'Fixed-scope build',
      description: 'Milestone-driven delivery with clear timelines and a dedicated PM.',
    },
    {
      number: '03',
      title: 'Dedicated team or retainer',
      description: 'Ongoing engineering, AI or growth execution aligned with your team.',
    },
  ],
};

export const solutionsFaq = {
  title: 'Questions about our solutions',
  items: [
    {
      question: 'Can I combine more than one track?',
      answer: 'TODO',
    },
    {
      question: 'How long does a typical project take?',
      answer: 'TODO',
    },
    {
      question: 'Who owns the code and models?',
      answer:
        'You do. All source code, models and workflows belong to your organization from day one.',
    },
    {
      question: 'Who will I work with?',
      answer: 'Senior embedded specialists, with no junior staffing or bait-and-switch.',
    },
  ],
};

export const solutionsCta = {
  eyebrow: 'NEXT STEP',
  title: 'Need help picking the right solution?',
  subtext: 'Share your goals and challenges in a short call with our team.',
  button: 'Book a Discovery Call',
};
