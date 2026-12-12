import { useState, useEffect, useRef } from 'react';

import { PageId, CookiePreferences } from './types';

import { Icon } from './components/icons';

import { Navbar } from './components/Navbar';

import { Footer } from './components/Footer';

import { CookieBanner } from './components/CookieBanner';

import { blogPosts } from './data/content';



// Pages

import { WhatWeDoOverview } from './pages/WhatWeDoOverview';

import { BusinessGrowthPage } from './pages/BusinessGrowthPage';

import { TechEngineeringPage } from './pages/TechEngineeringPage';

import { AiAutomationPage } from './pages/AiAutomationPage';

import { DigitalGrowthPage } from './pages/DigitalGrowthPage';

import { SolutionsPage } from './pages/SolutionsPage';

import { BlogPage } from './pages/BlogPage';

import { CaseStudiesPage } from './pages/CaseStudiesPage';

import { AboutUsPage } from './pages/AboutUsPage';

import { CareersPage } from './pages/CareersPage';

import { PartnersPage } from './pages/PartnersPage';

import { ContactPage } from './pages/ContactPage';

import { LegalPage } from './pages/LegalPage';

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;




const pillarIcons = [

  ({ serviceIndex, className }: { serviceIndex: number; className?: string }) => {

    const icons = ['code','globe','chart'] as const;

    return <Icon name={icons[serviceIndex] || 'code'} className={className} />;

  },

  ({ serviceIndex, className }: { serviceIndex: number; className?: string }) => {

    const icons = ['spark','code','chart'] as const;

    return <Icon name={icons[serviceIndex] || 'spark'} className={className} />;

  },

  ({ serviceIndex, className }: { serviceIndex: number; className?: string }) => {

    const icons = ['chart','globe','target'] as const;

    return <Icon name={icons[serviceIndex] || 'chart'} className={className} />;

  },

  ({ serviceIndex, className }: { serviceIndex: number; className?: string }) => {

    const icons = ['compass','search','chart'] as const;

    return <Icon name={icons[serviceIndex] || 'compass'} className={className} />;

  },

];

const pillars = [

  {

    id: 'engineering',

    pageId: 'tech-engineering' as PageId,

    icon: 'code' as const,

    short: 'Engineering',

    title: 'Modernize & Scale Digital Platforms',

    audience: 'CTOs, VPs of Engineering',

    quote: 'We need to build, modernize, or scale custom software.',

    name: 'Tech & Engineering',

    link: 'Tech & Engineering',

    image: publicAsset('/images/capability-engineering.jpg'),

    summary:

      'Digital foundations that move your business forward. From customer-facing platforms to the systems behind them, engineered for performance and long-term scale.',

    tags: ['Web Apps', 'Custom Software', 'CRM Engineering', 'Cloud & DevOps'],

    services: [

      'Web Apps & Custom Software',

      'Corporate Websites & Digital Platforms',

      'eCommerce & Marketplace Platforms',

      'CRM & Business System Engineering',

      'AI-Led Engineering Products',

      'API Integrations & System Modernization',

      'Cloud, DevOps & SLA Support',

    ],

  },

  {

    id: 'ai',

    pageId: 'ai-automation' as PageId,

    icon: 'spark' as const,

    short: 'Automation',

    title: 'Automate Operations with AI',

    audience: 'COOs, Operations Leaders',

    quote: 'We want to eliminate manual work with AI and automation.',

    name: 'AI Automation & Intelligent Solutions',

    link: 'AI & Intelligent Solutions',

    image: publicAsset('/images/capability-ai.jpg'),

    summary:

      'Less repetitive work. More room to move. Practical AI that connects your people, knowledge, and operations, with a safe, considered path to adoption.',

    tags: ['AI Agents', 'Document Processing', 'Internal Copilots', 'Chatbots'],

    services: [

      'End-to-End Workflow & Process Automation',

      'AI Agents & Support Assistants',

      'Intelligent Document & Data Processing',

      'AI Knowledge Search & Internal Copilots',

      'Automated Reporting & Smart Alerts',

      'AI Readiness & Safe Rollout',

    ],

  },

  {

    id: 'growth',

    pageId: 'digital-growth' as PageId,

    icon: 'chart' as const,

    short: 'Growth',

    title: 'Demand, Conversion & ROI',

    audience: 'CMOs, Marketing VPs',

    quote: 'We need more qualified leads, higher conversion, and stronger ROAS.',

    name: 'Digital Growth & Experience',

    link: 'Digital Growth & Experience',

    image: publicAsset('/images/capability-growth.jpg'),

    summary:

      'Make every touchpoint work harder. Connect acquisition, experience, and attribution to turn attention into measurable business growth.',

    tags: ['SEO', 'Paid Media', 'CRO', 'GA4 & HubSpot'],

    services: [

      'SEO',

      'Performance Marketing (Paid Acquisition)',

      'CRO',

      'Landing Page & Funnel Optimization',

      'Analytics, CRM & Marketing Automation (GA4 & HubSpot)',

      'Conversion Copywriting & Attribution',

    ],

  },

  {

    id: 'strategy',

    pageId: 'business-growth-consulting' as PageId,

    icon: 'compass' as const,

    short: 'Strategy',

    title: 'Strategy, Audits & Roadmaps',

    audience: 'Founders, CEOs',

    quote: 'We need strategic direction, tech audits, or GTM roadmaps.',

    name: 'Business Growth & Consulting',

    link: 'Business & Growth Consulting',

    image: publicAsset('/images/capability-strategy.jpg'),

    summary:

      'A clearer view of what comes next. Align your growth ambitions, operational realities, and investment decisions around a practical roadmap.',

    tags: ['Scaling Roadmaps', 'Bottleneck Audits', 'Build-vs-Buy'],

    services: [

      'Growth Strategy & Scaling Roadmaps',

      'Business & Operational Bottleneck Audits',

      'Go-To-Market (GTM) & Pricing Strategy',

      'Unit Economics & Advisory Check-Ins',

    ],

  },

];



const benefits = [

  ['code', 'Zero Technical Debt', '99.99% uptime, sub-second speed'],

  ['spark', 'AI-First Operations', 'Custom agents & workflows'],

  ['chart', 'Predictable Lead Acquisition', 'Funnels, GA4 & CRM attribution'],

] as const;



const engagements = [

  {

    title: 'Defined Scope & Fast Clarity',

    services: ['Strategic Audits & Scoping', 'Project-Based Delivery'],

    text: 'Find clarity with a 14-day audit and scoping engagement, or take a defined brief through a milestone-based build.',

    detail: 'Clear deliverables. Defined milestones. Confident decisions.',

    action: 'Scope Your Engagement',

    value: 'Defined scope',

  },

  {

    title: 'Ongoing & Embedded Partnership',

    services: ['Dedicated Teams', 'Growth & Engineering Retainers'],

    text: 'Bring embedded specialists into your team, with monthly retainers and a priority SLA that keeps your business moving.',

    detail: 'Flexible capacity. Shared ownership. Continuous momentum.',

    action: 'Build Ongoing Capacity',

    value: 'Ongoing partnership',

  },

  {

    title: 'Outcome-Based Delivery',

    services: ['Performance-Linked Milestones', 'KPI & ROI-Focused Execution'],

    text: 'Tie delivery to measurable business outcomes with clear targets, shared accountability, and transparent progress tracking.',

    detail: 'Defined targets. Shared accountability. Measurable impact.',

    action: 'Plan Outcome-Based Work',

    value: 'Outcome based',

  },

];



const steps = [

  [

    'Define Goals and Requirements',

    'We start with the right questions. Align on your business goals, users, constraints, and what success actually looks like.',

    'A shared brief & success criteria',

  ],

  [

    'Plan Architecture and Scope',

    'Turn ambition into a practical blueprint. Prioritize the work, map the architecture, and define the delivery milestones.',

    'A scoped roadmap & technical blueprint',

  ],

  [

    'Build and Integrate in Sprints',

    'Make progress visible. Build, connect, and refine in focused sprints with regular demos and transparent collaboration.',

    'Working increments & connected systems',

  ],

  [

    'Test, Launch, and Support',

    'Sweat the details before launch. Validate quality, performance, and reliability, then stay close as your business grows.',

    'A confident launch & ongoing support',

  ],

];



const lowerWorkCards = [
  {
    title: 'AI, learning, and the next chapter',
    description:
      'Explore thoughtful perspectives on how intelligent tools can support learning, research, and everyday work.',
    image: publicAsset('/images/blog-ai-book.png'),
    imageAlt: 'Robot hands holding an open book',
    pageId: 'blog' as const,
  },
  {
    title: 'AI partnership in practice',
    description:
      'See how robotics and human expertise can work together to solve complex operational challenges.',
    image: publicAsset('/images/case-study-ai-partnership.jpg'),
    imageAlt: 'Business professional collaborating with a humanoid robot',
    pageId: 'case-studies' as const,
  },
];



const stories = [

  {

    name: 'Daniel Brooks',

    role: 'CTO, Northstar Freight',

    category: 'ENGINEERING WITH CLARITY',

    heading: 'Engineering built around our business',

    image: publicAsset('/images/client-daniel-brooks.png'),

    imageAlt: 'Daniel Brooks, a client in a dark business suit',

    quote:

      'The difference was having strategy and engineering at the same table. We had a clear plan, visible progress, and a team that understood how our business actually works.',

  },

  {

    name: 'Rahul Kumar',

    role: 'VP of Marketing, MetricPulse Cloud',

    category: 'GROWTH, CONNECTED',

    heading: 'Growth with a clearer direction',

    image: publicAsset('/images/capability-strategy.jpg'),

    imageAlt: 'A team collaborating around a project plan',

    quote:

      'Growth stopped feeling like a collection of disconnected channels. Bringing the experience, analytics, and CRM together gave us a much clearer view of what to do next.',

  },

];



const container = 'mx-auto w-full max-w-[1320px] px-6 lg:px-12';

const heroContainer = 'mx-auto w-full max-w-none px-[66px] py-[66px] lg:px-[82px] lg:py-[82px]';

const focus =

  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4';

const button = `inline-flex min-h-12 items-center justify-center gap-4 rounded-lg px-6 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_#173b3812] ${focus}`;

const primary = `${button} bg-accent text-white hover:bg-[#006969]`;

const secondary = `${button} border border-[#bfcbbd] bg-ivory text-ink hover:border-accent hover:bg-sage`;

const field =

  'mt-2 min-h-12 w-full rounded-xl border border-[#d4dace] bg-ivory px-3.5 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/15';

const heading =

  'font-heading text-[32px] font-semibold leading-[1.16] tracking-[-1.2px] md:text-[42px]';



const sectionCopy = {

  priorities: {

    eyebrow: 'SOLUTIONS BY PRIORITY',

    title: 'Start With Your Most Pressing Priority Today',

    subtitle:

      'Pick the outcome that matches what you need to solve right now so you can jump straight to the right track without sifting through every service.',

  },

  capabilities: {

    eyebrow: 'CORE SERVICES',

    title: 'Practical Capabilities Across Every Stage of Growth',

    subtitle:

      'From custom platforms and automated workflows to demand capture and scaling roadmaps, each pillar brings together focused services designed to work together cleanly.',

  },

  engagement: {

    eyebrow: 'ENGAGEMENT MODELS',

    title: 'Flexible Ways to Partner Based on Your Stage and Pace',

    subtitle:

      'Start with a focused audit for clear priorities or choose fixed-scope project delivery, embedded specialists, or an ongoing retainer.',

  },

  process: {

    eyebrow: 'HOW WE WORK',

    title: 'A Clear Path From Requirements to Launch',

    subtitle:

      'We keep things clear and steady from day one so you always know what we are doing, what comes next, and how work is moving.',

  },

  work: {

    eyebrow: 'FEATURED WORK',

    title: 'Case Studies',

    subtitle:

      'Explore practical case studies and ideas across engineering, AI, and digital growth.',

  },

  stories: {

    eyebrow: 'CLIENT STORIES',

    title: 'Trusted by Teams Scaling Software, Automation, and Growth',

    subtitle:

      'Straightforward feedback from leaders who partnered with us to build reliable systems, automate daily workflows, and grow revenue.',

  },

};



function Eyebrow({

  children,

  dark = false,

  line = true,

  sparkles = false,

  bright = false,

  large = false,

}: {

  children: React.ReactNode;

  dark?: boolean;

  line?: boolean;

  sparkles?: boolean;

  bright?: boolean;

  large?: boolean;

}) {

  return (

    <p

      className={`flex items-center gap-2.5 font-semibold tracking-[0.13em] ${large ? 'text-sm' : 'text-xs'

        } ${bright ? 'text-[#9bd4cb]' : dark ? 'text-sand' : 'text-accent'

        }`}

    >

      {sparkles && <span aria-hidden="true">✦</span>}

      {line && <span className={`h-1.5 w-5 rounded-full ${bright ? 'bg-[#9bd4cb]' : dark ? 'bg-sand' : 'bg-accent'}`} />}

      {children}

      {sparkles && <span aria-hidden="true">✦</span>}

    </p>

  );

}



function SectionIntro({

  section,

  dark = false,

  bright = false,

  centered = false,

  showSubtitle = true,

}: {

  section: keyof typeof sectionCopy;

  dark?: boolean;

  bright?: boolean;

  centered?: boolean;

  showSubtitle?: boolean;

}) {

  const copy = sectionCopy[section];

  return (

    <div className={centered ? 'mx-auto max-w-[780px] text-center' : ''}>

      <div className={centered ? 'flex justify-center' : ''}>

        <Eyebrow dark={dark} bright={bright}>{copy.eyebrow}</Eyebrow>

      </div>

      <h2 className={`${heading} mt-4 ${centered ? '' : 'max-w-[720px]'} ${dark ? 'text-white' : 'text-ink'}`}>{copy.title}</h2>

      {showSubtitle && (
        <p
          className={`mt-5 text-sm leading-7 ${centered ? 'mx-auto max-w-[650px]' : 'max-w-[590px]'
            } ${dark ? 'text-[#c9d9cf]' : 'text-muted'}`}
        >
          {copy.subtitle}
        </p>
      )}

    </div>

  );

}

function SolutionsByPrioritySection({ onNavigate }: { onNavigate: (page: PageId) => void }) {

  const items = pillars.map((p) => {

    const descriptions: Record<string, string> = {

      engineering: 'Digital foundations that move your business forward, built for performance and scale.',

      ai: 'Less repetitive work, more room to move, with practical AI built into your workflows.',

      growth: 'Make every touchpoint work harder and turn traffic into measurable revenue.',

      strategy: 'A clearer view of what comes next across growth, operations and technology.',

    };

    const images: Record<string, string> = {

      engineering: publicAsset('/images/priority-section-card1.jpeg'),

      ai: publicAsset('/images/priority-section-card2.jpeg'),

      growth: publicAsset('/images/priority-section-card3.jpeg'),

      strategy: publicAsset('/images/priority-section-card4.jpeg'),

    };

    return { ...p, description: descriptions[p.id], image: images[p.id] };

  });



  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [visible, setVisible] = useState<boolean[]>(() => items.map(() => false));



  useEffect(() => {

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce) {

      setVisible(items.map(() => true));

      return;

    }

    const obs = new IntersectionObserver(

      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            const idx = Number((entry.target as HTMLElement).dataset.index);

            setVisible((prev) => {

              if (prev[idx]) return prev;

              const next = [...prev];

              next[idx] = true;

              return next;

            });

            obs.unobserve(entry.target);

          }

        });

      },

      { threshold: 0.15 }

    );

    cardRefs.current.forEach((el) => el && obs.observe(el));

    return () => obs.disconnect();

  }, [items.length]);



  return (

    <section id="priorities" className="scroll-mt-24 bg-white py-20 lg:py-25">

      <div className="mx-auto w-full max-w-[1280px] px-6">

        <div className="max-w-[640px]" style={{ marginBottom: '40px' }}>

          <p className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.13em] text-accent">

            <span className="h-1.5 w-5 rounded-full bg-accent" />

            SOLUTIONS BY PRIORITY

          </p>

          <h2 className="mt-4 font-heading text-[32px] font-semibold leading-[1.16] tracking-[-1.2px] text-ink md:text-[42px]">

            Start With Your Most Pressing <span className="text-accent">Priority Today</span>

          </h2>

        </div>



        <div className="flex gap-3 overflow-x-auto [scroll-snap-type:x_mandatory] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden min-[640px]:grid min-[640px]:grid-cols-2 min-[640px]:gap-4 min-[640px]:overflow-visible lg:grid-cols-4">

          {items.map((p, i) => (

            <div

              key={p.id}

              ref={(el) => { cardRefs.current[i] = el; }}

              data-index={i}

              className="h-full min-w-0 flex-[0_0_82%] [scroll-snap-align:start] min-[640px]:flex-none"

              style={{

                opacity: visible[i] ? 1 : 0,

                transform: visible[i] ? 'translateY(0)' : 'translateY(24px)',

                transition: 'opacity 600ms ease-out, transform 600ms ease-out',

                transitionDelay: visible[i] ? `${i * 100}ms` : '0ms',

              }}

            >

              <article

                onClick={() => onNavigate(p.pageId)}

                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onNavigate(p.pageId); } }}

                role="link"

                tabIndex={0}

                className={`group flex h-full min-h-[480px] cursor-pointer flex-col rounded-[8px] border border-[#DCE7DE] bg-[#F1F5EF] p-[18px] motion-safe:transition-[transform,border-color,background-color] motion-safe:duration-[250ms] motion-safe:ease-[ease] motion-safe:hover:-translate-y-1 motion-safe:hover:border-accent motion-safe:hover:bg-accent ${focus}`}

              >

                <div className="relative aspect-square w-full overflow-hidden rounded-[8px]">

                  <img

                    src={p.image}

                    alt={p.title}

                    loading="lazy"

                    className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-[400ms] motion-safe:ease-[ease] motion-safe:group-hover:scale-[1.04]"

                  />

                </div>



                <div className="flex flex-1 flex-col px-1">

                  <h3 className="mt-6 font-heading text-[20px] font-medium leading-[1.3] tracking-[-0.01em] text-[#111111] transition-colors group-hover:text-white">

                    {p.title}

                  </h3>

                  <p className="mt-2 text-[15px] font-normal leading-[1.5] text-[#6B6B6B] transition-colors group-hover:text-white/90 [display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical] overflow-hidden">

                    {p.description}

                  </p>

                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[16px] font-medium text-accent transition-colors group-hover:text-white">

                    Explore {p.short}

                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-[250ms] motion-safe:ease-[ease] motion-safe:group-hover:translate-x-1" aria-hidden="true">

                      <path d="m9 18 6-6-6-6" />

                    </svg>

                  </span>

                </div>

              </article>

            </div>

          ))}

        </div>

      </div>

    </section>

  );

}



function SystemCanvas({ onExplore }: { onExplore: (pageId: PageId) => void }) {

  const [selected, setSelected] = useState(0);

  const current = pillars[selected];

  return (

    <div className="relative min-w-0">

      <div className="overflow-hidden rounded-[24px] border border-[#496d61] bg-ink text-ivory shadow-[0_24px_60px_-25px_#173b3860]">

        <div className="flex items-center justify-between border-b border-white/15 px-5 py-4 md:px-7">

          <p className="text-xs font-medium tracking-widest text-[#c8d9ce]">

            THE CONNECTED ADVANTAGE

          </p>

          <span className="flex items-center gap-1.5 text-xs text-sand">

            <span className="h-1.5 w-1.5 rounded-full bg-sand" />

            One system

          </span>

        </div>

        <div

          className="relative flex h-[300px] items-center justify-center overflow-hidden md:h-[330px]"

          aria-hidden="true"

        >

          <div className="absolute inset-0 bg-[linear-gradient(#ffffff08_1px,transparent_1px),linear-gradient(90deg,#ffffff08_1px,transparent_1px)] bg-size-[32px_32px]" />

          <div

            className="relative h-50 w-50"

            style={{ transform: 'rotateX(52deg) rotateZ(-36deg)', transformStyle: 'preserve-3d' }}

          >

            {[0, 1, 2].map((layer) => (

              <div

                key={layer}

                className={`absolute inset-0 rounded-2xl border ${layer === 2

                  ? 'border-[#cfb486] bg-sand shadow-[15px_20px_0_#a58d68]'

                  : 'border-[#739c88] bg-[#285a50]'

                  }`}

                style={{

                  transform: `translateZ(${layer * 32}px)`,

                  top: -layer * 12,

                  left: layer * 12,

                }}

              >

                <div className="absolute inset-4 rounded-lg border border-ink/20" />

                {layer === 2 && (

                  <span className="absolute inset-0 flex items-center justify-center font-heading text-[85px] font-semibold tracking-[-12px] text-ink">

                    n/

                  </span>

                )}

              </div>

            ))}

          </div>

          <div className="absolute bottom-7 left-6 flex items-center gap-2 text-xs text-[#cadccf]">

            <span className="h-px w-8 bg-[#92ad98]" />

            Connected by design.

          </div>

          <span className="absolute right-6 top-6 font-mono text-xs text-[#cadccf]">N / 04</span>

        </div>

        <div className="grid grid-cols-4 border-y border-white/15">

          {pillars.map((p, i) => (

            <button

              key={p.id}

              aria-pressed={selected === i}

              onClick={() => setSelected(i)}

              className={`flex min-h-16 min-w-0 flex-col items-center justify-center gap-2 border-r border-white/15 px-1 py-3 text-xs transition-colors last:border-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white ${selected === i ? 'bg-accent text-white' : 'text-[#cbdcd2] hover:bg-[#2a554b]'

                }`}

            >

              <Icon name={p.icon} className="h-4 w-4" />

              {p.short}

            </button>

          ))}

        </div>

        <div

          className="flex min-h-24 items-center justify-between gap-3 px-5 py-5 md:px-7"

          aria-live="polite"

        >

          <div>

            <p className="text-xs text-[#c9d9ce]">0{selected + 1} / YOUR NEXT ADVANTAGE</p>

            <p className="mt-2 font-heading text-lg font-medium">{current.title}</p>

          </div>

          <button

            onClick={() => onExplore(current.pageId)}

            aria-label={`Explore ${current.name}`}

            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#86a694] text-sand transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"

          >

            <Icon name="arrow" className="-rotate-45" />

          </button>

        </div>

      </div>

    </div>

  );

}



function EngagementModelsSection({

  onBookCall,

  onSelect,

}: {

  onBookCall: () => void;

  onSelect: (value: string) => void;

}) {

  const panelRef = useRef<HTMLDivElement | null>(null);

  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const [panelSeen, setPanelSeen] = useState(false);

  const [cardsSeen, setCardsSeen] = useState<boolean[]>(() => engagements.map(() => false));

  const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;



  useEffect(() => {

    if (reduceMotion) {

      setPanelSeen(true);

      setCardsSeen(engagements.map(() => true));

      return;

    }

    const obs = new IntersectionObserver(

      (entries) => {

        entries.forEach((entry) => {

          if (!entry.isIntersecting) return;

          if (entry.target === panelRef.current) {

            setPanelSeen(true);

            obs.unobserve(entry.target);

            return;

          }

          const idx = Number((entry.target as HTMLElement).dataset.engIndex);

          if (!Number.isNaN(idx)) {

            setCardsSeen((prev) => {

              if (prev[idx]) return prev;

              const next = [...prev];

              next[idx] = true;

              return next;

            });

            obs.unobserve(entry.target);

          }

        });

      },

      { threshold: 0.18 }

    );

    if (panelRef.current) obs.observe(panelRef.current);

    cardRefs.current.forEach((el) => el && obs.observe(el));

    return () => obs.disconnect();

  }, [reduceMotion]);



  return (

    <section id="engagement" className="scroll-mt-24 bg-[#202725] py-20 lg:py-25">

      <div className={container}>

        <SectionIntro section="engagement" dark bright centered showSubtitle={false} />

        <div className="mt-12">

          <div

            ref={panelRef}

            className="relative"

            style={{ opacity: reduceMotion ? 1 : panelSeen ? 1 : 0, transition: reduceMotion ? 'none' : 'opacity 700ms ease-out' }}

          >

            <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(600px circle at 50% 0%, rgba(120,220,210,0.14), transparent 60%)' }} />

            <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">

              {engagements.map((item, i) => {

                const seen = cardsSeen[i];

                return (

                  <article

                    key={item.value}

                    ref={(el) => { cardRefs.current[i] = el; }}

                    data-eng-index={i}

                    className="group/card flex h-full min-w-0 flex-col rounded-[8px] bg-white p-[14px] transition-[background-color,transform,box-shadow] duration-300 ease-[ease] hover:-translate-y-[6px] hover:shadow-[0_20px_50px_rgba(0,0,0,0.18)] sm:p-5"
                    style={{
                      opacity: reduceMotion ? 1 : seen ? 1 : 0,
                      transform: reduceMotion ? 'none' : seen ? 'translateY(0)' : 'translateY(30px)',
                      transitionProperty: reduceMotion ? 'background-color, transform, box-shadow, border-color' : 'background-color, opacity, transform, box-shadow, border-color',
                      transitionDuration: reduceMotion ? '300ms' : '300ms, 700ms, 700ms, 300ms, 300ms',
                      transitionTimingFunction: 'ease, ease, ease-out, ease, ease',

                      transitionDelay: reduceMotion ? '0ms' : seen ? `${i * 120}ms` : '0ms',

                    }}

                  >

                    <div className="relative h-[200px] overflow-hidden rounded-[12px] bg-[#132b2a]" style={{ backgroundImage: 'radial-gradient(circle at 50% 40%, rgba(45,212,191,0.16), transparent 65%)' }}>

                      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-60" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)', backgroundSize: '18px 18px' }} />

                      <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-[58px] h-px bg-gradient-to-r from-transparent via-[rgba(94,234,212,0.28)] to-transparent" />

                      <div aria-hidden="true" className="pointer-events-none absolute inset-x-10 bottom-[44px] h-px bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.10)] to-transparent" />

                      <div aria-hidden="true" className="pointer-events-none absolute inset-0 transition-shadow duration-300 group-hover/card:shadow-[inset_0_0_80px_rgba(0,128,128,0.08)]" />



                      {i === 0 && (

                        <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">

                          <div className="relative flex items-center justify-center">

                            <span className="absolute h-[168px] w-[168px] rounded-full border border-[rgba(0,128,128,0.10)]" style={{ animation: reduceMotion ? 'none' : 'engRingPulse 3s ease-in-out infinite' }} />

                            <span className="absolute h-[168px] w-[168px] rounded-full" style={{ animation: reduceMotion ? 'none' : 'engOrbit 6s linear infinite' }}>

                              <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-[#70f0dc] shadow-[0_0_12px_rgba(112,240,220,0.8)]" />

                            </span>

                            <span className="absolute h-[128px] w-[128px] rounded-full border border-[rgba(0,128,128,0.16)]" style={{ animation: reduceMotion ? 'none' : 'engRingPulse 3s ease-in-out infinite 0.2s' }} />

                            <span className="absolute h-[94px] w-[94px] rounded-full border border-[rgba(0,128,128,0.24)]" style={{ animation: reduceMotion ? 'none' : 'engRingPulse 3s ease-in-out infinite 0.4s' }} />

                            <span className="absolute h-[72px] w-[72px] rounded-[20px] bg-[rgba(0,128,128,0.12)] blur-xl transition-all duration-300 group-hover/card:bg-[rgba(0,128,128,0.20)] group-hover/card:blur-2xl" />

                            <div className="relative flex h-[72px] w-[72px] items-center justify-center rounded-[20px] text-white shadow-[0_10px_30px_rgba(0,128,128,0.28)] transition-shadow duration-300 group-hover/card:shadow-[0_14px_36px_rgba(0,128,128,0.34)]" style={{ background: 'linear-gradient(135deg, #2AA7A0 0%, #0F7F78 100%)' }}>

                              <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">

                                <circle cx="12" cy="12" r="7" />

                                <circle cx="12" cy="12" r="3" />

                                <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />

                              </svg>

                            </div>

                          </div>

                        </div>

                      )}



                      {i === 1 && (

                        <div aria-hidden="true" className="absolute inset-0">

                          <svg viewBox="0 0 320 200" className="absolute inset-0 h-full w-full">

                            <defs>

                              <radialGradient id="globeFadeEngLight" cx="50%" cy="45%" r="50%">

                                <stop offset="0%" stopColor="#0F8277" stopOpacity="0.9" />

                                <stop offset="100%" stopColor="#0F8277" stopOpacity="0.15" />

                              </radialGradient>

                            </defs>

                            <g style={{ transformOrigin: '160px 105px', animation: reduceMotion ? 'none' : 'engGlobeSpin 28s linear infinite' }}>

                              <ellipse cx="160" cy="105" rx="72" ry="72" fill="none" stroke="rgba(0,128,128,0.16)" />

                              <ellipse cx="160" cy="105" rx="72" ry="28" fill="none" stroke="rgba(0,128,128,0.20)" />

                              <ellipse cx="160" cy="105" rx="72" ry="52" fill="none" stroke="rgba(0,128,128,0.12)" />

                              <ellipse cx="160" cy="105" rx="28" ry="72" fill="none" stroke="rgba(0,128,128,0.16)" />

                              <line x1="88" y1="105" x2="232" y2="105" stroke="rgba(0,128,128,0.12)" />

                              {[[130,70],[160,58],[190,72],[210,100],[196,138],[160,152],[124,136],[108,100],[145,92],[178,92],[160,118],[145,126],[176,126]].map(([cx,cy],idx) => (

                                <circle key={idx} cx={cx} cy={cy} r={idx % 3 === 0 ? 2.2 : 1.5} fill="url(#globeFadeEngLight)" opacity={0.8 - (idx % 4) * 0.08} />

                              ))}

                            </g>

                            <path d="M86 66 C 110 72, 128 84, 145 96" fill="none" stroke="rgba(0,128,128,0.35)" strokeDasharray="3 4" />

                            <path d="M246 78 C 225 84, 205 92, 190 100" fill="none" stroke="rgba(0,128,128,0.35)" strokeDasharray="3 4" />

                            <path d="M232 150 C 210 145, 190 136, 176 126" fill="none" stroke="rgba(0,128,128,0.35)" strokeDasharray="3 4" />

                            <circle cx="145" cy="96" r="3" fill="#0F8277" />

                            <circle cx="190" cy="100" r="3" fill="#0F8277" />

                            <circle cx="176" cy="126" r="3" fill="#0F8277" />

                          </svg>

                          {[

                            { label: 'Design', style: { left: '18px', top: '44px' } as React.CSSProperties, delay: '0s' },

                            { label: 'Engineering', style: { right: '14px', top: '56px' } as React.CSSProperties, delay: '0.6s' },

                            { label: 'Growth', style: { right: '28px', bottom: '26px' } as React.CSSProperties, delay: '1.2s' },

                          ].map((pin) => (

                            <span key={pin.label} className="absolute inline-flex items-center gap-1.5 rounded-full border border-[#cfe0dc] bg-white/95 px-2.5 py-1 text-[11px] text-ink shadow-sm" style={{ ...pin.style, animation: reduceMotion ? 'none' : `engPinFloat 4s ease-in-out infinite ${pin.delay}` }}>

                              <span className="h-1.5 w-1.5 rounded-full bg-accent" />

                              {pin.label}

                            </span>

                          ))}

                        </div>

                      )}



                      {i === 2 && (

                        <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">

                          <svg viewBox="0 0 240 150" className="h-[170px] w-[240px]">

                            {Array.from({ length: 25 }).map((_, idx) => {

                              const angle = -180 + (idx * 180) / 24;

                              const rad = (angle * Math.PI) / 180;

                              const cx = 120;

                              const cy = 110;

                              const inner = 58;

                              const outer = idx % 2 === 0 ? 78 : 70;

                              const x1 = cx + inner * Math.cos(rad);

                              const y1 = cy + inner * Math.sin(rad);

                              const x2 = cx + outer * Math.cos(rad);

                              const y2 = cy + outer * Math.sin(rad);

                              const active = idx >= 14;

                              return <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke={active ? '#0F8277' : 'rgba(23,59,56,0.22)'} strokeWidth={active ? 2.2 : 1.4} strokeLinecap="round" />;

                            })}

                            <path d="M44 110 A 76 76 0 0 1 196 110" fill="none" stroke="rgba(23,59,56,0.10)" strokeWidth="8" strokeLinecap="round" />

                            <path d="M44 110 A 76 76 0 0 1 196 110" fill="none" stroke="rgba(0,128,128,0.35)" strokeWidth="8" strokeLinecap="round" strokeDasharray="170 240" />

                            <g style={{ transformOrigin: '120px 110px', transform: reduceMotion ? 'rotate(-18deg)' : undefined, animation: (!reduceMotion && seen) ? 'engNeedleSweep 6s ease-in-out infinite alternate' : 'none' }}>

                              <line x1="120" y1="110" x2="178" y2="110" stroke="#0F8277" strokeWidth="2.5" strokeLinecap="round" />

                              <circle cx="120" cy="110" r="5" fill="#0F8277" />

                            </g>

                            <circle cx="176" cy="82" r="5" fill="#0F8277" />

                            <circle cx="176" cy="82" r="9" fill="rgba(0,128,128,0.12)" />

                          </svg>

                          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center rounded-full border border-[#cfe0dc] bg-white/95 px-3 py-1 text-[11px] text-ink shadow-sm">

                            Outcome

                          </span>

                        </div>

                      )}

                    </div>

                    <div className="flex flex-1 flex-col pl-2">
                      <h3 className="mt-5 pb-2 font-heading text-[20px] font-semibold leading-[1.25] tracking-[-0.01em] text-ink">{item.title}</h3>

                      <p className="mt-2 text-[14px] leading-[1.6] text-muted">{item.text}</p>



                      <ul className="mt-[18px] grid gap-[10px]">

                        {item.services.map((service) => (

                          <li key={service} className="flex items-start gap-[10px] text-[14px] leading-6 text-[#445552]">

                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true">

                              <path d="M20 6 9 17l-5-5" />

                            </svg>

                            <span>{service}</span>

                          </li>

                        ))}

                      </ul>



                      <p className="mt-4 border-t border-[#dde7e4] pt-4 text-[12.5px] leading-[1.5] text-[#6a7a76]">{item.detail}</p>



                      <div className="mt-auto pt-5">

                        <button

                          onClick={() => {

                            onSelect(item.value);

                            onBookCall();

                          }}

                          className="group/btn inline-flex w-full items-center justify-between px-1 py-[13px] text-[14px] font-semibold text-accent transition-colors duration-200 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"

                        >

                          <span>{item.action}</span>

                          <Icon name="arrow" className="h-4 w-4 -rotate-45 transition-transform duration-200 group-hover/btn:-translate-y-[3px] group-hover/btn:translate-x-[3px]" />

                        </button>

                      </div>
                    </div>

                  </article>

                );

              })}

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}

export function App() {

  const [currentPage, setCurrentPage] = useState<PageId>('home');

  const [activePillar, setActivePillar] = useState(0);

  const [pausedPillar, setPausedPillar] = useState(false);

  const [activeStoryIndex, setActiveStoryIndex] = useState(0);

  const activeStory = stories[activeStoryIndex];



  useEffect(() => {

    if (currentPage !== 'home' || pausedPillar) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce) return;

    const id = window.setInterval(() => {

      setActivePillar((i) => (i + 1) % 4);

    }, 6000);

    return () => window.clearInterval(id);

  }, [currentPage, pausedPillar, activePillar]);

  const [engagement, setEngagement] = useState("Let's explore together");

  const [submitted, setSubmitted] = useState(false);

  const [saveError, setSaveError] = useState(false);



  // Cookie Authorization State

  const [cookieConsent, setCookieConsent] = useState<CookiePreferences>(() => {

    try {

      const stored = localStorage.getItem('nexora_cookie_authorization_v1');

      if (stored) {

        return JSON.parse(stored);

      }

    } catch {

      // ignore

    }

    return {

      necessary: true,

      analytics: false,

      functional: false,

      marketing: false,

      authorized: false,

      timestamp: null,

    };

  });



  // Prompt cookie authorization banner on first entry if not authorized

  const [cookieBannerOpen, setCookieBannerOpen] = useState(true);

  const [toastMessage, setToastMessage] = useState<string | null>(null);



  useEffect(() => {

    if (toastMessage) {

      const t = setTimeout(() => setToastMessage(null), 4000);

      return () => clearTimeout(t);

    }

  }, [toastMessage]);



  const handleSaveCookiePreferences = (prefs: Partial<CookiePreferences>) => {

    const updated: CookiePreferences = {

      ...cookieConsent,

      ...prefs,

      authorized: true,

      timestamp: new Date().toISOString(),

    };

    setCookieConsent(updated);

    try {

      localStorage.setItem('nexora_cookie_authorization_v1', JSON.stringify(updated));

    } catch {

      // storage disabled

    }

    setToastMessage('Cookie preferences authorized and saved.');

  };



  const scrollTo = (id: string) => {

    document

      .getElementById(id)

      ?.scrollIntoView({

        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',

      });

  };



  const handleBookCall = () => {

    handleNavigate('contact');

  };



  const handleNavigate = (page: PageId) => {

    setCurrentPage(page);

    window.scrollTo({ top: 0, behavior: 'smooth' });

  };



  const current = pillars[activePillar];



  return (

    <div className="min-h-screen overflow-x-hidden bg-ivory font-sans text-ink selection:bg-[#c6dfd2]">

      {/* Toast Notification */}

      {toastMessage && (

        <div

          role="status"

          className="fixed top-24 right-6 z-50 flex items-center gap-2.5 rounded-xl border border-accent bg-[#102a27] px-4 py-3 text-xs font-medium text-white shadow-xl animate-[panel-in_200ms_ease-out]"

        >

          <Icon name="check" className="h-4 w-4 text-sand" />

          <span>{toastMessage}</span>

        </div>

      )}



      {/* Navigation Bar */}

      <Navbar

        currentPage={currentPage}

        onNavigate={handleNavigate}

        onBookCall={handleBookCall}

      />



      {/* Main View Router */}

      <main className={currentPage === 'home' ? '' : 'pt-[84px]'}>

        {currentPage === 'home' && (

          <>

                                                {/* HERO */}
            <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden border-b border-[#ecdcb8] bg-[#f0fff0] pb-6 pt-[92px] lg:pb-8 lg:pt-[100px]">
              <div className="mx-auto flex w-full max-w-[1440px] items-center px-6 lg:px-14">
                <div className="relative z-10 w-full max-w-[1040px] xl:max-w-[1120px]">
                  <p className="hero-reveal mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0F8277] sm:text-xs" style={{ animationDelay: '0ms' }}>
                    <span aria-hidden="true">✦</span>
                    <span>STRATEGY · ENGINEERING · AUTOMATION · GROWTH</span>
                    <span aria-hidden="true">✦</span>
                  </p>
                  <h1 className="max-w-[1180px] font-heading text-[clamp(30px,3.2vw,46px)] font-bold leading-[1.18] tracking-[-0.03em] text-[#173B38] [font-style:normal]">
                    <span className="hero-reveal block xl:whitespace-nowrap" style={{ animationDelay: '120ms' }}>Integrated Growth Systems for</span>
                    <span className="hero-reveal block xl:whitespace-nowrap" style={{ animationDelay: '240ms' }}>Forward-Looking Companies</span>
                    <span className="hero-reveal block text-[#007C74] xl:whitespace-nowrap" style={{ animationDelay: '360ms' }}>To Accelerate Execution.</span>
                  </h1>
                  <p className="hero-reveal mt-6 max-w-[760px] text-[16px] font-normal leading-[1.85] text-[#5F6B68] lg:text-[18px]" style={{ animationDelay: '480ms' }}>
                    <span className="block">Bridge strategic direction with hands-on build execution,</span>
                    <span className="block">stronger demand capture, and dependable systems engineered to grow</span>
                    <span className="block">alongside your business.</span>
                  </p>
                  <div className="hero-reveal mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={{ animationDelay: '600ms' }}>
                    <button
                      onClick={handleBookCall}
                      className="group inline-flex w-full items-center justify-center gap-3 rounded-[12px] bg-[#0F7F78] px-6 py-3.5 text-[16px] font-semibold text-white shadow-[0_8px_24px_rgba(15,127,120,0.25)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#0b6f69] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7F78] focus-visible:ring-offset-2 sm:w-auto"
                    >
                      <span>Book a Strategy Call</span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-[3px] group-hover:translate-x-[3px]" aria-hidden="true">
                        <path d="M7 17 17 7M7 7h10v10" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleNavigate('what-we-do-overview')}
                      className="group inline-flex w-full items-center justify-center gap-3 rounded-[12px] border border-[#E5DCCB] bg-[rgba(255,255,255,0.6)] px-6 py-3.5 text-[16px] font-medium text-[#14403A] transition duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7F78] focus-visible:ring-offset-2 sm:w-auto"
                    >
                      <span>Explore What We Do</span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-[3px]" aria-hidden="true">
                        <path d="M5 12h14m-6-6 6 6-6 6" />
                      </svg>
                    </button>
                  </div>
                  <div className="hero-reveal mt-9 grid gap-4 sm:grid-cols-[max-content_max-content_max-content] sm:gap-x-6 lg:gap-x-8 sm:gap-y-4" style={{ animationDelay: '720ms' }}>
                    {[
                      { icon: 'code' as const, title: 'Zero Technical Debt', sub: '99.99% uptime, sub-second speed' },
                      { icon: 'spark' as const, title: 'AI-First Operations', sub: 'Custom agents & workflows' },
                      { icon: 'chart' as const, title: 'Predictable Lead Acquisition', sub: 'Funnels, GA4 & CRM attribution' },
                    ].map((item) => (
                      <div key={item.title} className="flex items-start gap-3 min-w-0">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[rgba(15,127,120,0.12)] text-[#0F8277]">
                          <Icon name={item.icon} className="h-5 w-5" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[15px] font-medium leading-[1.25] text-[#14403A] sm:whitespace-nowrap">{item.title}</span>
                          <span className="mt-0.5 block text-[12.5px] font-normal leading-[1.45] text-[#6B7673] sm:whitespace-nowrap">{item.sub}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="hero-visual pointer-events-none absolute right-0 top-[14%] z-0 hidden h-[68%] w-[46%] max-w-[680px] lg:block" aria-hidden="true">
                <svg viewBox="0 0 640 600" className="h-full w-full overflow-visible" fill="none">
                  <defs>
                    <linearGradient id="heroFlowGradient" x1="84" y1="440" x2="568" y2="145" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#A6D8C0" />
                      <stop offset="1" stopColor="#0F8277" />
                    </linearGradient>
                    <radialGradient id="heroGlowGradient">
                      <stop stopColor="#D8EFE2" stopOpacity=".8" />
                      <stop offset="1" stopColor="#D8EFE2" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="390" cy="292" r="248" fill="url(#heroGlowGradient)" />
                  <circle cx="390" cy="292" r="190" stroke="#CFE5D9" strokeOpacity=".7" />
                  <circle cx="390" cy="292" r="132" stroke="#CFE5D9" strokeOpacity=".58" />
                  <path d="M66 438H586M100 365H586M100 292H586M100 219H586M100 146H586" stroke="#A8C6B8" strokeOpacity=".22" strokeDasharray="3 9" />
                  <path d="M80 438C160 438 166 374 228 366C290 358 300 311 356 306C414 300 430 247 486 238C533 230 548 185 580 148" stroke="#A9C6B8" strokeOpacity=".42" strokeWidth="2" />
                  <path className="hero-flow-line" d="M80 438C160 438 166 374 228 366C290 358 300 311 356 306C414 300 430 247 486 238C533 230 548 185 580 148" stroke="url(#heroFlowGradient)" strokeWidth="3" strokeLinecap="round" />
                  <g className="hero-stage-float">
                    <circle cx="228" cy="366" r="9" fill="#F0FFF0" stroke="#0F8277" strokeWidth="3" />
                    <rect x="119" y="391" width="116" height="38" rx="8" fill="#FFFFFF" fillOpacity=".9" />
                    <text x="135" y="415" fill="#315B51" fontFamily="Arial, sans-serif" fontSize="13" fontWeight="600">Strategy</text>
                  </g>
                  <g className="hero-stage-float hero-stage-float-delayed">
                    <circle cx="356" cy="306" r="9" fill="#F0FFF0" stroke="#0F8277" strokeWidth="3" />
                    <rect x="290" y="331" width="132" height="38" rx="8" fill="#FFFFFF" fillOpacity=".9" />
                    <text x="306" y="355" fill="#315B51" fontFamily="Arial, sans-serif" fontSize="13" fontWeight="600">Engineering</text>
                  </g>
                  <g className="hero-stage-float hero-stage-float-later">
                    <circle cx="486" cy="238" r="9" fill="#F0FFF0" stroke="#0F8277" strokeWidth="3" />
                    <rect x="440" y="263" width="105" height="38" rx="8" fill="#FFFFFF" fillOpacity=".9" />
                    <text x="456" y="287" fill="#315B51" fontFamily="Arial, sans-serif" fontSize="13" fontWeight="600">Growth</text>
                  </g>
                  <circle cx="580" cy="148" r="6" fill="#0F8277" />
                  <circle cx="580" cy="148" r="14" stroke="#0F8277" strokeOpacity=".2" />
                  <text x="398" y="97" fill="#0F8277" fillOpacity=".8" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="700" letterSpacing="2">CONNECTED GROWTH</text>
                </svg>
              </div>
            </section>

<SolutionsByPrioritySection onNavigate={handleNavigate} />



            {/* CORE SERVICES */}

            <section id="capabilities" className="scroll-mt-20 py-20 lg:py-24">

              <div className={container}>

                <div className="max-w-[760px]">

                  <Eyebrow>Core Capabilities</Eyebrow>

                  <h2 className="mt-4 font-heading text-[32px] font-semibold leading-[1.16] tracking-[-1.2px] text-ink md:text-[42px]">

                    Practical capabilities across<br className="hidden md:block" /> <span className="text-accent">every stage</span> of growth

                  </h2>

                </div>



                <div className="mt-12 grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)] lg:items-stretch lg:gap-10">

                  <div

                    role="tablist"

                    aria-label="Capability pillars"

                    aria-orientation="vertical"

                    onKeyDown={(e) => {

                      const count = pillars.length;

                      let next = activePillar;

                      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); next = (activePillar + 1) % count; }

                      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); next = (activePillar - 1 + count) % count; }

                      else if (e.key === 'Home') { e.preventDefault(); next = 0; }

                      else if (e.key === 'End') { e.preventDefault(); next = count - 1; }

                      else return;

                      setActivePillar(next);

                      setPausedPillar(true);

                      document.getElementById(`tab-${pillars[next].id}`)?.focus();

                    }}

                    className="flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden [scroll-snap-type:x_mandatory] lg:flex lg:h-full lg:w-[320px] lg:flex-col lg:gap-1 lg:self-stretch lg:overflow-visible lg:pb-0"

                  >

                    {pillars.map((p, i) => {

                      const active = activePillar === i;
                      return (

                        <button

                          key={p.id}

                          id={`tab-${p.id}`}

                          role="tab"

                          aria-selected={active}

                          aria-controls="pillar-panel"

                          tabIndex={active ? 0 : -1}

                          onClick={() => { setActivePillar(i); setPausedPillar(true); }}

                          className={`group relative flex min-w-[270px] flex-[0_0_auto] snap-start items-start gap-4 py-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 lg:min-w-0 lg:flex-1 ${active ? 'text-ink' : 'text-muted'}`}
                        >
                          <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${active ? 'bg-accent text-white' : 'bg-sage text-muted group-hover:bg-accent/15 group-hover:text-accent'}`}>
                            <Icon name={p.icon} className="h-4.5 w-4.5" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className={`block text-[10.5px] font-semibold uppercase tracking-[0.14em] ${active ? 'text-accent' : 'text-muted'}`}>
                              0{i + 1} / {p.short}
                            </span>
                            <span className={`mt-0.5 block text-[15px] font-semibold leading-[1.3] ${active ? 'text-ink' : 'text-ink/75 group-hover:text-ink'}`}>
                              {p.name}
                            </span>
                            <span className="mt-1.5 line-clamp-2 text-xs leading-5 text-muted">
                              {p.summary}
                            </span>
                          </span>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-200 ${active ? 'text-accent' : 'text-muted group-hover:translate-x-[2px] group-hover:text-accent'}`} aria-hidden="true">
                            <path d="m9 18 6-6-6-6" />
                          </svg>
                        </button>

                      );

                    })}

                  </div>



                  <div

                    id="pillar-panel"

                    role="tabpanel"

                    aria-labelledby={`tab-${current.id}`}

                    className="min-w-0"

                    onMouseEnter={() => setPausedPillar(true)}

                    onMouseLeave={() => setPausedPillar(false)}

                    onFocusCapture={() => setPausedPillar(true)}

                    onBlurCapture={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPausedPillar(false); }}

                  >

                    {(() => {

                      const IconComp = pillarIcons[activePillar];

                      const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

                      return (

                        <div key={current.id} className="group relative h-full min-h-[440px] overflow-hidden rounded-[8px] bg-[#163632] shadow-[0_24px_70px_rgba(18,38,36,0.18)] md:min-h-[500px] lg:min-h-[560px]">

                          <div className="absolute inset-0">

                            <img

                              src={current.image}

                              alt={current.name}

                              loading="eager"

                              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"

                            />

                          </div>

                          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,24,22,0.06)_0%,rgba(8,24,22,0.22)_46%,rgba(8,24,22,0.86)_100%)]" />

                          <div className="absolute inset-0 rounded-[8px] ring-1 ring-inset ring-white/10" />



                          <div className="relative flex h-full flex-col justify-end p-6 sm:p-8 lg:p-10">

                            <div className="w-full">

                              <div className="mb-4 flex flex-nowrap items-center gap-2 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden" style={reduce ? undefined : { animation: 'coreFadeUp 450ms ease-out both', animationDelay: '60ms' }}>

                                {current.tags.slice(0, 3).map((tag, si) => (

                                  <span key={tag} className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/28 bg-white/12 px-3 py-1 text-[11.5px] font-medium text-white backdrop-blur-md">

                                    <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-white/16">

                                      <IconComp serviceIndex={si} className="h-2.5 w-2.5 text-white" />

                                    </span>

                                    {tag}

                                  </span>

                                ))}

                              </div>



                              <h3 className="font-heading text-[22px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:truncate sm:whitespace-nowrap sm:text-[28px] lg:text-[30px]" style={reduce ? undefined : { animation: 'coreFadeUp 450ms ease-out both', animationDelay: '120ms' }}>

                                {current.name}

                              </h3>

                              <p className="mt-2.5 max-w-[560px] text-[15px] leading-[1.55] text-white/85" style={reduce ? undefined : { animation: 'coreFadeUp 450ms ease-out both', animationDelay: '180ms' }}>

                                {current.summary}

                              </p>



                              <div className="mt-6 flex gap-3" aria-label="Service progress">

                                {pillars.map((p, i) => (

                                  <button

                                    key={p.id}

                                    onClick={() => { setActivePillar(i); setPausedPillar(true); }}

                                    aria-label={`Show ${p.name}`}

                                    className="group/seg relative h-[3px] flex-1 overflow-hidden rounded-[2px] bg-white"

                                  >

                                    <span

                                      className="absolute inset-y-0 left-0 bg-accent"

                                      style={{
                                        width: reduce && i === activePillar ? '100%' : '0%',
                                      }}
                                    />

                                    {i === activePillar && !reduce && (

                                      <span className="absolute inset-y-0 left-0 bg-accent" style={{ animation: 'coreProgress 6s linear forwards', animationPlayState: pausedPillar ? 'paused' : 'running' }} />

                                    )}

                                  </button>

                                ))}

                              </div>

                            </div>

                          </div>

                        </div>

                      );

                    })()}

                  </div>

                </div>

              </div>

            </section>



            {/* ENGAGEMENT MODELS */}

            <EngagementModelsSection

              onBookCall={handleBookCall}

              onSelect={(value) => { setEngagement(value); setSubmitted(false); }}

            />



            {/* PROCESS */}

            <section id="process" className="scroll-mt-20 bg-white py-20 lg:py-24">
              <div className={`${container} grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-accent">
                    {sectionCopy.process.eyebrow}
                  </p>
                  <h2 className="mt-4 max-w-[460px] font-heading text-[34px] font-bold leading-[1.16] tracking-[-1.2px] text-ink sm:text-[40px]">
                    A Clear Path From{' '}
                    <span className="text-accent">Requirements to Launch</span>
                  </h2>
                  <p className="mt-4 max-w-[430px] text-sm leading-6 text-muted">
                    {sectionCopy.process.subtitle}
                  </p>

                  <div className="relative mt-8 h-[280px] sm:h-[340px] lg:mt-10 lg:h-[370px]">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 translate-x-2.5 translate-y-2.5 bg-[#dcefea]"
                      style={{
                        clipPath: 'polygon(0 31%, 100% 0, 100% 70%, 0 100%)',
                      }}
                    />
                    <img
                      src={publicAsset('/images/capability-strategy.jpg')}
                      alt="A team collaborating around a project plan"
                      loading="lazy"
                      className="relative z-10 h-full w-full object-cover"
                      style={{
                        clipPath: 'polygon(0 31%, 100% 0, 100% 70%, 0 100%)',
                        objectPosition: 'center',
                      }}
                    />
                  </div>
                </div>

                <div className="relative ml-5 lg:ml-7">
                  <span
                    aria-hidden="true"
                    className="absolute bottom-10 left-1 top-[14px] border-l border-dashed border-[#c6cfca]"
                  />
                  <ol className="relative pl-8 lg:pl-9">
                    {steps.map(([title, text], i) => (
                      <li key={title} className="relative pb-10">
                        <span className="absolute -left-[50px] -top-1 flex h-9 w-9 items-center justify-center rounded-full bg-accent text-white">
                          <Icon
                            name={
                              i === 0
                                ? 'briefcase'
                                : i === 1
                                  ? 'search'
                                  : i === 2
                                    ? 'code'
                                    : 'check-circle'
                            }
                            className="h-[17px] w-[17px]"
                          />
                        </span>
                        <h3 className="mt-0 font-heading text-[23px] font-bold leading-tight tracking-[-0.5px] text-ink sm:text-[26px]">
                          {title}
                        </h3>
                        <p className="mt-3 max-w-[690px] text-[15px] leading-7 text-muted">
                          {text}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </section>



            {/* FEATURED WORK */}

            <section id="work" className="scroll-mt-20 bg-white py-20 lg:py-25">

              <div className={container}>

                <SectionIntro section="work" />

                <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
                  <article
                    onClick={() => handleNavigate('case-studies')}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        handleNavigate('case-studies');
                      }
                    }}
                    role="link"
                    aria-label="Open Connected Operations Platform project"
                    tabIndex={0}
                    className={`group relative isolate flex min-h-[390px] cursor-pointer flex-col overflow-hidden rounded-[8px] border border-line bg-[#1e302d] md:col-span-2 lg:col-span-4 ${focus}`}
                  >
                    <img
                      src={publicAsset('/images/capability-strategy.jpg')}
                      alt="Project team reviewing plans together in a modern office"
                      loading="lazy"
                      className="absolute inset-0 z-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 z-[1] bg-gradient-to-t from-[#111b1a]/95 via-[#111b1a]/40 to-[#111b1a]/10"
                    />
                    <div className="relative z-10 mt-auto p-6 sm:p-8">
                      <h3 className="font-heading text-[26px] font-semibold leading-tight tracking-[-0.8px] text-white sm:text-[30px]">
                        Connected Operations Platform
                      </h3>
                      <p className="mt-3 line-clamp-2 max-w-[520px] text-sm leading-6 text-white/90">
                        A unified digital platform connecting teams, data, and day-to-day operations.
                      </p>
                    </div>
                  </article>

                  <article
                    onClick={() => handleNavigate('case-studies')}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        handleNavigate('case-studies');
                      }
                    }}
                    role="link"
                    aria-label="Open mobile commerce case study"
                    tabIndex={0}
                    className={`group relative isolate flex min-h-[390px] cursor-pointer flex-col overflow-hidden rounded-[8px] border border-line bg-[#1e302d] md:col-span-2 lg:col-span-2 ${focus}`}
                  >
                    <img
                      src={publicAsset('/images/case-study-mobile-commerce.png')}
                      alt="Hand holding a smartphone while browsing an online shop"
                      loading="lazy"
                      className="absolute inset-0 z-0 h-full w-full object-cover object-center motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 z-[1] bg-gradient-to-t from-[#111b1a]/95 via-[#111b1a]/40 to-[#111b1a]/10"
                    />
                    <div className="relative z-10 mt-auto p-6 sm:p-7">
                      <h3 className="font-heading text-[23px] font-semibold leading-tight tracking-[-0.6px] text-white">
                        Mobile shopping, made simple
                      </h3>
                      <p className="mt-3 line-clamp-2 max-w-[52ch] text-sm leading-6 text-white/90">
                        A focused storefront makes product discovery and checkout feel effortless on every screen.
                      </p>
                    </div>
                  </article>

                  {lowerWorkCards.map((feature) => (
                    <article
                      key={feature.title}
                      onClick={() => handleNavigate(feature.pageId)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          handleNavigate(feature.pageId);
                        }
                      }}
                      role="link"
                      aria-label={`Open ${feature.title}`}
                      tabIndex={0}
                      className={`group relative isolate flex min-h-[330px] cursor-pointer flex-col overflow-hidden rounded-[8px] border border-line bg-[#1e302d] md:col-span-1 lg:col-span-3 ${focus}`}
                    >
                      <img
                        src={feature.image}
                        alt={feature.imageAlt}
                        loading="lazy"
                        className="absolute inset-0 z-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 z-[1] bg-gradient-to-t from-[#111b1a]/95 via-[#111b1a]/35 to-[#111b1a]/5"
                      />
                      <div className="relative z-10 mt-auto p-6 sm:p-7">
                        <h3 className="font-heading text-[22px] font-semibold leading-tight tracking-[-0.6px] text-white">
                          {feature.title}
                        </h3>
                        <p className="mt-3 line-clamp-2 max-w-[52ch] text-sm leading-6 text-white/90">
                          {feature.description}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>

              </div>

            </section>



            {/* STORIES */}

            <section id="stories" className="scroll-mt-24 bg-white px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
              <article className="relative isolate mx-auto grid max-w-[1240px] overflow-hidden rounded-[16px] bg-white shadow-[0_24px_70px_rgba(35,38,38,0.12)] lg:grid-cols-[40%_60%]">
                <div className="relative z-10 min-h-[300px] bg-ink lg:min-h-[470px]">
                  <span
                    aria-hidden="true"
                    className="absolute left-5 top-1 z-0 font-serif text-[108px] leading-none text-[#7ed9cb] sm:left-8 sm:text-[128px]"
                  >
                    &ldquo;
                  </span>
                  <p
                    aria-hidden="true"
                    className="absolute bottom-5 left-5 z-0 font-heading text-[32px] font-semibold uppercase leading-[0.95] tracking-[0.06em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.55)] sm:left-8 sm:text-[40px]"
                  >
                    TESTIMO
                    <br />
                    NIAL
                  </p>
                  <img
                    src={activeStory.image}
                    alt={activeStory.imageAlt}
                    loading="lazy"
                    className="absolute left-1/2 top-1/2 z-20 h-[88%] w-[42%] -translate-x-1/2 -translate-y-1/2 rounded-[8px] bg-white object-cover object-top shadow-[0_14px_36px_rgba(0,0,0,0.2)] lg:left-[55%] lg:top-[6%] lg:h-[88%] lg:w-[72%] lg:translate-x-0 lg:translate-y-0"
                  />
                </div>

                <div className="relative z-0 flex min-h-[360px] flex-col bg-white px-7 py-9 sm:px-10 lg:min-h-[470px] lg:pt-[72px] lg:pb-12 lg:pl-[28%] lg:pr-14">
                  <p className="text-xs font-semibold tracking-[0.16em] text-accent">
                    CLIENT STORY
                  </p>
                  <h2 className="mt-5 max-w-[440px] font-heading text-[25px] font-semibold leading-[1.2] tracking-[-0.8px] text-ink sm:text-[30px]">
                    {activeStory.heading}
                  </h2>
                  <blockquote className="mt-4 max-w-[480px] text-sm leading-7 text-muted sm:text-[15px]">
                    &ldquo;{activeStory.quote}&rdquo;
                  </blockquote>

                  <footer className="mt-auto flex items-center gap-4 pt-7">
                    <span aria-hidden="true" className="h-px w-14 bg-[#b8beb9]" />
                    <div>
                      <p className="text-sm font-semibold text-ink">{activeStory.name}</p>
                      <p className="mt-1 text-xs text-muted">{activeStory.role}</p>
                    </div>
                  </footer>

                  <div className="mt-5 flex items-end justify-between">
                    <span
                      aria-hidden="true"
                      className="font-serif text-[86px] leading-[0.65] text-accent"
                    >
                      &rdquo;
                    </span>
                    <div className="flex items-center gap-2" role="group" aria-label="Client story navigation">
                      <span className="mr-2 font-mono text-xs font-medium text-muted" aria-live="polite">
                        0{activeStoryIndex + 1} / 0{stories.length}
                      </span>
                      <button
                        type="button"
                        aria-label="Previous client story"
                        onClick={() => setActiveStoryIndex((index) => (index - 1 + stories.length) % stories.length)}
                        className={`flex h-10 w-10 items-center justify-center rounded-[4px] bg-ink text-white transition-colors hover:bg-accent ${focus}`}
                      >
                        <Icon name="chevron-right" className="rotate-180" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next client story"
                        onClick={() => setActiveStoryIndex((index) => (index + 1) % stories.length)}
                        className={`flex h-10 w-10 items-center justify-center rounded-[4px] bg-ink text-white transition-colors hover:bg-accent ${focus}`}
                      >
                        <Icon name="chevron-right" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </section>



            {/* INSIGHTS */}

            <section id="insights" className="scroll-mt-20 px-6 py-16 sm:px-8 lg:py-20">
              <div className={container}>
                <div className="max-w-2xl">
                  <Eyebrow>INSIGHTS &amp; IDEAS</Eyebrow>
                  <h2 className="mt-4 font-heading text-[32px] font-semibold leading-[1.16] tracking-[-1.2px] text-ink md:text-[42px]">
                    Ideas to help your business move forward.
                  </h2>
                </div>

                <div className="mt-14 grid gap-8 md:grid-cols-2 lg:mt-16 lg:grid-cols-[1.35fr_0.8fr_0.8fr]">
                  {blogPosts.slice(0, 3).map((post, index) => {
                    const imageByCategory = {
                      'AI & Automation': publicAsset('/images/capability-ai.jpg'),
                      'Tech & Engineering': publicAsset('/images/capability-engineering.jpg'),
                      'Digital Growth': publicAsset('/images/capability-growth.jpg'),
                      'Strategy & Consulting': publicAsset('/images/capability-strategy.jpg'),
                    };

                    return (
                      <article key={post.id} className="group flex flex-col">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                          {post.category}
                        </p>
                        <p className="mt-3 min-h-[84px] line-clamp-3 text-[15px] font-light leading-7 text-muted">
                          {post.excerpt}
                        </p>
                        <button
                          type="button"
                          onClick={() => handleNavigate('blog')}
                          className="mt-4 inline-flex w-fit items-center gap-2 text-sm font-semibold text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-[#006969]"
                        >
                          Read more
                          <Icon name="arrow" className="h-4 w-4 -rotate-45" />
                        </button>
                        <div className={`relative mt-5 overflow-hidden rounded-[8px] ${index === 0 ? 'h-[240px] sm:h-[270px]' : 'h-[200px]'}`}>
                          <img
                            src={imageByCategory[post.category]}
                            alt=""
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>



            {/* CAREERS */}

            <section className="overflow-hidden border-y border-line bg-[#f7f5ef] px-6 py-14 sm:px-8 lg:py-20">
              <div className={`${container} grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16`}>
                <div className="max-w-xl">
                  <h2 className="font-heading text-[34px] font-bold leading-[1.16] tracking-[-1.2px] text-ink sm:text-[40px]">
                    Build your <span className="text-accent">career</span>. Make work that matters.
                  </h2>
                  <p className="mt-5 max-w-[480px] text-sm leading-7 text-muted sm:text-base">
                    Work alongside thoughtful engineers, AI specialists, and growth strategists to
                    solve meaningful challenges for ambitious businesses—with room to learn and
                    take ownership.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleNavigate('careers')}
                    className={`${primary} mt-7 rounded-[10px]`}
                  >
                    Explore open roles
                    <Icon name="arrow" className="h-4 w-4 -rotate-45" />
                  </button>
                </div>

                <div className="relative mx-auto w-full max-w-[620px] pb-5 pl-5">
                  <div
                    aria-hidden="true"
                    className="absolute -right-3 top-2 h-[82%] w-[58%] rotate-6 rounded-full border border-dashed border-accent/25"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute right-0 top-0 h-40 w-40 rounded-full bg-sand/60 blur-3xl"
                  />
                  <svg aria-hidden="true" className="absolute h-0 w-0" viewBox="0 0 1 1">
                    <defs>
                      <clipPath id="career-photo-clip" clipPathUnits="objectBoundingBox">
                        <path d="M .13 .02 C .29 -.01 .4 .07 .57 .04 C .76 0 .93 .07 .98 .2 C 1.03 .34 .94 .47 .97 .61 C 1.01 .8 .9 .94 .75 .96 C .57 1 .38 .93 .22 .98 C .07 1.01 .02 .9 .03 .74 C .03 .57 .09 .43 .02 .28 C -.01 .14 .04 .05 .13 .02 Z" />
                      </clipPath>
                    </defs>
                  </svg>
                  <img
                    src={publicAsset('/images/priority-section-card2.jpeg')}
                    alt="Colleagues collaborating around a table"
                    loading="lazy"
                    style={{ clipPath: 'url(#career-photo-clip)' }}
                    className="relative h-[300px] w-full object-cover shadow-[0_24px_60px_rgba(23,59,56,0.16)] sm:h-[360px] lg:h-[410px]"
                  />
                  <div className="absolute left-0 top-8 flex items-center gap-3 rounded-xl border border-line bg-ivory px-4 py-3 shadow-[0_12px_30px_rgba(23,59,56,0.12)]">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-sage text-accent">
                      <Icon name="globe" className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-[10px] font-semibold tracking-[0.12em] text-accent">
                        REMOTE-FIRST
                      </span>
                      <span className="mt-0.5 block text-xs font-medium text-ink">
                        Work with a global team
                      </span>
                    </span>
                  </div>
                  <div className="absolute -bottom-1 right-4 rounded-xl border border-line bg-white/95 px-4 py-3 shadow-[0_12px_30px_rgba(23,59,56,0.12)] backdrop-blur-sm sm:right-8">
                    <p className="text-xs font-semibold text-ink">Bring your perspective</p>
                    <p className="mt-1 text-[11px] text-muted">Engineering · AI · Growth</p>
                  </div>
                </div>
              </div>
            </section>



            {/* CONTACT SECTION */}

            <section

              id="contact"

              className="relative isolate scroll-mt-20 overflow-hidden border-t border-white/10 bg-[#303635] py-20 text-white lg:py-25"

            >

              <div

                aria-hidden="true"

                className="pointer-events-none absolute -bottom-72 -left-60 -z-10 h-[700px] w-[700px] rounded-full border-[70px] border-white/5 before:absolute before:inset-10 before:rounded-full before:border before:border-white/10"

              />

              <div

                className={`${container} grid items-center gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-24`}

              >

                <div>

                  <Eyebrow dark>BUILD YOUR ROADMAP</Eyebrow>

                  <h2 className="mt-5 max-w-[600px] font-heading text-[43px] font-semibold leading-[1.1] tracking-[-1.8px] md:text-[56px]">

                    Turn Your Tech and Growth Plans Into{' '}

                    <span className="text-[#7ed9cb]">Live Systems</span>

                  </h2>

                  <p className="mt-6 max-w-[400px] text-sm leading-7 text-white/75">

                    Connect directly with our engineers and growth specialists for clear guidance

                    without pressure.

                  </p>

                  <a

                    href="#conversation"

                    onClick={() =>

                      document.getElementById('contact-name')?.focus({ preventScroll: true })

                    }

                    className={`${primary} mt-8`}

                  >

                    Start a Conversation

                    <Icon name="arrow" className="h-4 w-4 -rotate-45" />

                  </a>

                  <div className="mt-10 flex items-center gap-3 border-t border-[#c9b99e] pt-6">

                    <Icon name="globe" className="h-5 w-5 text-[#7ed9cb]" />
                    <p className="text-xs leading-5 text-white/70">

                      Built for businesses that think beyond borders.

                      <br />

                      <span className="font-medium text-white">

                        Global perspective. Hands-on partnership.

                      </span>

                    </p>

                  </div>

                </div>

                <form

                  id="conversation"

                  className="min-w-0 scroll-mt-28 rounded-[10px] border border-[#e2cfb1] bg-ivory p-6 shadow-[0_16px_40px_-20px_#61482530] md:p-8"

                  onSubmit={(event) => {

                    event.preventDefault();

                    const data = new FormData(event.currentTarget);

                    try {

                      localStorage.setItem(

                        'nexora-call-request',

                        JSON.stringify({

                          name: data.get('name'),

                          email: data.get('email'),

                          priority: data.get('priority'),

                          engagement,

                          createdAt: new Date().toISOString(),

                        })

                      );

                      setSaveError(false);

                      setSubmitted(true);

                    } catch {

                      setSaveError(true);

                    }

                  }}

                >

                  <p className="text-xs font-semibold tracking-widest text-accent">

                    LET'S FIND YOUR NEXT MOVE

                  </p>

                  <h3 className="mt-3 font-heading text-2xl font-semibold tracking-[-0.7px]">

                    Book a Strategy and Audit Call

                  </h3>

                  <p className="mt-3 text-sm text-muted">A focused conversation. No obligation.</p>

                  <div className="mt-7 grid gap-4">

                    <label className="block text-sm font-medium text-ink">

                      Your name

                      <input

                        id="contact-name"

                        name="name"

                        required

                        autoComplete="name"

                        placeholder="Alex Morgan"

                        className={field}

                      />

                    </label>

                    <label className="block text-sm font-medium text-ink">

                      Work email

                      <input

                        name="email"

                        type="email"

                        required

                        autoComplete="email"

                        placeholder="alex@company.com"

                        className={field}

                      />

                    </label>

                    <label className="block text-sm font-medium text-ink">

                      Your biggest priority

                      <select name="priority" className={field}>

                        {pillars.map((p) => (

                          <option key={p.id}>{p.title}</option>

                        ))}

                      </select>

                    </label>

                    <label className="block text-sm font-medium text-ink">

                      Preferred engagement

                      <select

                        name="engagement"

                        value={engagement}

                        onChange={(event) => {

                          setEngagement(event.target.value);

                          setSubmitted(false);

                        }}

                        className={field}

                      >

                        <option>Let's explore together</option>

                        {engagements.map((item) => (

                          <option key={item.value}>{item.value}</option>

                        ))}

                      </select>

                    </label>

                    <button type="submit" className={`${primary} mt-1 w-full`}>

                      {submitted ? 'Update saved call request' : 'Save my call request'}

                      <Icon name="arrow" className="h-4 w-4 -rotate-45" />

                    </button>

                    <p role="status" className="text-xs leading-5 text-muted">

                      {saveError

                        ? 'Unable to save on this browser. Please enable local storage and try again.'

                        : submitted

                          ? 'Saved on this device. Our team will follow up via your email.'

                          : 'Preview form: saved securely on this device.'}

                    </p>

                  </div>

                </form>

              </div>

            </section>

          </>

        )}



        {/* WHAT WE DO PAGES */}

        {currentPage === 'what-we-do-overview' && (

          <WhatWeDoOverview onNavigate={handleNavigate} onBookCall={handleBookCall} />

        )}



        {currentPage === 'business-growth-consulting' && (

          <BusinessGrowthPage onNavigate={handleNavigate} onBookCall={handleBookCall} />

        )}



        {currentPage === 'tech-engineering' && (

          <TechEngineeringPage onNavigate={handleNavigate} onBookCall={handleBookCall} />

        )}



        {currentPage === 'ai-automation' && (

          <AiAutomationPage onNavigate={handleNavigate} onBookCall={handleBookCall} />

        )}



        {currentPage === 'digital-growth' && (

          <DigitalGrowthPage onNavigate={handleNavigate} onBookCall={handleBookCall} />

        )}



        {/* SOLUTIONS PAGE */}

        {currentPage === 'solutions' && (

          <SolutionsPage onNavigate={handleNavigate} onBookCall={handleBookCall} />

        )}



        {/* INSIGHTS PAGES */}

        {currentPage === 'blog' && (

          <BlogPage onNavigate={handleNavigate} onBookCall={handleBookCall} />

        )}



        {currentPage === 'case-studies' && (

          <CaseStudiesPage onNavigate={handleNavigate} onBookCall={handleBookCall} />

        )}



        {/* ABOUT US */}

        {currentPage === 'about-us' && (

          <AboutUsPage onNavigate={handleNavigate} onBookCall={handleBookCall} />

        )}



        {/* FOOTER PAGES */}

        {currentPage === 'careers' && (

          <CareersPage onNavigate={handleNavigate} onBookCall={handleBookCall} />

        )}



        {currentPage === 'partners' && (

          <PartnersPage onNavigate={handleNavigate} onBookCall={handleBookCall} />

        )}



        {currentPage === 'contact' && <ContactPage onNavigate={handleNavigate} />}



        {/* LEGAL PAGES (Terms & Privacy) */}

        {(currentPage === 'terms' || currentPage === 'privacy') && (

          <LegalPage

            page={currentPage}

            onNavigate={handleNavigate}

            onOpenCookieBanner={() => setCookieBannerOpen(true)}

          />

        )}

      </main>



      {/* Footer */}

      <Footer

        onNavigate={handleNavigate}

        onOpenCookieBanner={() => setCookieBannerOpen(true)}

      />



      {/* Cookie Authorization Banner (shown on first enter or when requested) */}

      <CookieBanner

        isOpen={cookieBannerOpen}

        preferences={cookieConsent}

        onSave={handleSaveCookiePreferences}

        onClose={() => setCookieBannerOpen(false)}

        onOpenPrivacy={() => {

          setCookieBannerOpen(false);

          handleNavigate('privacy');

        }}

      />

    </div>

  );

}



export default App;



















