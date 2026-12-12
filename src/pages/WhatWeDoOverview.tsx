import { useState } from 'react';
import { Icon } from '../components/icons';
import { PageId } from '../types';

interface OverviewPageProps {
  onNavigate: (page: PageId) => void;
  onBookCall: () => void;
}

export function WhatWeDoOverview({ onNavigate, onBookCall }: OverviewPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const directoryBlocks: Array<{
    number: string;
    tag: string;
    title: string;
    summary: string;
    capabilities: string[];
    pageId: PageId;
    cta: string;
    image: string;
    imageAlt: string;
    icon: 'code' | 'spark' | 'chart' | 'compass';
  }> = [
    {
      number: '01',
      tag: 'ENGINEERING & SYSTEMS',
      title: 'Tech & Custom Software Engineering',
      summary:
        'Web applications, corporate websites, eCommerce & marketplaces, CRM & business systems, AI-led engineering products, API & legacy modernization, and cloud/DevOps/SLA support.',
      capabilities: [
        'Web applications & corporate websites',
        'eCommerce & custom marketplaces',
        'CRM, ERP & internal business systems',
        'AI-led engineering products',
        'API & legacy stack modernization',
        'Cloud, DevOps & 99.9% SLA support',
      ],
      pageId: 'tech-engineering',
      cta: 'Explore Tech & Engineering',
      image:
        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80',
      imageAlt: 'Software engineering architecture and code',
      icon: 'code',
    },
    {
      number: '02',
      tag: 'AUTOMATION & AI AGENTS',
      title: 'AI Automation & Intelligent Solutions',
      summary:
        'End-to-end process automation, web/WhatsApp AI agents, intelligent document & data processing, AI knowledge search & copilots, smart reporting & alerts, and safe AI rollout.',
      capabilities: [
        'End-to-end operational process automation',
        'Web & WhatsApp customer AI agents',
        'Intelligent document & data extraction',
        'Internal AI knowledge search & copilots',
        'Smart reporting, anomaly & SLA alerts',
        'Safe, audited enterprise AI rollout',
      ],
      pageId: 'ai-automation',
      cta: 'Explore AI Automation',
      image:
        'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?auto=format&fit=crop&w=1000&q=80',
      imageAlt: 'AI workflow automation and intelligent systems',
      icon: 'spark',
    },
    {
      number: '03',
      tag: 'DEMAND & CONVERSION',
      title: 'Digital Growth & Experience',
      summary:
        'Technical SEO, performance marketing (Google, LinkedIn, Meta), conversion rate optimization (CRO), and GA4/HubSpot analytics & automation.',
      capabilities: [
        'Technical SEO & search architecture',
        'Performance marketing (Google, LinkedIn, Meta)',
        'Conversion rate optimization (CRO)',
        'GA4, HubSpot & revenue attribution',
        'High-intent landing pages & funnels',
        'Lifecycle & CRM nurture automation',
      ],
      pageId: 'digital-growth',
      cta: 'Explore Digital Growth',
      image:
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
      imageAlt: 'Digital growth analytics and conversion metrics',
      icon: 'chart',
    },
    {
      number: '04',
      tag: 'STRATEGY & ROADMAPS',
      title: 'Business & Growth Consulting',
      summary:
        'Growth strategy & scaling roadmaps, bottleneck & operational audits, and go-to-market & pricing strategy.',
      capabilities: [
        'Growth strategy & 90-day scaling roadmaps',
        'Operational & workflow bottleneck audits',
        'Go-to-market & offer packaging strategy',
        'Pricing & unit economics modeling',
        'Build-vs-buy & stack advisory',
        'KPI frameworks & executive alignment',
      ],
      pageId: 'business-growth-consulting',
      cta: 'Explore Consulting',
      image:
        'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80',
      imageAlt: 'Business growth strategy and executive consulting session',
      icon: 'compass',
    },
  ];

  const situations: Array<{
    number: string;
    bottleneck: string;
    recommendation: string;
    targetName: string;
    pageId: PageId;
    icon: 'code' | 'spark' | 'chart' | 'compass';
  }> = [
    {
      number: '01',
      bottleneck: 'Slow releases or fragile code',
      recommendation:
        'Start with Tech & Custom Software Engineering or a targeted tech audit.',
      targetName: 'Tech & Engineering',
      pageId: 'tech-engineering',
      icon: 'code',
    },
    {
      number: '02',
      bottleneck: 'Heavy manual admin, inbox triage, or document entry',
      recommendation: 'Start with AI Automation & Intelligent Solutions.',
      targetName: 'AI Automation',
      pageId: 'ai-automation',
      icon: 'spark',
    },
    {
      number: '03',
      bottleneck: "Traffic that isn't converting or unclear campaign ROI",
      recommendation: 'Start with Digital Growth & Experience.',
      targetName: 'Digital Growth',
      pageId: 'digital-growth',
      icon: 'chart',
    },
    {
      number: '04',
      bottleneck: 'Unclear priorities, pricing, or scaling plan',
      recommendation: 'Start with Business & Growth Consulting.',
      targetName: 'Business Consulting',
      pageId: 'business-growth-consulting',
      icon: 'compass',
    },
  ];

  const engagementFormats = [
    {
      number: '01',
      badge: '14-DAY DIAGNOSTIC',
      title: 'Strategic Audits & Scoping',
      description: 'Focused tech, MVP, or funnel assessments delivered in 14 days.',
      highlights: ['Architecture & bottleneck review', 'Prioritized action roadmap', 'Clear build-vs-buy options'],
    },
    {
      number: '02',
      badge: 'MILESTONE DELIVERY',
      title: 'Project-Based Delivery',
      description:
        'Defined scope, milestone billing, dedicated PM, and clear launch targets.',
      highlights: ['Fixed milestone schedule', 'Dedicated product & tech lead', 'Production QA & launch handover'],
    },
    {
      number: '03',
      badge: 'EMBEDDED CAPACITY',
      title: 'Dedicated Teams',
      description:
        'Embedded full-stack developers, AI engineers, and CRO specialists working in your sprint rhythm.',
      highlights: ['Senior cross-functional pods', 'Daily Slack & sprint integration', 'Flexible scaling by phase'],
    },
    {
      number: '04',
      badge: 'ONGOING MOMENTUM',
      title: 'Growth & Engineering Retainers',
      description:
        'Ongoing monthly hours, priority SLA response, analytics check-ins, and continuous improvements.',
      highlights: ['Priority SLA response', 'Monthly CRO & KPI reviews', 'Continuous feature & AI iterations'],
    },
  ];

  const faqs = [
    {
      q: 'Can we hire you for just one capability instead of an end-to-end bundle?',
      a: 'Yes. Each practice area and capability can be scoped on its own or combined when your goal crosses disciplines.',
    },
    {
      q: "Which service should we pick if we're not sure where our biggest bottleneck is?",
      a: 'Start with a 14-day audit or consulting engagement to pinpoint where engineering, automation, or conversion changes will have the biggest impact.',
    },
    {
      q: 'Can we start small and expand into another service later?',
      a: 'Yes. Many clients begin with a focused audit or single build and later add automation, growth campaigns, or retainer support.',
    },
    {
      q: 'How do we go from this overview to a concrete plan?',
      a: "Book a discovery call with the area you have in mind, and we'll map out next steps, scope options, and timelines.",
    },
  ];

  const scrollToDirectory = () => {
    const el = document.getElementById('service-directory');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-ivory text-ink">
      {/* =========================================================
          01 — HERO SECTION
          ========================================================= */}
      <section className="relative overflow-hidden border-b border-line bg-[linear-gradient(125deg,#fffdf7_0%,#f4e1c1_58%,#e7eee4_100%)] py-16 lg:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#173b38_0.75px,transparent_0.75px)] [background-size:28px_28px] opacity-[0.08]" />

        <div className="relative mx-auto max-w-[1320px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Hero Copy */}
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
                <span className="h-1.5 w-5 rounded-full bg-accent" />
                SERVICES OVERVIEW
              </p>

              <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-ink md:text-5xl lg:text-[52px] leading-[1.08]">
                Explore All Four Practice Areas in One Place
              </h1>

              <p className="mt-6 text-base leading-relaxed text-muted md:text-lg max-w-2xl">
                Compare how we approach software engineering, AI automation, digital growth, and consulting so you can pick the right starting point.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  onClick={scrollToDirectory}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition hover:bg-[#006969]"
                >
                  Browse Practice Areas
                  <Icon name="arrow-down" className="h-4 w-4" />
                </button>
                <button
                  onClick={onBookCall}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line bg-ivory/90 px-6 py-3.5 text-sm font-semibold text-ink transition hover:border-accent hover:bg-sage"
                >
                  Start a Conversation
                  <Icon name="arrow" className="h-4 w-4 -rotate-45" />
                </button>
              </div>
            </div>

            {/* Right: 4 Practice Quick Map */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#23433e] bg-[#102421] p-6 text-white shadow-2xl">
                <p className="text-[11px] font-mono uppercase tracking-widest text-emerald-300 mb-4">
                  FOUR INTEGRATED PRACTICES
                </p>
                <div className="space-y-3">
                  {directoryBlocks.map((item) => (
                    <button
                      key={item.number}
                      onClick={() => onNavigate(item.pageId)}
                      className="group w-full text-left flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition hover:border-emerald-400/50 hover:bg-white/10"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/25 text-emerald-300">
                          <Icon name={item.icon} className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white truncate group-hover:text-emerald-300 transition-colors">
                            {item.title}
                          </p>
                          <p className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
                            Practice {item.number}
                          </p>
                        </div>
                      </div>
                      <Icon
                        name="chevron-right"
                        className="h-4 w-4 shrink-0 text-zinc-400 group-hover:translate-x-0.5 group-hover:text-emerald-300 transition-all"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          02 — QUICK SERVICE DIRECTORY (Full-Width Alternating Image + Content)
          ========================================================= */}
      <section id="service-directory" className="border-b border-line bg-canvas py-16 lg:py-24 scroll-mt-20">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <div className="max-w-2xl mb-14">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
              <span className="h-1.5 w-5 rounded-full bg-accent" />
              SERVICE DIRECTORY
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-[42px] leading-tight">
              What Each Practice Covers
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              A fast scan of every capability group before you dive into individual service pages.
            </p>
          </div>

          <div className="space-y-10">
            {directoryBlocks.map((block, idx) => {
              const imageRight = idx % 2 === 1;
              return (
                <article
                  key={block.number}
                  className="overflow-hidden rounded-3xl border border-line bg-ivory shadow-sm transition-all hover:border-accent hover:shadow-xl"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* Image Side */}
                    <div
                      className={`relative min-h-[260px] lg:min-h-[380px] lg:col-span-5 overflow-hidden ${
                        imageRight ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <img
                        src={block.image}
                        alt={block.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/10 to-transparent" />
                      <div className="absolute top-5 left-5 flex items-center gap-2">
                        <span className="rounded-full bg-ivory/95 backdrop-blur-sm px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-ink shadow-sm">
                          {block.tag}
                        </span>
                      </div>
                      <div className="absolute bottom-5 left-5">
                        <span className="font-mono text-4xl font-bold text-white/90">
                          {block.number}
                        </span>
                      </div>
                    </div>

                    {/* Content Side */}
                    <div
                      className={`p-8 lg:p-12 lg:col-span-7 flex flex-col justify-between ${
                        imageRight ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
                            <Icon name={block.icon} className="h-5 w-5" />
                          </span>
                          <span className="font-mono text-xs font-bold uppercase tracking-widest text-muted">
                            PRACTICE {block.number}
                          </span>
                        </div>

                        <h3 className="mt-5 font-heading text-2xl font-bold tracking-tight text-ink md:text-3xl">
                          {block.title}
                        </h3>

                        <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
                          {block.summary}
                        </p>

                        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 border-t border-line pt-6">
                          {block.capabilities.map((cap) => (
                            <div key={cap} className="flex items-start gap-2.5 text-xs font-medium text-ink">
                              <Icon name="check" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                              <span>{cap}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8 pt-5 border-t border-line flex flex-wrap items-center justify-between gap-4">
                        <button
                          onClick={() => onNavigate(block.pageId)}
                          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-accent px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#006969]"
                        >
                          {block.cta}
                          <Icon name="arrow" className="h-4 w-4 -rotate-45" />
                        </button>
                        <button
                          onClick={onBookCall}
                          className="text-xs font-semibold text-accent hover:underline"
                        >
                          Discuss this practice →
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          03 — CHOOSING YOUR STARTING POINT (By Situation)
          ========================================================= */}
      <section className="border-b border-line bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
              <span className="h-1.5 w-5 rounded-full bg-accent" />
              WHICH PATH FITS
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-[42px] leading-tight">
              Match Your Current Bottleneck to a Service
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Different situations call for different starting points—even within the same company.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {situations.map((item) => (
              <button
                key={item.number}
                onClick={() => onNavigate(item.pageId)}
                className="group text-left rounded-2xl border border-line bg-canvas/60 p-7 transition-all hover:border-accent hover:bg-ivory hover:shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                      <Icon name={item.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-bold text-muted">{item.number}</span>
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-bold text-ink group-hover:text-accent transition-colors">
                    {item.bottleneck}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.recommendation}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-line flex items-center justify-between text-xs font-bold text-accent">
                  <span>Go to {item.targetName}</span>
                  <Icon
                    name="arrow"
                    className="h-4 w-4 -rotate-45 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          04 — WAYS TO ENGAGE (Commercial Formats)
          ========================================================= */}
      <section className="bg-ink py-16 lg:py-24 text-ivory">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-sand">
              <span className="h-1.5 w-5 rounded-full bg-sand" />
              ENGAGEMENT FORMATS
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-[42px] leading-tight">
              Flexible Ways to Structure the Work
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#c0d4c8]">
              Choose a structure that matches how defined your scope is and how much ongoing support you need.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {engagementFormats.map((fmt) => (
              <div
                key={fmt.number}
                className="rounded-2xl border border-[#2c534c] bg-[#132e2a] p-6 flex flex-col justify-between transition-all hover:border-sand/70"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-sand/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-sand">
                      {fmt.badge}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#89a99d]">
                      {fmt.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg font-bold text-white">
                    {fmt.title}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-[#c0d4c8]">
                    {fmt.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-white/10 pt-4">
                  {fmt.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs text-ivory/90">
                      <Icon name="check" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-300" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          05 — SERVICE OVERVIEW FAQ
          ========================================================= */}
      <section className="border-b border-line bg-canvas py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
                <span className="h-1.5 w-5 rounded-full bg-accent" />
                FAQ
              </p>
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl leading-tight">
                Questions About Navigating Our Services
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Quick answers on combining services, picking a starting point, and moving into a project.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`rounded-2xl border transition-all ${
                      isOpen
                        ? 'border-accent bg-ivory shadow-sm'
                        : 'border-line bg-ivory/70 hover:border-accent/50'
                    }`}
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    >
                      <span className="font-heading text-sm font-bold text-ink md:text-base">
                        {item.q}
                      </span>
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-transform ${
                          isOpen
                            ? 'rotate-180 border-accent bg-accent text-white'
                            : 'border-line bg-canvas text-muted'
                        }`}
                      >
                        <Icon name="chevron-down" className="h-3.5 w-3.5" />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t border-line px-5 py-4 text-sm leading-relaxed text-muted">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          06 — FOOTER CTA
          ========================================================= */}
      <section className="relative overflow-hidden bg-[#112c29] py-16 text-white lg:py-20">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 -bottom-32 h-96 w-96 rounded-full bg-[#18534f]/30 blur-3xl" />

        <div className="relative mx-auto max-w-[1320px] px-6 lg:px-12 text-center">
          <div className="max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-400">
              NEXT STEP
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-white md:text-4xl leading-tight">
              Not Sure Which Service Fits First?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-300">
              Talk through your current stack, goals, and priorities with our team in a short call.
            </p>
            <div className="mt-8 flex justify-center">
              <button
                onClick={onBookCall}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:bg-[#006969] hover:shadow-xl"
              >
                Start a Conversation
                <Icon name="arrow" className="h-4 w-4 -rotate-45" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
