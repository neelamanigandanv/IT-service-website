import { useState, useEffect, useRef } from 'react';

import { PageId, CookiePreferences } from './types';

import { Icon } from './components/icons';

import { Navbar } from './components/Navbar';

import { Footer } from './components/Footer';

import { CookieBanner } from './components/CookieBanner';

import { ClientLogos } from './components/ClientLogos';

import { caseStudies } from './data/content';
import { getAllPosts } from './data/blogPosts';



// Pages

import { WhatWeDoOverview } from './pages/WhatWeDoOverview';

import { BusinessGrowthPage } from './pages/BusinessGrowthPage';

import { TechEngineeringPage } from './pages/TechEngineeringPage';

import { AiAutomationPage } from './pages/AiAutomationPage';

import { DigitalGrowthPage } from './pages/DigitalGrowthPage';

import { SolutionsPage } from './pages/SolutionsPage';

import { BlogPage } from './pages/BlogPage';

import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { BusinessGrowthCaseStudyPage } from './pages/BusinessGrowthCaseStudyPage';

import { AboutUsPage } from './pages/AboutUsPage';

import { CareersPage } from './pages/CareersPage';

import { PartnersPage } from './pages/PartnersPage';

import { ContactPage } from './pages/ContactPage';

import { LegalPage } from './pages/LegalPage';

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;




const pillarIcons = [

  ({ serviceIndex, className }: { serviceIndex: number; className?: string }) => {

    const icons = ['code', 'globe', 'chart'] as const;

    return <Icon name={icons[serviceIndex] || 'code'} className={className} />;

  },

  ({ serviceIndex, className }: { serviceIndex: number; className?: string }) => {

    const icons = ['spark', 'code', 'chart'] as const;

    return <Icon name={icons[serviceIndex] || 'spark'} className={className} />;

  },

  ({ serviceIndex, className }: { serviceIndex: number; className?: string }) => {

    const icons = ['chart', 'globe', 'compass'] as const;

    return <Icon name={icons[serviceIndex] || 'chart'} className={className} />;

  },

  ({ serviceIndex, className }: { serviceIndex: number; className?: string }) => {

    const icons = ['compass', 'search', 'chart'] as const;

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
    pageId: 'case-studies' as const,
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



const storyImages = [
  {
    image: publicAsset('/images/model-wearing-beautiful-shade-clothing.jpg'),
    imageAlt: 'Model wearing a stylish outfit',
  },
  {
    image: publicAsset('/images/side-view-man-reading-book.jpg'),
    imageAlt: 'Man reading a book',
  },
  {
    image: publicAsset('/images/young-employee-enjoying-sunny-day.jpg'),
    imageAlt: 'Young employee enjoying a sunny day',
  },
];

const stories = [

  {

    name: 'Daniel Brooks',

    role: 'CTO, Northstar Freight',

    category: 'ENGINEERING WITH CLARITY',

    heading: 'Engineering built around our business',

    ...storyImages[0],

    quote:

      'The difference was having strategy and engineering at the same table. We had a clear plan, visible progress, and a team that understood how our business actually works.',

  },

  {

    name: 'Rahul Kumar',

    role: 'VP of Marketing, MetricPulse Cloud',

    category: 'GROWTH, CONNECTED',

    heading: 'Growth with a clearer direction',

    ...storyImages[1],

    quote:

      'Growth stopped feeling like a collection of disconnected channels. Bringing the experience, analytics, and CRM together gave us a much clearer view of what to do next.',

  },

];

const storySideCards = [
  { id: 'left-outer', side: 'left', size: 'small', imageOffset: 1 },
  { id: 'left-inner', side: 'left', size: 'large', imageOffset: 2 },
  { id: 'right-inner', side: 'right', size: 'large', imageOffset: 1 },
  { id: 'right-outer', side: 'right', size: 'small', imageOffset: 2 },
] as const;



const container = 'mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]';

const heroContainer = 'mx-auto w-full max-w-none px-[66px] py-[66px] lg:px-[82px] lg:py-[82px]';

const focus =

  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4';

const button = `inline-flex min-h-12 items-center justify-center gap-4 rounded-lg px-6 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_#173b3812] ${focus}`;

const primary = `${button} bg-accent text-white hover:bg-[#006969]`;

const secondary = `${button} border border-[#bfcbbd] bg-ivory text-ink hover:border-accent hover:bg-sage`;

const field =

  'mt-2 min-h-12 w-full rounded-xl border border-[#d4dace] bg-ivory px-3.5 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/15';

const heading =

  'font-heading text-[34px] font-bold leading-[1.16] tracking-[-1.2px] md:text-[42px]';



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

      engineering: 'Digital foundations built for performance, reliability, and scale.',

      ai: 'Practical AI built into daily workflows to cut repetitive work.',

      growth: 'Turn high-intent traffic into measurable pipeline and revenue.',

      strategy: 'Clear roadmaps across your growth, operations, and technology.',

    };

    const images: Record<string, string> = {

      engineering: publicAsset('/images/priority-section-card1.jpeg'),

      ai: publicAsset('/images/businesswoman-interacting-with-ai-hologram-office.jpg'),

      growth: publicAsset('/images/goals-target-aspiration-perforated-paper-graph.jpg'),

      strategy: publicAsset('/images/business-strategy-corporation-enterprise-startup-concept.jpg'),

    };

    return { ...p, description: descriptions[p.id], image: images[p.id] };

  });



  const sectionRef = useRef<HTMLElement | null>(null);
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

  const [mobileProgress, setMobileProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const updateDepth = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      if (window.innerWidth < 640) {
        const scrollable = Math.max(1, rect.height - window.innerHeight);
        const p = Math.max(0, Math.min(1, -rect.top / scrollable));
        setMobileProgress(p);
        return;
      }
      const viewportHeight = window.innerHeight;
      cardRefs.current.forEach((wrapper) => {
        const card = wrapper?.querySelector<HTMLElement>('.priority-tilt-card');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > viewportHeight) return;

        const vertical = Math.max(-1, Math.min(1, (rect.top + rect.height / 2 - viewportHeight * 0.52) / (viewportHeight * 0.62)));
        const horizontal = (rect.left + rect.width / 2 - window.innerWidth / 2) / Math.max(1, window.innerWidth / 2);
        const centered = 1 - Math.abs(vertical);
        card.style.setProperty('--card-scroll-x', `${-vertical * 3.5}deg`);
        card.style.setProperty('--card-scroll-y', `${horizontal * 2.5}deg`);
        card.style.setProperty('--card-scroll-z', `${centered * 14}px`);
      });
    };
    const scheduleDepthUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updateDepth);
    };

    window.addEventListener('scroll', scheduleDepthUpdate, { passive: true });
    window.addEventListener('resize', scheduleDepthUpdate);
    updateDepth();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleDepthUpdate);
      window.removeEventListener('resize', scheduleDepthUpdate);
    };
  }, [items.length]);

  const renderPriorityCard = (p: (typeof items)[number]) => (
    <article
      onClick={() => onNavigate(p.pageId)}
      onPointerMove={(event) => {
        if (event.pointerType === 'touch') return;
        const card = event.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        card.style.setProperty('--card-tilt-x', `${(0.5 - y) * 10}deg`);
        card.style.setProperty('--card-tilt-y', `${(x - 0.5) * 12}deg`);
        card.style.setProperty('--card-pointer-x', `${x * 100}%`);
        card.style.setProperty('--card-pointer-y', `${y * 100}%`);
      }}
      onPointerLeave={(event) => {
        const card = event.currentTarget;
        card.style.setProperty('--card-tilt-x', '0deg');
        card.style.setProperty('--card-tilt-y', '0deg');
        card.style.setProperty('--card-pointer-x', '50%');
        card.style.setProperty('--card-pointer-y', '50%');
      }}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onNavigate(p.pageId); } }}
      role="link"
      tabIndex={0}
      className={`priority-tilt-card group flex h-full min-h-[440px] min-[640px]:min-h-[480px] cursor-pointer flex-col rounded-[8px] border border-[#DCE7DE] bg-[#F1F5EF] p-[18px] motion-safe:transition-[transform,border-color,background-color] motion-safe:duration-[250ms] motion-safe:ease-[ease] motion-safe:hover:-translate-y-1 motion-safe:hover:border-accent motion-safe:hover:bg-accent ${focus}`}
    >
      <div className="relative aspect-[4/3] min-[640px]:aspect-square w-full overflow-hidden rounded-[8px]">
        <img
          src={p.id === 'ai' ? publicAsset('/images/ai%20operation.jpg') : p.image}
          alt={p.id === 'ai' ? 'AI automation and operations visual' : p.title}
          loading="lazy"
          className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-[400ms] motion-safe:ease-[ease] motion-safe:group-hover:scale-[1.04]"
        />
      </div>

      <div className="flex flex-1 flex-col px-1">
        <h3
          className={`${p.id === 'ai' ? 'mt-6 min-[640px]:mt-8' : 'mt-5 min-[640px]:mt-6'} font-heading text-[20px] font-medium leading-[1.3] tracking-[-0.01em] text-[#111111] transition-colors group-hover:text-white`}
        >
          {p.title}
        </h3>
        <p className="mt-2 min-h-[45px] text-[15px] font-normal leading-[1.5] text-[#6B6B6B] transition-colors group-hover:text-white/90">
          {p.description}
        </p>
        <span className="mt-auto inline-flex items-center gap-2 pt-5 min-[640px]:pt-6 text-[16px] font-medium text-accent transition-colors group-hover:text-white">
          Explore {p.short}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-[250ms] motion-safe:ease-[ease] motion-safe:group-hover:translate-x-1" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </span>
      </div>
    </article>
  );

  const mobileActiveStep = mobileProgress < 0.25 ? 1 : mobileProgress < 0.55 ? 2 : mobileProgress < 0.85 ? 3 : 4;

  return (

    <section ref={sectionRef} id="priorities" className="scroll-mt-24 bg-white max-[639px]:h-[280vh] max-[639px]:py-0 py-20 lg:py-25">

      <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw] max-[639px]:sticky max-[639px]:top-0 max-[639px]:flex max-[639px]:min-h-[100svh] max-[639px]:flex-col max-[639px]:justify-center max-[639px]:overflow-hidden max-[639px]:py-12">

        <div className="max-w-[640px] mb-6 min-[640px]:mb-10">

          <p className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.13em] text-accent">

            <span className="h-1.5 w-5 rounded-full bg-accent" />

            SOLUTIONS BY PRIORITY

          </p>

          <h2 className="mt-4 font-heading text-[30px] min-[640px]:text-[34px] font-bold leading-[1.16] tracking-[-1.2px] text-ink md:text-[42px]">

            Start With Your Most Pressing <span className="text-accent">Priority Today</span>

          </h2>

        </div>

        {/* Mobile-only scroll-from-right stacked 4-card deck */}
        <div className="relative h-[455px] w-full min-[640px]:hidden">
          {items.map((p, i) => {
            const start = i === 0 ? 0 : (i - 1) * 0.3 + 0.05;
            const end = i === 0 ? 0 : start + 0.26;
            const localProgress = i === 0 ? 1 : Math.max(0, Math.min(1, (mobileProgress - start) / (end - start)));
            const translateX = i === 0 ? 0 : (1 - localProgress) * 108;
            return (
              <div
                key={p.id}
                className="absolute inset-0 will-change-transform"
                style={{
                  transform: `translate3d(${translateX}%, 0, 0)`,
                  zIndex: i + 1,
                }}
              >
                {renderPriorityCard(p)}
              </div>
            );
          })}
        </div>
        <div className="mt-4 flex items-center justify-between text-xs font-semibold text-muted min-[640px]:hidden">
          <span>Scroll to reveal all priorities</span>
          <span className="font-mono text-accent">0{mobileActiveStep} / 04</span>
        </div>

        {/* Tablet & Desktop Grid (unchanged) */}
        <div className="hidden min-[640px]:grid min-[640px]:grid-cols-2 min-[640px]:gap-4 lg:grid-cols-4">

          {items.map((p, i) => (

            <div

              key={p.id}

              ref={(el) => { cardRefs.current[i] = el; }}

              data-index={i}

              className="h-full min-w-0"

              style={{

                opacity: visible[i] ? 1 : 0,

                transform: visible[i] ? 'translateY(0)' : 'translateY(24px)',

                transition: 'opacity 600ms ease-out, transform 600ms ease-out',

                transitionDelay: visible[i] ? `${i * 100}ms` : '0ms',

              }}

            >

              {renderPriorityCard(p)}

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

                              {[[130, 70], [160, 58], [190, 72], [210, 100], [196, 138], [160, 152], [124, 136], [108, 100], [145, 92], [178, 92], [160, 118], [145, 126], [176, 126]].map(([cx, cy], idx) => (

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

  const [activeStoryIndex, setActiveStoryIndex] = useState(0);

  const activeStory = stories[activeStoryIndex];



  useEffect(() => {

    if (currentPage !== 'home') return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce) return;

    const id = window.setInterval(() => {

      setActivePillar((i) => (i + 1) % 4);

    }, 4000);

    return () => window.clearInterval(id);

  }, [currentPage, activePillar]);

  const [engagement, setEngagement] = useState("Let's explore together");

  const [submitted, setSubmitted] = useState(false);

  const [saveError, setSaveError] = useState(false);



  const COOKIE_CONSENT_KEY = 'cookie_consent';
  const COOKIE_CONSENT_MAX_AGE = 60 * 60 * 24 * 365;

  const readCookieConsent = (): CookiePreferences | null => {
    try {
      const match = document.cookie.match(/(?:^|; )cookie_consent=([^;]+)/);
      if (!match) return null;
      const parsed = JSON.parse(decodeURIComponent(match[1])) as Partial<CookiePreferences>;
      if (typeof parsed.analytics !== 'boolean' || typeof parsed.marketing !== 'boolean') return null;
      return {
        necessary: true,
        analytics: parsed.analytics,
        functional: typeof parsed.functional === 'boolean' ? parsed.functional : false,
        marketing: parsed.marketing,
        authorized: true,
        timestamp: typeof parsed.timestamp === 'string' ? parsed.timestamp : new Date().toISOString(),
      };
    } catch {
      return null;
    }
  };

  // Cookie Authorization State
  const [cookieConsent, setCookieConsent] = useState<CookiePreferences>(() => {
    const fromCookie = typeof document !== 'undefined' ? readCookieConsent() : null;
    if (fromCookie) return fromCookie;
    try {
      const stored = localStorage.getItem('nexora_cookie_authorization_v1');
      if (stored) return JSON.parse(stored);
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

  const [cookieBannerOpen, setCookieBannerOpen] = useState(() => !readCookieConsent());

  const [toastMessage, setToastMessage] = useState<string | null>(null);



  useEffect(() => {

    if (toastMessage) {

      const t = setTimeout(() => setToastMessage(null), 4000);

      return () => clearTimeout(t);

    }

  }, [toastMessage]);



  const writeCookieConsent = (prefs: CookiePreferences) => {
    const value = encodeURIComponent(JSON.stringify({
      necessary: true,
      analytics: prefs.analytics,
      marketing: prefs.marketing,
      decidedAt: prefs.timestamp,
    }));
    document.cookie = `${COOKIE_CONSENT_KEY}=${value}; path=/; max-age=${COOKIE_CONSENT_MAX_AGE}; samesite=lax`;
  };

  const handleSaveCookiePreferences = (prefs: Partial<CookiePreferences>) => {
    const updated: CookiePreferences = {
      ...cookieConsent,
      ...prefs,
      necessary: true,
      authorized: true,
      timestamp: new Date().toISOString(),
    };
    setCookieConsent(updated);
    writeCookieConsent(updated);
    try {
      localStorage.setItem('nexora_cookie_authorization_v1', JSON.stringify(updated));
    } catch {
      // storage disabled
    }
    setToastMessage('Cookie preferences saved.');
  };

  useEffect(() => {
    if (!cookieConsent.authorized || !cookieConsent.analytics) return;
    if (document.querySelector('script[data-nexora-analytics="true"]')) return;
    const placeholder = document.createComment('Nexora analytics/marketing scripts load here only after consent. Add real script tags in this effect when available.');
    document.head.appendChild(placeholder);
  }, [cookieConsent.authorized, cookieConsent.analytics]);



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



  const [blogSlug, setBlogSlug] = useState<string | null>(() => {
    const m = window.location.pathname.match(/\/blog\/([^/]+)\/?$/);
    return m ? decodeURIComponent(m[1]) : null;
  });
  const [caseStudySlug, setCaseStudySlug] = useState<string | null>(() => {
    const m = window.location.pathname.match(/\/case-studies\/([^/]+)\/?$/);
    const slug = m ? decodeURIComponent(m[1]) : null;
    return slug && !['freshroute', 'leadline', 'clearplan', 'oneclinic'].includes(slug) ? slug : null;
  });
  const [bgCaseStudySlug, setBgCaseStudySlug] = useState<string | null>(() => {
    const m = window.location.pathname.match(/\/case-studies\/([^/]+)\/?$/);
    const slug = m ? decodeURIComponent(m[1]) : null;
    return slug && ['freshroute', 'leadline', 'clearplan', 'oneclinic'].includes(slug) ? slug : null;
  });

  useEffect(() => {
    const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
    const stripBase = (p: string) => (base && p.startsWith(base) ? (p.slice(base.length) || '/') : p);
    const sync = () => {
      const path = stripBase(window.location.pathname.replace(/\/+$/, '') || '/');
      const bm = path.match(/^\/blog\/([^/]+)$/);
      if (bm) { setCurrentPage('blog'); setBlogSlug(decodeURIComponent(bm[1])); setCaseStudySlug(null); return; }
      if (path === '/blog') { setCurrentPage('blog'); setBlogSlug(null); setCaseStudySlug(null); return; }
      const cm = path.match(/^\/case-studies\/([^/]+)$/);
      if (cm) {
        const slug = decodeURIComponent(cm[1]);
        if (['freshroute', 'leadline', 'clearplan', 'oneclinic'].includes(slug)) {
          setCurrentPage('business-growth-case-study'); setBgCaseStudySlug(slug); setCaseStudySlug(null); setBlogSlug(null); return;
        }
        setCurrentPage('case-studies'); setCaseStudySlug(slug); setBgCaseStudySlug(null); setBlogSlug(null); return;
      }
      if (path === '/case-studies') { setCurrentPage('case-studies'); setCaseStudySlug(null); setBgCaseStudySlug(null); setBlogSlug(null); return; }
      const map: Record<string, PageId> = {
        '/': 'home',
        '/what-we-do': 'what-we-do-overview',
        '/business-growth-consulting': 'business-growth-consulting',
        '/tech-engineering': 'tech-engineering',
        '/ai-automation': 'ai-automation',
        '/digital-growth': 'digital-growth',
        '/solutions': 'solutions',
        '/case-studies': 'case-studies',
        '/about-us': 'about-us',
        '/careers': 'careers',
        '/partners': 'partners',
        '/contact': 'contact',
        '/terms': 'terms',
        '/terms-and-conditions': 'terms',
        '/privacy': 'privacy',
        '/privacy-policy': 'privacy',
        '/cookies': 'cookies',
        '/cookies-policy': 'cookies',
      };
      const page = map[path] || 'home';
      setCurrentPage(page);
      setBlogSlug(null);
      setCaseStudySlug(null);
      setBgCaseStudySlug(null);
    };
    sync();
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  const handleNavigate = (page: PageId, slug?: string) => {
    setCurrentPage(page);
    setBlogSlug(page === 'blog' ? (slug ?? null) : null);
    setCaseStudySlug(page === 'case-studies' ? (slug ?? null) : null);
    setBgCaseStudySlug(page === 'business-growth-case-study' ? (slug ?? null) : null);
    const pathMap: Record<PageId, string> = {
      home: '/',
      'what-we-do-overview': '/what-we-do',
      'business-growth-consulting': '/business-growth-consulting',
      'business-growth-case-study': slug ? `/case-studies/${slug}` : '/business-growth-consulting',
      'tech-engineering': '/tech-engineering',
      'ai-automation': '/ai-automation',
      'digital-growth': '/digital-growth',
      solutions: '/solutions',
      blog: slug ? `/blog/${slug}` : '/blog',
      'case-studies': slug ? `/case-studies/${slug}` : '/case-studies',
      'about-us': '/about-us',
      careers: '/careers',
      partners: '/partners',
      contact: '/contact',
      terms: '/terms-and-conditions',
      privacy: '/privacy-policy',
      cookies: '/cookies-policy',
    };
    const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
    const next = base + (pathMap[page] || '/');
    if (window.location.pathname !== next) window.history.pushState({}, '', next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };



  const current = pillars[activePillar];

  return (

    <div className="min-h-screen overflow-x-clip bg-ivory font-sans text-ink selection:bg-[#c6dfd2]">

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

        onBookCall={currentPage === 'what-we-do-overview' ? () => scrollTo('services-contact') : handleBookCall}
        hasDarkHero={currentPage === 'blog' && !blogSlug}


      />



      {/* Main View Router */}

      <main className={currentPage === 'home' || currentPage === 'tech-engineering' || currentPage === 'ai-automation' || currentPage === 'digital-growth' || currentPage === 'business-growth-consulting' || currentPage === 'case-studies' || (currentPage === 'blog' && !blogSlug) || currentPage === 'about-us' || currentPage === 'contact' || currentPage === 'what-we-do-overview' || currentPage === 'solutions' ? '' : 'pt-[84px]'}>

        {currentPage === 'home' && (

          <>

            {/* HERO */}
            <section className="relative isolate flex min-h-[min(100svh,820px)] items-center overflow-hidden bg-[#031516] text-white pt-[96px] pb-10 lg:min-h-[min(100svh,860px)] lg:h-auto lg:pt-[104px] lg:pb-12">
              <img
                src={publicAsset('/images/home-hero-vision.jpg')}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-right"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(3,21,22,0.58) 0%, rgba(3,21,22,0.22) 45%, rgba(3,21,22,0) 72%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[#031516]/65 lg:bg-transparent"
              />
              <div className="relative z-10 mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
                <div className="flex min-h-[calc(100svh-128px)] flex-col justify-between max-w-[820px] lg:block lg:min-h-0 xl:max-w-[880px]">
                  <div>
                  <p className="hero-reveal flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-sand" style={{ animationDelay: '0ms' }}>
                    <span aria-hidden="true" className="inline-block h-[2px] w-6 rounded-full bg-sand" />
                    <span>STRATEGY · ENGINEERING · AUTOMATION · GROWTH</span>
                  </p>
                  <h1 className="mt-6 max-w-[980px] font-heading text-[36px] font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-[44px] lg:text-[52px] xl:text-[58px]">
                    <span className="hero-reveal block [text-wrap:balance]" style={{ animationDelay: '120ms' }}>
                      Integrated Growth Systems for Forward-Looking Companies
                    </span>
                    <span
                      className="hero-reveal mt-1 block [text-wrap:balance] text-[#F7EAD2] sm:mt-2"
                      style={{ animationDelay: '260ms' }}
                    >
                      To Accelerate Execution.
                    </span>
                  </h1>
                  <p className="hero-reveal mt-7 hidden max-w-[640px] text-[16px] font-normal leading-[1.8] text-[#C5DBD6]/90 sm:text-[17px] lg:block" style={{ animationDelay: '400ms' }}>
                    Bridge strategic direction with hands-on build execution, stronger demand capture, and dependable systems engineered to grow alongside your business.
                  </p>
                  </div>
                  <div className="mt-auto pt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 lg:mt-10 lg:pt-0">
                    <button
                      onClick={handleBookCall}
                      className="hero-reveal group inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-[8px] bg-sand px-7 py-3.5 text-[15px] font-semibold text-[#082523] shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand focus-visible:ring-offset-2 focus-visible:ring-offset-[#031516] sm:w-auto"
                      style={{ animationDelay: '520ms' }}
                    >
                      <span>Book a Strategy Call</span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-[2px] group-hover:translate-x-[2px]" aria-hidden="true">
                        <path d="M7 17 17 7M7 7h10v10" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleNavigate('what-we-do-overview')}
                      className="hero-reveal hero-reveal--right group inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-[8px] border border-white/35 bg-transparent px-7 py-3.5 text-[15px] font-medium text-white transition duration-200 hover:-translate-y-0.5 hover:border-white/65 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand focus-visible:ring-offset-2 focus-visible:ring-offset-[#031516] sm:w-auto"
                      style={{ animationDelay: '640ms' }}
                    >
                      <span>Explore What We Do</span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[3px]" aria-hidden="true">
                        <path d="M5 12h14m-6-6 6 6-6 6" />
                      </svg>
                    </button>
                  </div>
                  <div className="mt-9 hidden max-w-[820px] gap-4 sm:grid-cols-3 sm:gap-x-6 lg:grid lg:gap-x-8 sm:gap-y-4">
                    {[
                      { icon: 'code' as const, title: 'Zero Technical Debt', sub: '99.99% uptime, sub-second speed' },
                      { icon: 'spark' as const, title: 'AI-First Operations', sub: 'Custom agents & workflows' },
                      { icon: 'chart' as const, title: 'Predictable Lead Acquisition', sub: 'Funnels, GA4 & CRM attribution' },
                    ].map((item, index) => (
                      <div
                        key={item.title}
                        className={`hero-value-enter flex items-start gap-3 min-w-0 ${index % 2 ? 'hero-value-enter--right' : ''}`}
                        style={{ animationDelay: `${760 + index * 120}ms` }}
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-white/10 text-[#7ed9cb]">
                          <Icon name={item.icon} className="h-5 w-5" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[15px] font-medium leading-[1.25] text-white">{item.title}</span>
                          <span className="mt-0.5 block text-[12.5px] font-normal leading-[1.45] text-[#C5DBD6]/85">{item.sub}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <SolutionsByPrioritySection onNavigate={handleNavigate} />



            {/* CORE SERVICES */}

            <section id="capabilities" className="scroll-mt-20 py-20 lg:py-24">

              <div className={container}>

                <div className="max-w-[760px]">

                  <Eyebrow>Core Capabilities</Eyebrow>

                  <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.16] tracking-[-1.2px] text-ink md:text-[42px]">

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

                      document.getElementById(`tab-${pillars[next].id}`)?.focus();

                    }}

                    className="hidden lg:flex lg:h-full lg:w-[320px] lg:flex-col lg:gap-1 lg:self-stretch lg:overflow-visible lg:pb-0"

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

                          onClick={() => { setActivePillar(i); }}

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

                  >

                    {(() => {

                      const IconComp = pillarIcons[activePillar];

                      const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

                      return (

                        <div
                          key={current.id}
                          onClick={() => { if (window.innerWidth < 1024) handleNavigate(current.pageId); }}
                          className="group relative h-full min-h-[440px] cursor-pointer overflow-hidden rounded-[8px] bg-[#163632] shadow-[0_24px_70px_rgba(18,38,36,0.18)] md:min-h-[500px] lg:min-h-[560px] lg:cursor-default"
                        >

                          <div className="absolute inset-0">

                            <img

                              src={current.image}

                              alt={current.name}

                              loading="eager"

                              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"

                            />

                          </div>

                          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,24,22,0.22)_0%,rgba(8,24,22,0.52)_46%,rgba(8,24,22,0.94)_100%)] lg:bg-[linear-gradient(180deg,rgba(8,24,22,0.06)_0%,rgba(8,24,22,0.22)_46%,rgba(8,24,22,0.86)_100%)]" />

                          <div className="absolute inset-0 rounded-[8px] ring-1 ring-inset ring-white/10" />



                          <div className="relative flex h-full flex-col justify-end p-6 sm:p-8 lg:p-10">

                            <div className="w-full">

                              <div className="mb-4 flex flex-nowrap items-center gap-2 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden" style={reduce ? undefined : { animation: 'coreFadeUp 450ms ease-out both', animationDelay: '60ms' }}>

                                {current.tags.slice(0, 3).map((tag, si) => (

                                  <span key={tag} className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/40 bg-transparent px-3 py-1 text-[11.5px] font-medium text-white">

                                    <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full">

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

                              <button
                                type="button"
                                onClick={() => handleNavigate(current.pageId)}
                                className={`mt-5 max-lg:hidden inline-flex min-h-11 items-center gap-2 rounded-[8px] bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(0,128,128,0.28)] transition-colors hover:bg-[#006a6a] ${focus}`}
                                style={reduce ? undefined : { animation: 'coreFadeUp 450ms ease-out both', animationDelay: '240ms' }}
                              >
                                Explore {current.link}
                                <Icon name="chevron-right" className="h-4 w-4" />
                              </button>



                              <div className="mt-6 flex gap-3" aria-label="Service progress">

                                {pillars.map((p, i) => (

                                  <button
                                    key={p.id}
                                    onClick={(e) => { e.stopPropagation(); setActivePillar(i); }}
                                    aria-label={`Show ${p.name}`}
                                    className="group/seg relative h-[3px] flex-1 overflow-hidden rounded-[2px] bg-white/60"
                                  >
                                    <span
                                      className="absolute inset-y-0 left-0 bg-accent"
                                      style={{
                                        width: i < activePillar || (reduce && i === activePillar) ? '100%' : '0%',
                                      }}
                                    />
                                    {i === activePillar && !reduce && (
                                      <span className="absolute inset-y-0 left-0 bg-accent" style={{ animation: 'coreProgress 4s linear forwards' }} />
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
                  <h2 className="mt-4 max-w-[460px] font-heading text-[34px] font-bold leading-[1.16] tracking-[-1.2px] text-ink md:text-[42px]">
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

            <section
              id="stories"
              className="scroll-mt-24 overflow-hidden bg-[#eaf2ed] px-5 py-14 sm:px-8 lg:px-10 lg:py-20"
            >
              <div className="relative z-10 mx-auto mb-8 max-w-[960px] text-center sm:mb-10">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                  CLIENT STORIES
                </p>
                <h2 className="mt-3 font-heading text-[34px] font-bold leading-[1.16] tracking-[-1.2px] text-ink md:text-[42px]">
                  Real outcomes, built together.
                </h2>
              </div>
              <div className="relative mx-auto flex max-w-[1400px] items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute left-[6%] right-[6%] top-1/2 z-0 hidden h-5 -translate-y-1/2 rounded-full bg-white shadow-sm min-[1440px]:block"
                />
                {storySideCards.map((card) => (
                  <div
                    key={card.id}
                    aria-hidden="true"
                    className={`absolute top-1/2 z-10 hidden -translate-y-1/2 overflow-hidden border-[9px] border-white bg-white shadow-[0_16px_38px_rgba(35,38,38,0.14)] min-[1440px]:block ${card.side === 'left'
                      ? card.size === 'small'
                        ? 'left-[1.2%] h-[40%] w-[6.1%] rounded-[8px]'
                        : 'left-[8.1%] h-[66%] w-[8.1%] rounded-[8px]'
                      : card.size === 'small'
                        ? 'right-[1.2%] h-[40%] w-[6.1%] rounded-[8px]'
                        : 'right-[8.1%] h-[66%] w-[8.1%] rounded-[8px]'
                      }`}
                  >
                    <img
                      src={storyImages[(activeStoryIndex + card.imageOffset) % storyImages.length].image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                ))}
                <article className="relative z-20 grid w-full max-w-[900px] overflow-hidden rounded-[8px] bg-white p-3 shadow-[0_24px_70px_rgba(35,38,38,0.14)] sm:p-4 lg:min-h-[440px] lg:grid-cols-[0.92fr_1.08fr] lg:gap-2">
                  <div className="order-2 flex flex-col px-5 py-6 sm:px-8 sm:py-8 lg:order-1 lg:px-7 lg:py-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.17em] text-accent">
                      {activeStory.category}
                    </p>
                    <h3 className={`mt-3 max-w-[380px] font-heading text-[27px] ${activeStory.heading === 'Engineering built around our business' ? 'font-medium' : 'font-semibold'} leading-[1.12] tracking-[-1.2px] text-[#12243a] sm:text-[32px] lg:text-[32px]`}>
                      {activeStory.heading}
                    </h3>
                    <blockquote className="mt-5 max-w-[410px] font-sans text-[18px] leading-[1.6] text-[#172a42] sm:mt-6 sm:text-[19px] lg:text-[20px]">
                      &ldquo;{activeStory.quote}&rdquo;
                    </blockquote>

                    <footer className="mt-5 flex flex-wrap gap-2 sm:mt-auto sm:pt-5">
                      <span className="rounded-md bg-[#f0f2f3] px-3 py-1.5 text-xs font-semibold text-[#27384b]">
                        {activeStory.name}
                      </span>
                      <span className="rounded-md bg-[#f0f2f3] px-3 py-1.5 text-xs text-[#52606d]">
                        {activeStory.role}
                      </span>
                    </footer>
                    <div className="mt-4 flex items-center justify-between border-t border-[#edf0f2] pt-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                        Client story
                      </span>
                      <div className="flex items-center gap-2" role="group" aria-label="Client story navigation">
                        <span className="mr-1 font-mono text-xs font-medium text-muted" aria-live="polite">
                          0{activeStoryIndex + 1} / 0{stories.length}
                        </span>
                        <button
                          type="button"
                          aria-label="Previous client story"
                          onClick={() => setActiveStoryIndex((index) => (index - 1 + stories.length) % stories.length)}
                          className={`flex h-10 w-10 items-center justify-center rounded-full bg-[#14263a] text-white transition-colors hover:bg-accent ${focus}`}
                        >
                          <Icon name="chevron-right" className="rotate-180" />
                        </button>
                        <button
                          type="button"
                          aria-label="Next client story"
                          onClick={() => setActiveStoryIndex((index) => (index + 1) % stories.length)}
                          className={`flex h-10 w-10 items-center justify-center rounded-full bg-[#14263a] text-white transition-colors hover:bg-accent ${focus}`}
                        >
                          <Icon name="chevron-right" />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="order-1 relative min-h-[300px] overflow-hidden rounded-[8px] bg-sage sm:min-h-[390px] lg:order-2 lg:min-h-[408px]">
                    <img
                      src={activeStory.image}
                      alt={activeStory.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover object-center"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-5 pb-5 pt-16 sm:px-7 sm:pb-7">
                      <p className="font-heading text-lg font-semibold text-white sm:text-xl">
                        {activeStory.name}
                      </p>
                      <p className="mt-1 text-sm text-white/85">{activeStory.role}</p>
                    </div>
                  </div>
                </article>
              </div>
            </section>



            {/* INSIGHTS */}

            <section id="insights" className="scroll-mt-20 bg-[#eeece7] py-16 lg:py-20">
              <div className={container}>
                <div className="max-w-2xl">
                  <Eyebrow>INSIGHTS &amp; IDEAS</Eyebrow>
                  <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.16] tracking-[-1.2px] text-ink md:text-[42px]">
                    Practical thinking for teams building and growing.
                  </h2>
                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8 lg:mt-14 lg:gap-10">
                  {getAllPosts().slice(0, 2).map((post) => (
                    <article key={post.slug} className="group min-w-0 rounded-[14px] bg-white p-4 shadow-[0_12px_36px_rgba(35,38,38,0.07)] sm:p-5">
                      <button onClick={() => handleNavigate('blog', post.slug)} className="block w-full text-left" aria-label={`Read: ${post.title}`}>
                        <div className="aspect-[2.15/1] overflow-hidden rounded-[8px] bg-[#e8e6e1]">
                          <img
                            src={post.image}
                            alt={post.imageAlt}
                            loading="lazy"
                            decoding="async"
                            onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; (e.currentTarget.nextElementSibling as HTMLElement | null)?.classList.remove('hidden'); }}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                          />
                          <div className="hidden h-full w-full items-center justify-center bg-gradient-to-br from-[#173b38] to-[#008080] p-6 text-center text-sm font-semibold text-white">{post.category}</div>
                        </div>
                        <div className="px-1 pb-3 pt-7 sm:px-2 sm:pt-8">
                          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{post.category}</p>
                          <h3 className="mt-3 font-heading text-[20px] font-medium leading-[1.36] tracking-[-0.015em] text-[#111111] sm:text-[22px]">
                            {post.title}
                          </h3>
                          <p className="mt-3 line-clamp-2 max-w-[560px] text-[15px] leading-7 text-muted">{post.excerpt}</p>
                          <p className="mt-2 text-sm text-[#9a9a94]">{new Date(post.date + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                          <span className={`mt-3 inline-flex w-fit items-center gap-2 text-sm font-semibold text-accent underline decoration-accent/40 underline-offset-4 transition-colors group-hover:text-[#006969] ${focus}`}>
                            Read more
                            <Icon name="arrow" className="h-4 w-4 -rotate-45" />
                          </span>
                        </div>
                      </button>
                    </article>
                  ))}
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

                  <h2 className="mt-5 max-w-[600px] font-heading text-[34px] font-bold leading-[1.16] tracking-[-1.2px] text-white md:text-[42px]">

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

                    className={`${primary} mt-8 max-lg:hidden`}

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

            {/* CAREERS */}
            <section id="careers" className="overflow-hidden border-y border-line bg-[#f7f5ef] py-14 lg:py-20">
              <div className={`${container} grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-x-16 lg:gap-y-6`}>
                <div className="max-w-xl lg:col-start-1 lg:row-start-1 lg:self-end">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                    JOIN OUR TEAM
                  </p>
                  <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.16] tracking-[-1.2px] text-ink md:text-[42px]">
                    Build your <span className="text-accent">career</span>. Make work that matters.
                  </h2>
                </div>

                <div className="relative mx-auto w-full max-w-[620px] pb-5 pl-5 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center">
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
                    src={publicAsset('/images/look-studio-ywQGGrC4o2A-unsplash.jpg')}
                    alt="Colleagues celebrating together at a team meetup"
                    loading="lazy"
                    decoding="async"
                    style={{ clipPath: 'url(#career-photo-clip)' }}
                    className="relative z-10 h-[300px] w-full object-cover shadow-[0_24px_60px_rgba(23,59,56,0.16)] sm:h-[360px] lg:h-[410px]"
                  />
                  <div className="absolute left-0 top-8 z-20 flex items-center gap-3 rounded-xl border border-line bg-ivory px-4 py-3 shadow-[0_12px_30px_rgba(23,59,56,0.12)]">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-sage text-accent">
                      <Icon name="users" className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-[10px] font-semibold tracking-[0.12em] text-accent">
                        COLLABORATIVE TEAMS
                      </span>
                      <span className="mt-0.5 block text-xs font-medium text-ink">
                        Work that ships and matters
                      </span>
                    </span>
                  </div>
                  <div className="absolute -bottom-1 right-4 z-20 rounded-xl border border-line bg-white/95 px-4 py-3 shadow-[0_12px_30px_rgba(23,59,56,0.12)] backdrop-blur-sm sm:right-8">
                    <p className="text-xs font-semibold text-ink">Bring your perspective</p>
                    <p className="mt-1 text-[11px] text-muted">Engineering · AI · Growth</p>
                  </div>
                </div>

                <div className="max-w-xl lg:col-start-1 lg:row-start-2 lg:self-start">
                  <p className="max-w-[480px] text-sm leading-7 text-muted sm:text-base">
                    Work alongside thoughtful engineers, AI specialists, and growth strategists to
                    solve meaningful challenges for ambitious businesses-with room to learn and
                    take ownership.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleNavigate('careers')}
                    className={`${primary} mt-6 rounded-[10px]`}
                  >
                    Explore Careers
                    <Icon name="arrow" className="h-4 w-4 -rotate-45" />
                  </button>
                </div>
              </div>
            </section>

          </>

        )}



        {/* WHAT WE DO PAGES */}

        {currentPage === 'what-we-do-overview' && (

          <WhatWeDoOverview onNavigate={handleNavigate} onBookCall={() => scrollTo('services-contact')} />

        )}



        {currentPage === 'business-growth-consulting' && (

          <BusinessGrowthPage onNavigate={handleNavigate} onBookCall={handleBookCall} />

        )}

        {currentPage === 'business-growth-case-study' && bgCaseStudySlug && (
          <BusinessGrowthCaseStudyPage slug={bgCaseStudySlug} onNavigate={handleNavigate} />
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

          <BlogPage slug={blogSlug} onNavigate={handleNavigate} onBookCall={handleBookCall} />

        )}



        {currentPage === 'case-studies' && (

          <CaseStudiesPage slug={caseStudySlug} onNavigate={handleNavigate} onBookCall={handleBookCall} />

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



        {/* LEGAL PAGES (Terms, Privacy & Cookies) */}

        {(currentPage === 'terms' || currentPage === 'privacy' || currentPage === 'cookies') && (

          <LegalPage

            page={currentPage as 'terms' | 'privacy' | 'cookies'}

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



















