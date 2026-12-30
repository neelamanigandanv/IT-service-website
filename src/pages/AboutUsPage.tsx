import { useEffect, useRef, useState } from 'react';
import { Icon } from '../components/icons';
import { PageId } from '../types';

interface PageProps {
  onNavigate: (page: PageId) => void;
  onBookCall: () => void;
}

export function AboutUsPage({ onNavigate, onBookCall }: PageProps) {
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
        'Conversion funnels, GA4 and HubSpot tracking, and targeted campaigns tied directly to pipeline.',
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
        'Clear scoping, transparent milestones, and dedicated delivery from initial audit through launch.',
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
    points: string[];
  }> = [
      {
        icon: 'compass',
        title: 'Business Growth & Consulting',
        desc: 'Strategy, offer packaging, unit economics, and execution roadmaps for teams ready to scale.',
        page: 'business-growth-consulting',
        image:
          'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
        points: ['Strategy & roadmaps', 'Unit economics', 'Execution planning'],
      },
      {
        icon: 'code',
        title: 'Tech & Engineering',
        desc: 'Web apps, portals, eCommerce platforms, CRM engineering, API integrations, and cloud infrastructure.',
        page: 'tech-engineering',
        image:
          'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
        points: ['Web apps & platforms', 'API integrations', 'Cloud infrastructure'],
      },
      {
        icon: 'spark',
        title: 'AI Automation & Intelligent Solutions',
        desc: 'Workflow automation, AI agents, document processing, and internal knowledge-search copilots.',
        page: 'ai-automation',
        image:
          'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?auto=format&fit=crop&w=1200&q=80',
        points: ['Workflow automation', 'AI agents', 'Knowledge copilots'],
      },
      {
        icon: 'chart',
        title: 'Digital Growth & Experience',
        desc: 'SEO, performance marketing, CRO, analytics, attribution, and conversion copywriting.',
        page: 'digital-growth',
        image:
          'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
        points: ['SEO & performance', 'CRO & analytics', 'Conversion copy'],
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
        image: `${import.meta.env.BASE_URL}images/${encodeURIComponent('Build Systems That Outlast Any Leader — Practical OD Moves.jpg')}`,
        action: 'what-we-do-overview',
        cta: 'Explore Services',
        icon: 'compass',
      },
      {
        label: 'Case Studies',
        title: 'Work',
        description: 'Real projects, real results, and client outcomes across every practice.',
        image: `${import.meta.env.BASE_URL}images/${encodeURIComponent('Case studies_ The complete breakdown.jpg')}`,
        action: 'case-studies',
        cta: 'View Case Studies',
        icon: 'star',
      },
      {
        label: 'Perspectives',
        title: 'Insights',
        description: 'Playbooks on AI engineering, modernization, growth strategy, and digital transformation.',
        image: `${import.meta.env.BASE_URL}images/${encodeURIComponent('The Importance of Sharing Ideas -___.jpg')}`,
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

  function WhatWeDoCards({
    items,
    onNavigate,
  }: {
    items: Array<{ title: string; desc: string; page: PageId }>;
    onNavigate: (page: PageId) => void;
  }) {
    const ref = useRef<HTMLDivElement | null>(null);
    const [seen, setSeen] = useState(false);

    useEffect(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) {
        setSeen(true);
        return;
      }
      const el = ref.current;
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setSeen(true);
            obs.disconnect();
          }
        },
        { threshold: 0.18 },
      );
      obs.observe(el);
      return () => obs.disconnect();
    }, []);

    const imgBase = `${import.meta.env.BASE_URL}image/`;

    return (
      <div ref={ref} className="mt-16 grid grid-cols-1 gap-[36px] md:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        {items.map((svc, index) => {
          const isFeatured = index === 0;
          const isTeal = index === 1;
          const isLight = index === 3;
          const bgImage =
            index === 0 ? `${imgBase}hero.png` : index === 2 ? `${imgBase}home-hero.png` : '';
          const delay = `${index * 120}ms`;
          return (
            <button
              key={svc.title}
              type="button"
              onClick={() => onNavigate(svc.page)}
              className={`about-service-card group relative flex h-[430px] w-full min-w-0 flex-col overflow-hidden rounded-[14px] border border-[#d6dede] text-left transition-[transform,box-shadow,opacity] duration-500 ease-out hover:-translate-y-2 motion-reduce:transform-none motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-[#fbf9f4] ${isFeatured ? 'shadow-[0_26px_44px_rgba(10,38,36,0.22)] hover:shadow-[0_34px_56px_rgba(10,38,36,0.28)]' : 'shadow-[0_8px_20px_rgba(10,38,36,0.06)] hover:shadow-[0_24px_44px_rgba(10,38,36,0.18)]'}`}
              style={{
                opacity: seen ? 1 : 0,
                transform: seen ? undefined : 'translateY(28px)',
                transitionDelay: seen ? delay : '0ms',
              }}
            >
              {/* background */}
              {bgImage ? (
                <>
                  <div className="absolute inset-0 overflow-hidden">
                    <img
                      src={bgImage}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                      style={{ objectPosition: index === 0 ? '40% center' : '76% center' }}
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(180deg, rgba(6,18,20,0.55) 0%, rgba(6,18,20,0.35) 40%, rgba(6,18,20,0.8) 100%)' }}
                  />
                </>
              ) : isTeal ? (
                <>
                  <div aria-hidden="true" className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #0d5e5a 0%, #0a2624 100%)' }} />
                  <div
                    aria-hidden="true"
                    className="absolute -right-10 -top-8 h-[180px] w-[180px] rounded-full opacity-25"
                    style={{ background: 'repeating-linear-gradient(135deg, #27c4b5 0px, #27c4b5 10px, #073f3c 10px, #073f3c 20px)' }}
                  />
                  <svg aria-hidden="true" viewBox="0 0 600 320" className="absolute inset-x-0 bottom-0 h-[72%] w-full" preserveAspectRatio="none">
                    <defs>
                      <pattern id="about-card-stripes" patternUnits="userSpaceOnUse" width="20" height="20" patternTransform="rotate(135)">
                        <rect width="10" height="20" fill="#27c4b5" />
                        <rect x="10" width="10" height="20" fill="#073f3c" />
                      </pattern>
                    </defs>
                    <path d="M0,320 L0,150 C80,130 150,210 260,170 C360,132 420,40 600,70 L600,320 Z" fill="url(#about-card-stripes)" />
                    <path d="M0,320 L0,190 C110,175 170,245 290,210 C390,180 470,110 600,130 L600,320 Z" fill="rgba(10,38,36,0.18)" />
                  </svg>
                </>
              ) : (
                <>
                  <div aria-hidden="true" className="absolute inset-0 bg-[#c9e6e0]" />
                  <div className="absolute inset-x-0 bottom-0 h-[300px] overflow-hidden rounded-tl-[120px]">
                    <img
                      src={`${imgBase}team.jpg`}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-[center_20%] transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(201,230,224,0.18)_0%,rgba(201,230,224,0.0)_35%)]" />
                  </div>
                </>
              )}

              {/* content */}
              <div className="relative z-10 flex h-full flex-col p-[26px]">
                <h3
                  className="max-w-[320px] font-heading text-[30px] font-bold leading-[1.22] tracking-[-0.01em]"
                  style={{ color: isLight ? '#0a2624' : '#ffffff' }}
                >
                  {svc.title}
                </h3>

                <div className="mt-auto">
                  <p
                    className="about-service-card__desc mb-5 max-w-[290px] text-[15px] leading-[1.65] transition-all duration-300 ease-out min-[900px]:translate-y-2 min-[900px]:opacity-0 min-[900px]:group-hover:translate-y-0 min-[900px]:group-hover:opacity-100 motion-reduce:transform-none motion-reduce:transition-none"
                    style={{ color: isLight ? 'rgba(10,38,36,0.78)' : 'rgba(255,255,255,0.88)' }}
                  >
                    {svc.desc}
                  </p>
                  <span className="inline-flex items-center gap-3 rounded-[10px] bg-white px-6 py-[17px] text-[16px] font-semibold text-[#102524] shadow-[0_8px_20px_rgba(10,38,36,0.12)] transition-[box-shadow,transform] duration-300 group-hover:shadow-[0_12px_28px_rgba(10,38,36,0.18)]">
                    <span>Explore service</span>
                    <span aria-hidden="true" className="inline-flex w-[22px] justify-center text-[22px] leading-none transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none">→</span>
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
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
        className="flex flex-col gap-[18px] min-[768px]:h-[560px] min-[768px]:flex-row"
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
                'group relative flex overflow-hidden rounded-[26px] border border-[#0e1c2b]/10 text-left',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8612a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f3ec]',
                reduceMotion ? '' : 'transition-[flex-grow,min-height] duration-500 ease-in-out',
                isActive ? 'min-[768px]:flex-[5.2]' : 'min-[768px]:flex-[1.15]',
                isActive ? 'min-h-[420px]' : 'min-h-[120px] min-[768px]:min-h-0',
              ].join(' ')}
            >
              <img
                src={p.image}
                alt=""
                aria-hidden="true"
                className={[
                  'absolute inset-0 h-full w-full object-cover',
                  reduceMotion ? '' : 'transition-[transform,opacity] duration-700 ease-out',
                  isActive ? 'scale-100 opacity-100' : 'scale-[1.03] opacity-[0.82]',
                ].join(' ')}
              />
              <div
                className={[
                  'absolute inset-0',
                  isActive
                    ? 'bg-[linear-gradient(180deg,rgba(14,28,43,0.10)_0%,rgba(14,28,43,0.28)_28%,rgba(14,28,43,0.84)_100%)]'
                    : 'bg-[linear-gradient(180deg,rgba(14,28,43,0.22)_0%,rgba(14,28,43,0.58)_100%)]',
                ].join(' ')}
              />

              <div className={`relative z-10 flex h-full w-full flex-col p-7 md:p-8 ${isActive ? '' : 'min-[768px]:items-start min-[768px]:justify-start'}`}>
                <div className={`flex w-full ${isActive ? 'items-start justify-between gap-4' : 'items-center justify-between gap-4 min-[768px]:flex-col min-[768px]:items-start min-[768px]:justify-start'}`}>
                  <span
                    className={`font-['Fraunces'] font-medium leading-none tracking-[-0.04em] ${isActive ? 'text-[56px] text-white/95 md:text-[72px]' : 'text-[52px] text-white/92 md:text-[64px]'}`}
                  >
                    {p.number}
                  </span>

                </div>

                {!isActive && (
                  <div className="mt-auto block pt-4 min-[768px]:pt-0">
                    <h3 className="max-w-[320px] font-heading text-[22px] font-semibold leading-[1.15] tracking-[-0.02em] text-white min-[768px]:max-w-[260px] min-[768px]:text-[24px]">
                      {p.title}
                    </h3>
                    <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#7ed9cb] min-[768px]:mt-4">
                      {p.label}
                    </p>
                  </div>
                )}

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
                    <p className="mb-3 font-mono text-[12px] uppercase tracking-[0.16em] text-[#7ed9cb]">{p.label}</p>
                    <h3
                      className="max-w-[560px] font-heading text-[34px] font-semibold leading-[1.06] tracking-[-0.03em] text-white md:text-[42px] lg:text-[52px]"
                    >
                      {p.title}
                    </h3>
                    <p className="mt-4 max-w-[500px] text-[16px] leading-[1.8] text-white/88">
                      {p.description}
                    </p>
                    <p className="mt-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#7ed9cb]">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#7ed9cb]" />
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

  const heroImage = `${import.meta.env.BASE_URL}image/about-hero.jpg`;

  return (
    <div className="bg-ivory text-ink">
      {/* =========================================================
          01 - HERO
          ========================================================= */}
      <section className="about-hero relative isolate flex flex-col overflow-hidden bg-[#07434D] text-white min-[900px]:flex-row min-[900px]:items-center lg:min-h-[min(100svh,860px)] lg:h-auto">
        <div className="about-hero__photo" aria-hidden="true">
          <img
            src={heroImage}
            alt=""
            className="about-hero__photo-img"
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="about-hero__overlay" aria-hidden="true" />

        <div className="relative z-10 mx-auto w-full max-w-[1720px] px-5 min-[900px]:px-[5.7vw]">
          <div className="about-hero__content w-full pb-6 pt-[96px] min-[900px]:w-[50%] min-[900px]:max-w-[600px] min-[900px]:py-10 min-[900px]:pt-[96px]">
            <p className="about-hero__reveal flex items-center gap-4 text-[13px] font-bold uppercase tracking-[0.28em] text-white sm:text-[14px]" style={{ animationDelay: '120ms' }}>
              <span aria-hidden="true" className="h-px w-10 bg-white/85" />
              WHO WE ARE
              <span aria-hidden="true" className="h-px w-10 bg-white/85" />
            </p>

            <h1 className="about-hero__reveal mt-5 font-heading text-[clamp(30px,4.5vw,56px)] font-bold leading-[1.12] tracking-[-0.03em] text-white min-[900px]:max-w-[700px] min-[900px]:text-[clamp(36px,3.3vw,56px)]" style={{ animationDelay: '220ms' }}>
              <span className="inline min-[900px]:block">A technology partner </span>
              <span className="inline min-[900px]:block">that understands the business </span>
              <span className="inline text-[#ffc9b5] min-[900px]:block">behind the brief.</span>
            </h1>

            <p className="about-hero__reveal mt-5 text-[16px] leading-[1.68] text-white/90 sm:text-[17px] min-[900px]:max-w-[600px] min-[900px]:text-[18px]" style={{ animationDelay: '340ms' }}>
              Nexora brings senior strategists, software engineers, AI specialists, and growth experts together as one accountable team &mdash; no siloed agencies, no junior hand-offs.
            </p>

            <div className="about-hero__reveal mt-7 hidden flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 min-[900px]:flex" style={{ animationDelay: '460ms' }}>
              <button
                onClick={onBookCall}
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-[10px] bg-[#fdfcf7] px-7 py-3.5 text-[15px] font-semibold text-[#07434D] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(21,18,15,0.16)] motion-reduce:transform-none motion-reduce:transition-none sm:w-auto"
              >
                Start a Conversation
                <Icon name="arrow" className="h-4 w-4 -rotate-45" />
              </button>
              <button
                onClick={() => onNavigate('case-studies')}
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-[10px] border border-white/85 bg-transparent px-7 py-3.5 text-[15px] font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white/10 motion-reduce:transform-none motion-reduce:transition-none sm:w-auto"
              >
                Explore Our Work
                <Icon name="arrow" className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="about-hero__photo-mobile px-5" aria-hidden="true">
          <img
            src={heroImage}
            alt=""
            className="about-hero__photo-mobile-img rounded-2xl border border-white/10 shadow-[0_24px_50px_rgba(0,0,0,0.35)]"
            loading="eager"
            decoding="async"
          />
        </div>

        <div className="relative z-10 mx-auto w-full px-5 pb-10 pt-6 min-[900px]:hidden">
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={onBookCall}
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-[10px] bg-[#fdfcf7] px-7 py-3.5 text-[15px] font-semibold text-[#07434D] transition duration-300 sm:w-auto"
            >
              Start a Conversation
              <Icon name="arrow" className="h-4 w-4 -rotate-45" />
            </button>
            <button
              onClick={() => onNavigate('case-studies')}
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-[10px] border border-white/85 bg-transparent px-7 py-3.5 text-[15px] font-semibold text-white transition duration-300 sm:w-auto"
            >
              Explore Our Work
              <Icon name="arrow" className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================
          02 - ONE TEAM SECTION (Overlapping Collage Left + 2 Feature Boxes Right)
          ========================================================= */}
      <section className="border-b border-line bg-canvas py-20 lg:py-32">
        <div className="mx-auto max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Photo + Top-left Badge */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-line bg-ivory">
                <img
                  src={`${import.meta.env.BASE_URL}images/${encodeURIComponent('Group of People Raising Hands Together Against a Clear Sky.jpg')}`}
                  alt="Nexora team raising hands together"
                  className="w-full h-[420px] lg:h-[520px] object-cover"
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
              <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.16] tracking-[-0.02em] text-ink md:text-[42px]">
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
      <section className="border-b border-[#ddd6c8] bg-[#fbf9f4] py-20 text-[#1b1a17] lg:py-28">
        <div className="mx-auto max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="max-w-[680px]">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
              <span className="h-1.5 w-5 rounded-full bg-accent" />
              WHAT WE DO
            </p>
            <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.16] tracking-[-0.02em] text-[#1b1a17] md:text-[42px]">
              Four connected practices <span className="text-accent">under one team.</span>
            </h2>
          </div>

          <WhatWeDoCards items={serviceAreas} onNavigate={onNavigate} />
        </div>
      </section>

      {/* =========================================================
          04 - HOW WE THINK
          ========================================================= */}
      <section className="border-b border-[#e6ddd1] bg-[#F7F3ED]">
        <div className="mx-auto w-full max-w-[1720px] px-6 py-16 lg:px-[5.7vw] lg:py-24">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
            <div className="flex flex-col justify-start">
              <p className="flex items-center gap-3 font-sans text-[12px] font-bold uppercase tracking-[0.16em] text-[#006D6D]">
                <span aria-hidden="true" className="h-px w-10 bg-[#006D6D]" />
                HOW WE THINK
              </p>
              <h2 className="mt-4 max-w-[600px] font-heading text-[34px] font-bold leading-[1.16] tracking-[-0.02em] text-[#0F1B2B] md:text-[42px]">
                Principles behind <span className="text-[#006D6D]">every build</span> and campaign
              </h2>
              <p className="mt-5 max-w-[580px] font-sans text-[15px] leading-[1.78] text-[#475262] sm:text-[16px]">
                Good work starts with clear thinking. Before writing a single line of code or launching a campaign, we untangle the core operational bottleneck and agree on what measurable success looks like. Every system, workflow, and growth channel is then built with practical engineering standards that keep your platforms maintainable and your partnerships transparent.
              </p>
            </div>

            <div>
              <img
                src={`${import.meta.env.BASE_URL}images/${encodeURIComponent('how-thing- image.jpg')}`}
                alt="A man thinking at a desk, with a tangled line turning into a rising arrow beside a checklist"
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full rounded-[16px] object-cover object-[50%_20%] lg:h-[400px] lg:aspect-auto"
              />
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
            {principles.map((p) => (
              <article key={p.number} className="flex h-full flex-col border-t-2 border-[#006D6D] pt-6">
                <p className="font-heading text-[32px] font-semibold leading-none text-[#006D6D]">{p.number}</p>
                <h3 className="mt-6 min-h-[58px] font-heading text-[22px] font-bold leading-[1.3] tracking-[-0.01em] text-[#0F1B2B]">
                  {p.title}
                </h3>
                <p className="mt-4 font-sans text-[16px] leading-[1.75] text-[#475262]">
                  {p.description}
                </p>
                <p className="mt-auto pt-6 font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#006D6D]">
                  {p.tagLine}
                </p>
              </article>
            ))}
          </div>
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
            <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.16] tracking-[-0.02em] text-ink md:text-[42px]">
              The <span className="text-accent">people behind</span> the platform
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-[1.75] text-muted">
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
              <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.16] tracking-[-0.02em] text-ink md:text-[42px]">
                Beyond Technology. <span className="text-accent">Into Possibilities.</span>
              </h2>

              <p className="mt-4 max-w-[560px] text-[15px] leading-[1.75] text-muted">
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
            <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.16] tracking-[-0.02em] text-ink md:text-[42px]">
              Discover what we can <span className="text-accent">build together</span>
            </h2>
            <p className="mt-3 text-[15px] leading-[1.75] text-muted max-w-xl mx-auto">
              Whether you need a system built, a process automated, or a channel scaled - start here.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {discoverCards.map((card) => (
              <button
                key={card.title}
                type="button"
                className="group flex h-full cursor-pointer flex-col text-left"
                onClick={() => onNavigate(card.action)}
              >
                <div className="overflow-hidden rounded-[8px] border border-line bg-[#e8efe9] shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-[220px] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none sm:h-[240px]"
                    loading="lazy"
                  />
                </div>

                <div className="pt-5">
                  <h3 className="font-heading text-2xl font-bold text-ink">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {card.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                    {card.cta}
                    <Icon name="arrow" className="h-4 w-4 -rotate-45 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
                  </span>
                </div>
              </button>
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
            <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.16] tracking-[-0.02em] text-white md:text-[42px]">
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
            <p className="mt-4 text-center font-sans text-[12px] leading-[1.7] text-muted">By submitting, you agree to our <button type="button" onClick={() => onNavigate('terms')} className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">Terms &amp; Conditions</button> and <button type="button" onClick={() => onNavigate('privacy')} className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">Privacy Policy</button>.</p>
          </form>
        </div>
      </section>
    </div>
  );
}







