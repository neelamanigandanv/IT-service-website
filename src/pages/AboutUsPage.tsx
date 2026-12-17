import { useEffect, useRef, useState } from 'react';
import { Icon } from '../components/icons';
import { PageId } from '../types';
import { mountWaveBackground } from '../components/wave-background.js';

interface PageProps {
  onNavigate: (page: PageId) => void;
  onBookCall: () => void;
}

export function AboutUsPage({ onNavigate, onBookCall }: PageProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const heroCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const canvas = heroCanvasRef.current;
    if (!hero || !canvas) return;
    return mountWaveBackground(hero, canvas);
  }, []);

  const stats = [
    { value: '166+', label: 'Projects Delivered' },
    { value: '93', label: 'Clients Globally' },
    { value: '98%', label: 'Client Satisfaction', highlight: true },
    { value: '24h', label: 'Avg. Response to Kickoff' },
  ];

  const heroPoints = [
    { icon: 'code', title: 'Zero Technical Debt', desc: '99.99% uptime, sub-second speed' },
    { icon: 'spark', title: 'AI-First Operations', desc: 'Custom agents & workflows' },
    { icon: 'chart', title: 'Predictable Lead Acquisition', desc: 'Funnels, GA4 & CRM attribution' },
  ] as const;

  const beyondItems = [
    {
      number: '01',
      eyebrow: 'EMERGING TECHNOLOGIES',
      title: 'Find the opportunity in what comes next',
      description:
        'Explore new capabilities and apply them where they can create meaningful business value.',
    },
    {
      number: '02',
      eyebrow: 'INTELLIGENT SYSTEMS',
      title: 'Turn intelligence into confident action',
      description:
        'Bring data, automation, and AI together to help teams work and decide with confidence.',
    },
    {
      number: '03',
      eyebrow: 'NEW WAYS OF THINKING',
      title: 'Rethink the challenge. Redesign the possible.',
      description:
        'Challenge assumptions and find fresh approaches to tomorrow\'s business needs.',
    },
    {
      number: '04',
      eyebrow: 'FUTURE-READY FOUNDATIONS',
      title: 'Build systems that adapt as you grow',
      description:
        'Design flexible platforms and processes that evolve with your business and the market.',
    },
  ];

  const teamMembers = [
    {
      name: 'Elena Rostova',
      role: 'CEO & Co-Founder',
      bio: 'Former VP of Growth at scale-ups; 12+ years building connected revenue and attribution engines.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
      social: {
        linkedin: '#',
        website: '#',
      },
    },
    {
      name: 'Marcus Vance',
      role: 'CTO & Co-Founder',
      bio: 'Ex-Principal Distributed Systems Architect; veteran of 20+ zero-downtime enterprise platform modernizations.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
      social: {
        linkedin: '#',
        github: '#',
      },
    },
    {
      name: 'Dr. Aris Thorne',
      role: 'Head of Applied AI',
      bio: 'PhD in Machine Learning; specializes in enterprise agentic workflows, private LLM deployments, and safety guardrails.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
      social: {
        linkedin: '#',
        website: '#',
      },
    },
    {
      name: 'Jordan Lee',
      role: 'Head of Client Delivery',
      bio: 'Leads cross-functional delivery pods, keeping strategy, engineering, and growth work aligned from kickoff to launch.',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
      social: {
        linkedin: '#',
        website: '#',
      },
    },
  ];

  type PrincipleIcon = 'code' | 'spark' | 'chart' | 'shield';
  type Principle = {
    number: string;
    label: string;
    icon: PrincipleIcon;
    title: string;
    description: string;
    tagLine: string;
    illustration: 'engineering' | 'ai' | 'growth' | 'accountability';
    image: string;
  };

  const principles: Principle[] = [
    {
      number: '01',
      label: 'ENGINEERING',
      icon: 'code',
      title: 'Zero Technical Debt by Default',
      description:
        'Clean, scalable code engineered for 99.9% uptime and sub-second speed rather than quick, fragile patches.',
      tagLine: 'SCALABLE · FAST · MAINTAINABLE',
      illustration: 'engineering',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80',
    },
    {
      number: '02',
      label: 'APPLIED AI',
      icon: 'spark',
      title: 'Practical AI Over Hype',
      description:
        'Focused automation, intelligent document processing, and internal copilots that cut manual work safely.',
      tagLine: 'AUTOMATION · DOCUMENTS · COPILOTS',
      illustration: 'ai',
      image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?auto=format&fit=crop&w=1400&q=80',
    },
    {
      number: '03',
      label: 'GROWTH',
      icon: 'chart',
      title: 'Measurable Growth & Attribution',
      description:
        'Conversion funnels, GA4/HubSpot tracking, and campaigns tied to real pipeline and ROAS.',
      tagLine: 'FUNNELS · GA4 · HUBSPOT',
      illustration: 'growth',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80',
    },
    {
      number: '04',
      label: 'ACCOUNTABILITY',
      icon: 'shield',
      title: 'End-to-End Ownership',
      description:
        'Clear scoping and delivery from initial audit and roadmap to launch and ongoing support.',
      tagLine: 'SCOPING · DELIVERY · SUPPORT',
      illustration: 'accountability',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80',
    },
  ];

  const serviceAreas: Array<{
    icon: 'compass' | 'code' | 'spark' | 'chart';
    title: string;
    desc: string;
    page: PageId;
    image: string;
  }> = [
    {
      icon: 'compass',
      title: 'Business Growth & Consulting',
      desc: 'Strategy, offer packaging, unit economics, and execution roadmaps for teams ready to scale.',
      page: 'business-growth-consulting',
      image:
        'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
    },
    {
      icon: 'code',
      title: 'Tech & Engineering',
      desc: 'Web apps, portals, eCommerce platforms, CRM engineering, API integrations, and cloud infrastructure.',
      page: 'tech-engineering',
      image:
        'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
    },
    {
      icon: 'spark',
      title: 'AI Automation & Intelligent Solutions',
      desc: 'Workflow automation, AI agents, document processing, and internal knowledge-search copilots.',
      page: 'ai-automation',
      image:
        'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?auto=format&fit=crop&w=1200&q=80',
    },
    {
      icon: 'chart',
      title: 'Digital Growth & Experience',
      desc: 'SEO, performance marketing, CRO, analytics, attribution, and conversion copywriting.',
      page: 'digital-growth',
      image:
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    },
  ];

  const discoverCards: Array<{
    label: string;
    title: string;
    description: string;
    image: string;
    action: PageId;
    cta: string;
    icon: 'compass' | 'star' | 'file-text';
  }> = [
    {
      label: 'Our Services',
      title: 'What We Do',
      description: 'Strategy, software, automation, and growth under one accountable team.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
      action: 'what-we-do-overview',
      cta: 'Explore Services',
      icon: 'compass',
    },
    {
      label: 'Case Studies',
      title: 'Work',
      description: 'Real projects, real results, and client outcomes across every practice.',
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
      action: 'case-studies',
      cta: 'View Case Studies',
      icon: 'star',
    },
    {
      label: 'Perspectives',
      title: 'Insights',
      description: 'Playbooks on AI engineering, modernization, growth strategy, and digital transformation.',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
      action: 'blog',
      cta: 'Read Insights',
      icon: 'file-text',
    },
  ];


  function PrincipleIllustration({
    kind,
    className = '',
  }: {
    kind: Principle['illustration'];
    className?: string;
  }) {
    const stroke = '#7FD6CB';
    const common = {
      fill: 'none',
      stroke,
      strokeWidth: 1,
      strokeLinecap: 'round' as const,
      strokeLinejoin: 'round' as const,
    };
    return (
      <svg viewBox="0 0 220 180" className={className} aria-hidden="true">
        {kind === 'engineering' && (
          <g {...common}>
            <rect x="26" y="34" width="118" height="78" rx="6" />
            <path d="M26 52h118" />
            <path d="M42 68h34M42 80h52M42 92h26M84 92h28" />
            <rect x="78" y="72" width="118" height="78" rx="6" />
            <path d="M78 90h118" />
            <path d="M94 108h28M132 108h34M94 120h54M94 132h22M124 132h36" />
            <circle cx="190" cy="58" r="4" fill={stroke} stroke="none" />
          </g>
        )}
        {kind === 'ai' && (
          <g {...common}>
            <circle cx="52" cy="52" r="10" />
            <circle cx="118" cy="36" r="10" />
            <circle cx="168" cy="74" r="10" />
            <circle cx="142" cy="132" r="10" />
            <circle cx="68" cy="132" r="10" />
            <circle cx="110" cy="88" r="14" />
            <path d="M61 58l35 20M100 76 72 122M120 98l14 24M124 84l34-6M110 74l6-28M62 56l46-16M78 132h54M158 82l-10 40" />
            <circle cx="110" cy="88" r="4" fill={stroke} stroke="none" />
          </g>
        )}
        {kind === 'growth' && (
          <g {...common}>
            <path d="M30 146h168M30 146V28" />
            <rect x="52" y="108" width="18" height="38" rx="2" />
            <rect x="84" y="88" width="18" height="58" rx="2" />
            <rect x="116" y="68" width="18" height="78" rx="2" />
            <rect x="148" y="46" width="18" height="100" rx="2" />
            <path d="M52 96l32-24 32-14 48-28" />
            <path d="m152 30 12 0 0 12" />
            <circle cx="164" cy="30" r="4" fill={stroke} stroke="none" />
          </g>
        )}
        {kind === 'accountability' && (
          <g {...common}>
            <path d="M170 140a78 78 0 0 0 0-110" />
            <path d="M150 126a58 58 0 0 0 0-82" />
            <path d="M130 112a38 38 0 0 0 0-54" />
            <path d="M110 98a18 18 0 0 0 0-26" />
            <path d="M110 85h70" />
            <path d="M110 85l42-42" />
            <circle cx="152" cy="43" r="4" fill={stroke} stroke="none" />
          </g>
        )}
      </svg>
    );
  }

  function HowWeThinkPanels({ items }: { items: Principle[] }) {
    const [active, setActive] = useState(items[0]?.number ?? '01');
    const [reduceMotion, setReduceMotion] = useState(false);
    const hoverTimer = useRef<number | null>(null);

    useEffect(() => {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      const onChange = () => setReduceMotion(mq.matches);
      onChange();
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }, []);

    const activate = (id: string) => {
      if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
      setActive(id);
    };
    const scheduleActivate = (id: string) => {
      if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
      hoverTimer.current = window.setTimeout(() => setActive(id), reduceMotion ? 0 : 80);
    };
    const clearHover = () => {
      if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    };

    return (
      <div
        className="flex flex-col gap-3 min-[768px]:h-[460px] min-[768px]:flex-row lg:h-[560px]"
        onMouseLeave={clearHover}
      >
        {items.map((p) => {
          const isActive = active === p.number;
          const panelId = `principle-panel-${p.number}`;
          const contentId = `principle-content-${p.number}`;
          return (
            <button
              key={p.number}
              id={panelId}
              type="button"
              aria-expanded={isActive}
              aria-controls={contentId}
              onClick={() => activate(p.number)}
              onMouseEnter={() => scheduleActivate(p.number)}
              onFocus={() => activate(p.number)}
              className={[
                'group relative flex overflow-hidden rounded-[8px] border border-white/15 text-left shadow-[0_10px_30px_rgba(0,0,0,0.12)]',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
                reduceMotion ? '' : 'transition-[flex-grow,min-height] duration-500 ease-in-out',
                isActive ? 'min-[768px]:flex-[5.5]' : 'min-[768px]:flex-[1.1]',
                isActive ? 'min-h-[420px]' : 'min-h-[84px] min-[768px]:min-h-0',
              ].join(' ')}
            >
              <img
                src={p.image}
                alt=""
                aria-hidden="true"
                className={[
                  'absolute inset-0 h-full w-full object-cover',
                  reduceMotion ? '' : 'transition-[transform,opacity] duration-700 ease-out',
                  isActive ? 'scale-100 opacity-100' : 'scale-105 opacity-[0.72]',
                ].join(' ')}
              />
              <div
                className={[
                  'absolute inset-0',
                  isActive
                    ? 'bg-[linear-gradient(180deg,rgba(0,0,0,0.12)_0%,rgba(0,0,0,0.22)_35%,rgba(0,0,0,0.78)_100%)]'
                    : 'bg-[linear-gradient(180deg,rgba(0,0,0,0.35)_0%,rgba(0,0,0,0.55)_100%)]',
                ].join(' ')}
              />

              <div className={`relative z-10 flex h-full w-full flex-col p-6 md:p-7 ${isActive ? '' : 'min-[768px]:justify-between'}`}>
                {/* Top-left icon / collapsed meta */}
                <div className={`flex ${isActive ? 'items-start' : 'items-center gap-3 min-[768px]:flex-col min-[768px]:items-start min-[768px]:gap-3'}`}>
                  {!isActive && (
                    <span className="font-mono text-[13px] font-medium tracking-[0.08em] text-white/90">
                      {p.number}
                    </span>
                  )}
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-black/20 text-white backdrop-blur-[2px]">
                    <Icon name={p.icon} className="h-4 w-4" />
                  </span>
                  {!isActive && (
                    <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-white/75 min-[768px]:hidden">
                      {p.label}
                    </span>
                  )}
                </div>

                {!isActive && (
                  <div className="hidden min-[768px]:mt-auto min-[768px]:block">
                    <span
                      className="block font-mono text-[12px] uppercase tracking-[0.14em] text-white/75"
                      style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                    >
                      {p.label}
                    </span>
                  </div>
                )}

                {/* Active content bottom-left */}
                <div
                  id={contentId}
                  className={[
                    isActive ? 'mt-auto block pt-10' : 'hidden min-[768px]:hidden',
                  ].join(' ')}
                >
                  <div
                    className={[
                      'max-w-[560px]',
                      isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none',
                      reduceMotion ? '' : 'transition-all duration-300 ease-out delay-75',
                    ].join(' ')}
                  >
                    <p className="mb-3 font-mono text-[12px] uppercase tracking-[0.14em] text-white/75">{p.label}</p>
                    <h3
                      className="max-w-[560px] font-heading text-[30px] font-bold leading-[1.08] tracking-[-0.02em] text-white md:text-[36px] lg:text-[42px]"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      {p.title}
                    </h3>
                    <p className="mt-4 max-w-[480px] text-[16px] leading-[1.75] text-white/88">
                      {p.description}
                    </p>
                    <p className="mt-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-white/75">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-white/80" />
                      {p.tagLine}
                    </p>
                  </div>
                </div>
              </div>

              {!isActive && <span className="sr-only">{p.title}</span>}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="bg-ivory text-ink">
      {/* =========================================================
          01 - HERO (Headline Left + 2x2 Stat Cards & Dark Banner Right)
          ========================================================= */}
      <section ref={heroRef} className="relative isolate flex min-h-[100dvh] overflow-hidden border-b border-white/10 bg-[#071a17]">
        <canvas
          ref={heroCanvasRef}
          className="pointer-events-none absolute inset-0 z-0 h-full w-full"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(5,22,19,0.82)_0%,rgba(5,22,19,0.62)_36%,rgba(5,22,19,0.30)_68%,rgba(5,22,19,0.18)_100%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-40 bg-[linear-gradient(180deg,rgba(5,22,19,0.72)_0%,rgba(5,22,19,0)_100%)]" aria-hidden="true" />

        <div className="relative z-10 mx-auto flex w-full max-w-none items-center px-[66px] pb-[66px] pt-[150px] lg:px-[82px] lg:pb-[82px] lg:pt-[166px]">
          <div className="grid w-full grid-cols-1 items-center gap-y-12 lg:grid-cols-12 lg:gap-x-16">
            <div className="relative z-3 lg:col-span-8">
              <p className="mb-2 flex items-center gap-2.5 px-2 text-sm font-semibold tracking-[0.13em] text-white/85">
                <span aria-hidden="true">---</span>
                WHO WE ARE
                <span aria-hidden="true">---</span>
              </p>

              <h1 className="mb-3 mt-1 max-w-[900px] px-2 py-1 font-heading text-[clamp(1rem,4.2vw,3.75rem)] [font-weight:900] leading-[1.2] tracking-[-1.6px] text-white">
                <span className="block whitespace-nowrap">A technology partner</span>
                <span className="block whitespace-nowrap">that understands the business</span>
                <span className="block whitespace-nowrap text-[#8ee1d3]">behind the brief.</span>
              </h1>

              <p className="mt-5 max-w-[600px] px-2 text-[17px] leading-7 text-white/80">
                <span className="block">Nexora brings senior strategists, software engineers,</span>
                <span className="block">AI specialists, and growth experts together as one accountable team</span>
                <span className="block">--- no siloed agencies, no junior hand-offs.</span>
              </p>

              <div className="mt-7 flex flex-wrap gap-3 px-2">
                <button
                  onClick={onBookCall}
                  className="inline-flex min-h-12 items-center justify-center gap-4 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#006969] hover:shadow-[0_6px_16px_#173b3812]"
                >
                  Start a Conversation
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4 -rotate-45"
                    aria-hidden="true"
                  >
                    <path d="M4 11h11V6l5 6-5 6v-5H4z" />
                  </svg>
                </button>
                <button
                  onClick={() => onNavigate('case-studies')}
                  className="inline-flex min-h-12 items-center justify-center gap-4 rounded-lg border border-[#bfcbbd] bg-ivory px-6 py-3.5 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:border-accent hover:bg-sage hover:shadow-[0_6px_16px_#173b3812]"
                >
                  Explore Our Work
                  <Icon name="arrow" className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-9 grid max-w-[760px] grid-cols-1 gap-2.5 px-2 sm:grid-cols-3">
                {heroPoints.map(({ icon, title, desc }) => (
                  <div
                    key={title}
                    className={`flex items-start gap-2 ${
                      title === 'Predictable Lead Acquisition' ? '-translate-x-2' : ''
                    }`}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#D5EBE6] text-[#0B8577]">
                      <Icon name={icon} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="whitespace-nowrap text-sm font-semibold leading-snug text-[#12403A]">{title}</p>
                      <p className="mt-0.5 whitespace-nowrap text-[11px] leading-snug text-[#5F6B68]">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-3 lg:col-span-4 lg:-translate-x-3">
              <div className="flex h-full min-h-[460px] flex-col justify-center rounded-3xl border border-line bg-ivory/85 p-6 shadow-[0_18px_50px_#173b3812] backdrop-blur lg:-mx-4 lg:min-h-[500px] lg:p-7">
                <p className="mb-2 px-1 font-heading text-xl font-bold text-[#006f6f]">
                  Built for measurable impact
                </p>
                <p className="mb-5 px-1 text-sm leading-relaxed text-muted sm:whitespace-nowrap">
                  One accountable team for systems, automation, and growth.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((s) => (
                    <div
                      key={s.label}
                      className={`rounded-xl border p-4 transition-transform hover:-translate-y-0.5 ${
                        s.highlight
                          ? 'border-accent bg-accent text-white shadow-lg shadow-accent/20'
                          : 'border-line bg-white/80 text-ink'
                      }`}
                    >
                      <div className={`font-heading text-3xl font-bold ${s.highlight ? 'text-white' : 'text-ink'}`}>
                        {s.value}
                      </div>
                      <div className={`mt-1.5 text-xs font-medium ${s.highlight ? 'text-white/85' : 'text-muted'}`}>
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="relative mt-4 overflow-hidden rounded-2xl bg-[#102421] p-5 text-white">
                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/25 blur-2xl" />
                  <div className="relative">
                    <p className="font-heading text-base font-bold leading-snug text-white">
                      "We measure success by the systems still running and scaling years after launch."
                    </p>
                    <p className="mt-3 text-xs font-medium text-emerald-300">
                      Strategy -- Engineering -- AI Automation -- Digital Growth
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          02 - ONE TEAM SECTION (Overlapping Collage Left + 2 Feature Boxes Right)
          ========================================================= */}
      <section className="border-b border-line bg-canvas py-20 lg:py-32">
        <div className="mx-auto max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Overlapping Photo Collage + Top-left Badge */}
            <div className="lg:col-span-5 relative pb-10 pr-6">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-line bg-ivory">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80"
                  alt="Nexora pod collaborating"
                  className="w-full h-[420px] lg:h-[520px] object-cover"
                />
              </div>

              {/* Overlapping bottom-right photo */}
              <div className="absolute bottom-0 right-0 w-52 sm:w-64 rounded-2xl overflow-hidden border-4 border-canvas shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&w=500&q=80"
                  alt="Senior engineering review"
                  className="w-full h-40 sm:h-44 object-cover"
                />
              </div>

              {/* Floating top-left badge */}
              <div className="absolute -left-2 top-6 rounded-2xl bg-accent px-5 py-3.5 text-white shadow-xl">
                <p className="font-heading text-2xl font-bold leading-none">Built Together</p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-white/85">
                  From Plan to Launch
                </p>
              </div>
            </div>

            {/* Right: Copy + 2 Mini Feature Cards + CTA */}
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
                <span className="h-1.5 w-5 rounded-full bg-accent" />
                ONE TEAM
              </p>
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-[42px] leading-tight">
                One team, turning business challenges into <span className="text-accent">lasting solutions.</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted">
                Most agencies hand work between disconnected departments. We work in integrated pods - strategists, engineers, AI specialists, and growth leads operating from the same brief and sprint cadence.
              </p>

              {/* 2 Side-by-side Mini Feature Cards */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-line bg-ivory p-4 shadow-sm">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-accent">
                      <Icon name="compass" className="h-4 w-4" />
                    </span>
                    <h3 className="font-heading text-sm font-bold text-ink">Senior-Led Pods</h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    Direct access to the architects and strategists building your system - never passed to junior account layers.
                  </p>
                </div>

                <div className="rounded-xl border border-line bg-ivory p-4 shadow-sm">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-accent">
                      <Icon name="zap" className="h-4 w-4" />
                    </span>
                    <h3 className="font-heading text-sm font-bold text-ink">Zero Handoff Friction</h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    Strategy, code, automation, and tracking ship together on a single accountable roadmap.
                  </p>
                </div>
              </div>

              <button
                onClick={onBookCall}
                className="mt-8 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#006969]"
              >
                Meet Our Team
                <Icon name="arrow" className="h-4 w-4 -rotate-45" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          03 - WHAT WE DO (4 Integrated Practices)
          ========================================================= */}
      <section className="border-b border-line bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            {/* Left: What We Do Intro */}
            <div className="lg:col-span-5">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
                <span className="h-1.5 w-5 rounded-full bg-accent" />
                WHAT WE DO
              </p>
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-[42px] leading-tight">
                Four connected practices under one <span className="text-accent">accountable team.</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                We cover the full spectrum from business strategy and software engineering to AI automation and digital growth - so you work with one partner instead of four disconnected vendors.
              </p>

              <button
                onClick={() => onNavigate('what-we-do-overview')}
                className="mt-8 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#006969]"
              >
                Explore What We Do
                <Icon name="arrow" className="h-4 w-4 -rotate-45" />
              </button>
            </div>

            {/* Right: 4 Practice Rows */}
            <div className="lg:col-span-7 space-y-4">
              {serviceAreas.map((svc) => (
                <button
                  key={svc.title}
                  onClick={() => onNavigate(svc.page)}
                  className="group relative isolate min-h-[132px] w-full overflow-hidden rounded-2xl bg-[#f4efe3] p-6 text-left transition-all duration-300 hover:shadow-[0_14px_30px_#173b3818]"
                >
                  <img
                    src={svc.image}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,36,33,0.86)_0%,rgba(16,36,33,0.68)_55%,rgba(16,36,33,0.5)_100%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-white shadow-sm transition-colors duration-300 group-hover:bg-white/20 group-hover:text-white">
                        <Icon name={svc.icon} className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-heading text-base font-bold text-ink transition-colors duration-300 group-hover:text-white">
                          {svc.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-muted transition-colors duration-300 group-hover:text-white/80">{svc.desc}</p>
                      </div>
                    </div>
                    <Icon
                      name="arrow"
                      className="mt-1 h-4 w-4 shrink-0 text-muted/60 transition-colors duration-300 group-hover:text-white"
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          04 - WHAT WE STAND FOR (CORE PRINCIPLES)
          ========================================================= */}
      <section className="border-b border-line bg-canvas py-16 lg:py-24">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-10">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
              <span className="h-1.5 w-5 rounded-full bg-accent" />
              HOW WE THINK
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-[42px]">
              Principles Behind <span className="text-accent">Every Build</span> and Campaign
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Practical standards that keep systems maintainable and client partnerships transparent.
            </p>
          </div>

          <HowWeThinkPanels items={principles} />
        </div>
      </section>

      {/* =========================================================
          05 - OUR LEADERSHIP
          ========================================================= */}
      <section className="border-b border-line bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="mb-12 text-center">
            <p className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
              <span className="h-1.5 w-5 rounded-full bg-accent" />
              OUR LEADERSHIP
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl">
              The <span className="text-accent">people behind</span> the platform
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-muted">
              Senior practitioners who stay hands-on through architecture, sprint reviews, and strategic roadmaps.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="group relative aspect-[3/4] overflow-hidden rounded-[8px] border border-white/10 transition-transform duration-300 hover:-translate-y-1"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent transition-opacity duration-300 group-hover:opacity-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="absolute inset-x-0 bottom-0 translate-y-2 p-5 text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <h3 className="font-heading text-xl font-bold leading-tight">{member.name}</h3>
                  <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white/80">
                    {member.role}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-white/75">{member.bio}</p>

                  <div className="mt-4 flex items-center gap-2">
                    {member.social.linkedin && (
                      <a
                        href={member.social.linkedin}
                        aria-label={`${member.name} LinkedIn`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/35 text-white/90 ring-1 ring-white/15 backdrop-blur-sm transition hover:bg-black/55 hover:text-white"
                      >
                        <Icon name="linkedin" className="h-4 w-4" />
                      </a>
                    )}
                    {member.social.github && (
                      <a
                        href={member.social.github}
                        aria-label={`${member.name} GitHub`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/35 text-white/90 ring-1 ring-white/15 backdrop-blur-sm transition hover:bg-black/55 hover:text-white"
                      >
                        <Icon name="github" className="h-4 w-4" />
                      </a>
                    )}
                    {member.social.website && (
                      <a
                        href={member.social.website}
                        aria-label={`${member.name} Website`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/35 text-white/90 ring-1 ring-white/15 backdrop-blur-sm transition hover:bg-black/55 hover:text-white"
                      >
                        <Icon name="globe" className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          07 - BEYOND TECHNOLOGY. INTO POSSIBILITIES.
          ========================================================= */}
      <section className="border-b border-line bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left: Circuit Board Image + Looking Ahead Badge + Eyebrow & Copy */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
                <span className="h-1.5 w-5 rounded-full bg-accent" />
                LOOKING AHEAD
              </p>
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-ink md:text-[36px] leading-tight">
                Beyond Technology. <span className="text-accent">Into Possibilities.</span>
              </h2>

              <p className="mt-4 max-w-[560px] text-sm leading-relaxed text-muted">
                We look beyond today's technology to explore what tomorrow can achieve. By embracing emerging technologies, intelligent systems, and new ways of thinking, we create solutions that help businesses stay ready for the future.
              </p>

              <div className="relative mt-8 overflow-hidden rounded-[8px] border border-line shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80"
                  alt="Close-up of a circuit board representing emerging technology"
                  className="h-[320px] w-full object-cover lg:h-[360px]"
                  loading="lazy"
                />
                <div className="absolute bottom-4 left-4">
                  <span className="inline-flex items-center rounded-full bg-ivory/95 backdrop-blur-sm border border-line px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-ink shadow-md">
                    LOOKING AHEAD
                  </span>
                </div>
              </div>
            </div>

            {/* Right: 3 Numbered Divider Rows */}
            <div className="flex h-full flex-col justify-between gap-3 lg:col-span-6">
              {beyondItems.map((item) => (
                <div
                  key={item.title}
                  className="group rounded-[8px] p-5 transition-colors duration-200 hover:bg-sage/70"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                        {item.eyebrow}
                      </p>
                      <h3 className="mt-1.5 font-heading text-lg font-bold text-ink leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-accent/30 text-accent transition-colors duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                      <Icon name="arrow" className="h-4 w-4 -rotate-45" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          08 - DISCOVER WHAT WE CAN BUILD TOGETHER
          ========================================================= */}
      <section className="border-b border-line bg-canvas py-16 lg:py-24">
        <div className="mx-auto max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="text-center mb-12">
            <p className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
              <span className="h-1.5 w-5 rounded-full bg-accent" />
              EXPLORE NEXORA
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl">
              Discover what we can <span className="text-accent">build together</span>
            </h2>
            <p className="mt-3 text-sm text-muted max-w-xl mx-auto">
              Whether you need a system built, a process automated, or a channel scaled - start here.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {discoverCards.map((card) => (
              <div
                key={card.title}
                className="group relative min-h-[380px] cursor-pointer overflow-hidden rounded-[8px] bg-ink shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl md:min-h-[400px]"
                onClick={() => onNavigate(card.action)}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#101f1b]/95 via-[#101f1b]/35 to-[#101f1b]/5"
                />
                <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-sm">
                  <Icon name={card.icon} className="h-4 w-4" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <h3 className="font-heading text-2xl font-bold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/85">
                    {card.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between text-sm font-semibold text-white">
                    <span>{card.cta}</span>
                    <Icon name="arrow" className="h-4 w-4 -rotate-45 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          09 - FINAL CTA
          ========================================================= */}
      <section className="relative isolate scroll-mt-24 overflow-hidden border-t border-white/10 bg-[#303635] py-20 text-white lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-72 -left-60 -z-10 h-[700px] w-[700px] rounded-full border-[70px] border-white/5 before:absolute before:inset-10 before:rounded-full before:border before:border-white/10" />

        <div className="mx-auto grid w-full max-w-[1720px] grid-cols-1 items-start gap-12 px-6 lg:grid-cols-[1fr_0.85fr] lg:gap-24 lg:px-[5.7vw]">
          <div className="lg:pt-4">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7ed9cb]">
              READY TO START?
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-white md:text-4xl">
              Partner with an <span className="text-[#7ed9cb]">accountable team</span>
            </h2>
            <p className="mt-4 max-w-[520px] text-base leading-relaxed text-white/75">
              Reach out to discuss your technical challenges or operational ambitions directly with our senior team.
            </p>

            <div className="mt-10 space-y-3 border-t border-[#c9b99e] pt-6">
              {[
                'No long-term lock-in',
                '100% IP & code ownership',
                'Senior team throughout',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-white/80">
                  <Icon name="check-circle" className="h-4 w-4 text-[#7ed9cb]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <form className="min-w-0 scroll-mt-28 rounded-[10px] border border-[#e2cfb1] bg-[#FAF7F2] p-6 shadow-[0_16px_40px_-20px_#61482530] md:p-8" onSubmit={(e) => { e.preventDefault(); onBookCall(); }}>
            <p className="text-xs font-semibold tracking-widest text-[#096D65]">LET&apos;S FIND YOUR NEXT MOVE</p>
            <h3 className="mt-3 font-heading text-2xl font-semibold tracking-[-0.02em] text-[#232626]">Book a Strategy and Audit Call</h3>
            <p className="mt-3 text-sm text-[#5D6765]">A focused conversation. No obligation.</p>

            <div className="mt-7 grid gap-4">
              <label className="block text-sm font-medium text-[#232626]">
                Your name
                <input type="text" name="name" placeholder="Alex Morgan" className="mt-2 w-full rounded-[5px] border border-[#dfd3be] bg-white px-4 py-3 text-sm text-[#232626] outline-none transition-[border-color,box-shadow] placeholder:text-[#a5a09a] focus:border-[#096D65] focus:ring-2 focus:ring-[#096D65]/10" />
              </label>
              <label className="block text-sm font-medium text-[#232626]">
                Work email
                <input type="email" name="email" placeholder="alex@company.com" className="mt-2 w-full rounded-[5px] border border-[#dfd3be] bg-white px-4 py-3 text-sm text-[#232626] outline-none transition-[border-color,box-shadow] placeholder:text-[#a5a09a] focus:border-[#096D65] focus:ring-2 focus:ring-[#096D65]/10" />
              </label>
              <label className="block text-sm font-medium text-[#232626]">
                Your biggest priority
                <select name="priority" className="mt-2 w-full rounded-[5px] border border-[#dfd3be] bg-white px-4 py-3 text-sm text-[#232626] outline-none transition-[border-color,box-shadow] focus:border-[#096D65] focus:ring-2 focus:ring-[#096D65]/10">
                  <option>Technology & engineering</option>
                  <option>AI automation</option>
                  <option>Digital growth</option>
                  <option>Strategy & consulting</option>
                  <option>Not sure yet</option>
                </select>
              </label>
              <button type="submit" className="mt-1 inline-flex min-h-12 w-full items-center justify-center rounded-[8px] bg-[#008080] px-8 py-3 text-[16px] font-medium text-white shadow-[0_10px_24px_rgba(0,128,128,0.2)] transition-[background-color,box-shadow] duration-300 hover:bg-[#006a6a] hover:shadow-[0_14px_30px_rgba(0,128,128,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#096D65] focus-visible:ring-offset-2">
                Start a Conversation
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}






