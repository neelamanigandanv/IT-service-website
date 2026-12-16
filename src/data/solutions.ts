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
    title: 'Tech and custom\nsoftware engineering',
    description:
      'Custom software built around how your business actually runs, from first build to long-term support.',
    gets: [
      'Built around your workflows. We design platforms, products, and internal tools that match how your team actually operates day to day.',
      'Engineered to scale with confidence. Clean architecture and reliable integrations keep performance strong as your business and users grow.',
      'Supported well beyond launch. From migration to ongoing improvements, we stay close so your systems keep delivering value over time.',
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
    title: 'AI automation and\nintelligent solutions',
    description:
      'Put repetitive work on autopilot with AI that is safe to roll out and easy to supervise.',
    gets: [
      'Automate the work that slows teams down. We turn repetitive manual processes into reliable workflows that run consistently in the background.',
      'AI that fits real operations. From agents to copilots, we build practical solutions your team can trust, supervise, and adopt with ease.',
      'Roll out safely and improve fast. Every automation is tested, monitored, and refined so it delivers measurable impact without disruption.',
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
    title: 'Digital growth and\nexperience design',
    description:
      'Turn attention into pipeline with measurable marketing, a better site experience and clean analytics.',
    gets: [
      'Turn traffic into qualified demand. We connect SEO, campaigns, and landing experiences to attract the right audience and generate better leads.',
      'Make every step easier to convert. Clear messaging, smarter journeys, and focused optimization help more visitors take meaningful action.',
      'Measure what matters and improve it. Clean analytics and reporting show what is working, so growth decisions are based on real data.',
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
    title: 'Business and\ngrowth consulting',
    description:
      'A clear plan before you spend: where to focus, what to price and how to scale.',
    gets: [
      'Clarity on where to focus next. We assess your goals, bottlenecks, and opportunities to define the moves that matter most right now.',
      'A roadmap your team can act on. You get practical priorities, timelines, and decision points that turn strategy into confident execution.',
      'Direction that supports real growth. From pricing to go-to-market, we align plans with your capacity so progress is sustainable.',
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
  linkLabel: 'Read the full case study â†’',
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
    {
      number: '01',
      track: 'Track 04',
      trackId: 'track-04',
      icon: 'compass' as const,
      name: 'Strategy',
      description:
        'Define clear growth priorities, validate unit economics, and map a practical 90-day execution roadmap.',
    },
    {
      number: '02',
      track: 'Track 01',
      trackId: 'track-01',
      icon: 'code' as const,
      name: 'Engineering',
      description:
        'Build scalable web platforms, APIs, and internal business systems engineered for speed and long-term reliability.',
    },
    {
      number: '03',
      track: 'Track 02',
      trackId: 'track-02',
      icon: 'spark' as const,
      name: 'Automation',
      description:
        'Eliminate manual data entry and repetitive handoffs with audited AI workflows, copilots, and smart alerts.',
    },
    {
      number: '04',
      track: 'Track 03',
      trackId: 'track-03',
      icon: 'chart' as const,
      name: 'Growth',
      description:
        'Turn qualified traffic into measurable pipeline through technical SEO, conversion optimization, and CRM attribution.',
    },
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
  title: 'Frequently asked questions',
  subtitle: 'Explore answers to the most common questions from our trusted partners and clients.',
  items: [
    {
      question: 'Can I combine more than one track?',
      answer:
        "Yes. Most clients start with one track and add others as their needs grow. We'll scope a combined plan with you.",
    },
    {
      question: 'How long does a typical project take?',
      answer:
        'Typical projects run 6-12 weeks depending on scope, with a working first milestone in the first 2-3 weeks.',
    },
    {
      question: 'Who owns the code and models?',
      answer:
        'You do. All code, models and related assets created for your project are transferred to you at delivery.',
    },
    {
      question: 'Who will I work with?',
      answer:
        "You'll work with a dedicated project lead plus the engineers and specialists for your track, with a single point of contact throughout.",
    },
  ],
};

export const solutionsCta = {
  eyebrow: 'NEXT STEP',
  title: 'Need help picking the right solution?',
  subtext: 'Share your goals and challenges in a short call with our team.',
  button: 'Book a Discovery Call',
};
