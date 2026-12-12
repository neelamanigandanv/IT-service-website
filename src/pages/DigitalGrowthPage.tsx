import { useState } from 'react';
import { Icon } from '../components/icons';
import { PageId } from '../types';

interface PageProps {
  onNavigate: (page: PageId) => void;
  onBookCall: () => void;
}

export function DigitalGrowthPage({ onNavigate, onBookCall }: PageProps) {
  // Section 02 Friction Selection State
  const [activeFrictionIndex, setActiveFrictionIndex] = useState(0);

  // Section 04 What You Get Active Deliverable State
  const [activeDeliverableIndex, setActiveDeliverableIndex] = useState(0);

  // Section 05 How We Work Stepper State
  const [activeWorkStage, setActiveWorkStage] = useState(0);

  // Section 07 Selected Engagement Model State
  const [selectedEngagement, setSelectedEngagement] = useState<number>(0);

  // Section 08 FAQ Accordion State (all 8 questions toggleable)
  const [openFaq, setOpenFaq] = useState<Record<number, boolean>>({
    0: true,
    1: false,
    2: false,
    3: false,
    4: false,
    5: false,
    6: false,
    7: false,
  });

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  // Section 02: Where Growth Leaks Data
  const frictionPoints = [
    {
      id: '01',
      title: '01 — Demand is inconsistent or pipeline feels unpredictable',
      description:
        'Growth depends on word-of-mouth or sporadic pushes with no steady stream of qualified demand.',
      tag: 'Sporadic Pipeline',
      symptom: 'Feast-or-famine quarters where leads dry up as soon as active outreach pauses.',
      fix: 'Compound organic search authority (SEO) and always-on paid acquisition engineered for steady lead flow.',
    },
    {
      id: '02',
      title: '02 — Visitors arrive from ads or search, but conversions stall',
      description:
        'Traffic comes in, yet friction, weak messaging, or confusing steps lose people before they convert.',
      tag: 'Conversion Friction',
      symptom: 'High bounce rates, abandoned form submissions, and generic landing pages that fail to connect.',
      fix: 'Intent-matched landing pages, high-converting copy, reduced form friction, and rigorous A/B validation.',
    },
    {
      id: '03',
      title: '03 — Onboarding or key user flows feel confusing or dated',
      description:
        'Users get stuck mid-way, abandon key steps, or run into clunky mobile and web screens.',
      tag: 'Journey Drop-Off',
      symptom: 'Multi-step sign-up barriers, non-responsive mobile screens, and sluggish page speed frustrating buyers.',
      fix: 'Frictionless UX audit, streamlined 2-step lead capture, and responsive mobile-first performance.',
    },
    {
      id: '04',
      title: '04 — You cannot tell which channels or campaigns actually drive revenue',
      description:
        'Missing or messy tracking leaves teams guessing where budget is wasted and what actually works.',
      tag: 'Attribution Blindspots',
      symptom: 'Vanity impressions reported by agencies while CRM deals cannot be linked back to ad spend.',
      fix: 'Server-side GA4, CRM closed-loop attribution, and multi-touch tracking from first click to contract signed.',
    },
  ];

  // Section 03: Digital Growth Services Data
  const digitalGrowthServices = [
    {
      id: 'seo',
      number: '01',
      title: 'SEARCH ENGINE OPTIMIZATION',
      description:
        'Improve organic search visibility, technical site health, and high-intent keyword rankings so the right buyers find your business consistently over time.',
      cta: 'Explore SEO',
      tag: 'Organic Demand',
      icon: 'search' as const,
    },
    {
      id: 'social',
      number: '02',
      title: 'SOCIAL MEDIA MARKETING',
      description:
        'Build brand presence, audience engagement, and content across social channels to stay top-of-mind and support demand generation.',
      cta: 'Explore Social Growth',
      tag: 'Brand & Distribution',
      icon: 'share' as const,
    },
    {
      id: 'performance',
      number: '03',
      title: 'PERFORMANCE MARKETING',
      description:
        'Run targeted paid acquisition campaigns across search, social, and display channels focused on measurable leads, sign-ups, or revenue—with close attention to CPL and ROAS.',
      cta: 'Explore Performance Marketing',
      tag: 'Paid Acquisition',
      icon: 'chart' as const,
    },
    {
      id: 'cro',
      number: '04',
      title: 'CONVERSION RATE OPTIMIZATION',
      description:
        'Improve user journeys, calls-to-action, forms, and page experiences so a higher share of existing visitors turn into qualified leads or paying customers.',
      cta: 'Explore CRO',
      tag: 'Conversion Lift',
      icon: 'refresh' as const,
    },
    {
      id: 'funnels',
      number: '05',
      title: 'LANDING PAGE & FUNNEL OPTIMIZATION',
      description:
        'Design and optimize dedicated landing pages and conversion funnels mapped to campaign intent and user needs.',
      cta: 'Explore Funnel Optimization',
      tag: 'Funnel Architecture',
      icon: 'globe' as const,
    },
    {
      id: 'automation',
      number: '06',
      title: 'ANALYTICS, CRM & MARKETING AUTOMATION',
      description:
        'Connect tracking, lead routing, and nurture flows between your website, analytics, and CRM so teams can act on leads quickly.',
      cta: 'Explore Marketing Automation',
      tag: 'RevOps & Tracking',
      icon: 'cpu' as const,
    },
    {
      id: 'copy-attribution',
      number: '07',
      title: 'CONVERSION COPYWRITING & ATTRIBUTION REPORTING',
      description:
        'Clarify messaging across pages and campaigns, and deliver clear attribution reports showing which activities actually drive pipeline and revenue.',
      cta: 'Explore Conversion & Attribution',
      tag: 'Messaging & ROI',
      icon: 'document' as const,
    },
  ];

  // Section 04: What You Get Deliverables & Outcomes Data
  const deliverables = [
    {
      id: 'seo-deliv',
      number: '01',
      serviceName: 'Search Engine Optimization',
      whatYouGet:
        'Technical health fixes, keyword roadmap, on-page optimization, content briefs, and performance tracking.',
      outcome:
        'Predictable organic visibility that attracts qualified visitors without ongoing ad costs.',
      metricBadge: '+184% Organic Lift',
      tag: 'High-Intent Search',
    },
    {
      id: 'social-deliv',
      number: '02',
      serviceName: 'Social Media Marketing',
      whatYouGet:
        'Content plan, channel strategy, creative assets, and community engagement workflows.',
      outcome:
        'Consistent brand visibility that builds trust and keeps your business top of mind.',
      metricBadge: '4.2x Engagement Rate',
      tag: 'Multi-Channel Reach',
    },
    {
      id: 'perf-deliv',
      number: '03',
      serviceName: 'Performance Marketing',
      whatYouGet:
        'Campaign structure, audience targeting, ad creatives, bid strategy, and weekly optimization.',
      outcome:
        'Predictable, measurable lead acquisition with clear visibility on CPL and ROAS.',
      metricBadge: '-41% Cost Per Lead',
      tag: 'Paid Acquisition Engine',
    },
    {
      id: 'cro-deliv',
      number: '04',
      serviceName: 'Conversion Rate Optimization',
      whatYouGet:
        'Heatmap & session analysis, user journey audits, hypothesis backlog, and A/B test implementations.',
      outcome:
        'Higher percentage of visitors turning into pipeline without spending more on traffic.',
      metricBadge: '+94% Booking Rate',
      tag: 'Traffic Efficiency',
    },
    {
      id: 'funnel-deliv',
      number: '05',
      serviceName: 'Landing Page & Funnel Optimization',
      whatYouGet:
        'High-converting page layouts, message matching, mobile optimization, and funnel drop-off fixes.',
      outcome:
        'Smooth user journeys that guide prospects directly to the primary call-to-action.',
      metricBadge: '0 Drop-Off Leaks',
      tag: 'Frictionless Flow',
    },
    {
      id: 'automation-deliv',
      number: '06',
      serviceName: 'Analytics, CRM & Marketing Automation',
      whatYouGet:
        'Event tracking setup, CRM pipeline integration, lead scoring, and automated nurture sequences.',
      outcome:
        'Clean data pipeline where every lead is tracked, scored, and nurtured automatically.',
      metricBadge: '4 Min Response Time',
      tag: 'Full CRM Sync',
    },
    {
      id: 'copy-deliv',
      number: '07',
      serviceName: 'Conversion Copywriting & Attribution Reporting',
      whatYouGet:
        'Value-proposition messaging, headline variations, email drip copy, and multi-touch attribution dashboards.',
      outcome:
        'Compelling copy that converts, backed by clear reporting on which channels generate revenue.',
      metricBadge: '100% Closed-Loop ROI',
      tag: 'Transparent Value',
    },
  ];

  // Section 05: How We Work Stages Data
  const workStages = [
    {
      number: '01',
      title: '01 — AUDIT CHANNELS, FUNNELS & TRACKING',
      subtitle: 'Identify Growth Leaks & Immediate Quick Wins',
      description:
        'We review search health, active campaigns, page drop-offs, and analytics tracking to spot where traffic is lost and where the easiest gains are.',
      outputs: [
        'Full GA4, Tag Manager & CRM tracking integrity audit',
        'Landing page UX & conversion barrier diagnosis',
        'Paid ad account spend & keyword waste review',
        'Baseline benchmark across CAC, CPL, and ROAS',
      ],
      duration: 'Week 1–2',
    },
    {
      number: '02',
      title: '02 — MAP THE GROWTH & CONVERSION PLAN',
      subtitle: 'Prioritize High-Intent Acquisition & Funnel Fixes',
      description:
        'We build a prioritized 90-day plan focused on high-intent search, ad efficiency, key landing pages, and proper conversion instrumentation.',
      outputs: [
        'Prioritized 90-day growth backlog ranked by expected revenue impact',
        'Target buyer persona (ICP) and intent keyword matrix',
        'Wireframes & copy outlines for dedicated conversion funnels',
        'Custom multi-touch attribution architecture blueprint',
      ],
      duration: 'Week 3–4',
    },
    {
      number: '03',
      title: '03 — LAUNCH, OPTIMIZE & TEST IN CYCLES',
      subtitle: '2-Week Agile Sprints With Rapid Feedback',
      description:
        'We roll out campaign adjustments, page refinements, and messaging improvements in focused 2-week sprints—measuring impact after each release.',
      outputs: [
        'Live deployment of intent-matched landing pages',
        'A/B testing on value proposition headlines, forms, and CTAs',
        'Refined Google & LinkedIn audience campaigns with negative match pruning',
        'Automated CRM lead routing and speed-to-lead notification bots',
      ],
      duration: 'Bi-Weekly Sprints',
    },
    {
      number: '04',
      title: '04 — MEASURE ATTRIBUTION, REPORT & SCALE',
      subtitle: 'Scale Profitable Channels With Full Pipeline Clarity',
      description:
        'We review real pipeline numbers, assess channel-by-channel ROAS and CPL, and double down on the channels and funnels delivering the highest return.',
      outputs: [
        'Live executive dashboard showing pipeline influenced and revenue won',
        'Budget reallocation into winning campaigns with highest ROAS',
        'Continuous CRO hypothesis backlog for ongoing conversion lift',
        'Quarterly strategic roadmap reviews with leadership',
      ],
      duration: 'Ongoing Cadence',
    },
  ];

  // Section 06: Selected Growth Work (3 Case Studies - NO TABS!)
  const caseStudies = [
    {
      id: 'cs-01',
      title: 'CASE STUDY 01: SEO & Organic Growth',
      client: 'Synthetix Cloud',
      industry: 'Enterprise B2B SaaS',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      badge: 'Organic Scale & Intent',
      stats: [
        { label: 'Organic Traffic Lift', value: '+184%' },
        { label: 'Demo Request Growth', value: '3.2x' },
        { label: 'Top-3 Keywords', value: '42' },
      ],
      focus:
        'Technical SEO, content strategy, and search intent alignment for a mid-market SaaS platform.',
      whatWeSolve:
        'High bounce rates, poor keyword rankings for high-intent terms, and disjointed content architecture.',
      whatChanges:
        '+184% increase in organic search traffic, 3.2x growth in demo request form completions, and top-3 rankings for 42 high-value commercial keywords within 6 months.',
      testimonial:
        '"Our inbound demo volume transformed from unpredictable trickles to our primary pipeline driver."',
      author: 'Marcus Vance, VP Marketing at Synthetix',
    },
    {
      id: 'cs-02',
      title: 'CASE STUDY 02: Performance Marketing & ROAS',
      client: 'PayCore Global',
      industry: 'Fintech & Payment Solutions',
      image:
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
      badge: 'Paid Efficiency & Attribution',
      stats: [
        { label: 'Cost Per Lead (CPL)', value: '-41%' },
        { label: 'ROAS Improvement', value: '+68%' },
        { label: 'Attribution Coverage', value: '100%' },
      ],
      focus:
        'Paid search and social campaign restructuring, audience segmentation, and attribution modeling.',
      whatWeSolve:
        'Rising customer acquisition costs, ad spend wasted on broad audiences, and untracked downstream pipeline.',
      whatChanges:
        '-41% reduction in Cost Per Lead (CPL), +68% improvement in ROAS, and full closed-loop revenue attribution connecting ad spend directly to sales pipeline.',
      testimonial:
        '"We eliminated 35% of wasted ad spend while generating significantly more sales-accepted opportunities."',
      author: 'Elena Rostova, Chief Revenue Officer at PayCore',
    },
    {
      id: 'cs-03',
      title: 'CASE STUDY 03: Conversion & Funnel Optimization',
      client: 'Aegis Advisory',
      industry: 'B2B Professional Services',
      image:
        'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
      badge: 'Funnel Optimization & RevOps',
      stats: [
        { label: 'Booking Rate Lift', value: '+94%' },
        { label: 'Lead Response Time', value: '4 Min' },
        { label: 'Pipeline Generated', value: '2.0x' },
      ],
      focus:
        'Landing page redesign, multi-step booking funnel optimization, and automated CRM nurture flows.',
      whatWeSolve:
        '72% drop-off on lead capture forms, slow sales team follow-up, and generic, low-converting page copy.',
      whatChanges:
        '+94% increase in consultation booking rate, average lead response time dropped from 14 hours to 4 minutes, and qualified sales pipeline doubled in Q3.',
      testimonial:
        '"Our visitors now enjoy an effortless consultation booking flow that converts like clockwork."',
      author: 'Julian Thorne, Managing Partner at Aegis Advisory',
    },
  ];

  // Section 07: Flexible Engagement Models Data
  const engagementModels = [
    {
      id: 'foundation',
      name: 'GROWTH FOUNDATION',
      tagline: 'Audit, Fix Tracking & Launch High-Impact Funnels',
      bestFor:
        'Companies needing to audit current channels, fix broken tracking, and set up clear acquisition and conversion funnels.',
      typicalFlow:
        'Comprehensive 4-week audit → tracking & analytics fixes → high-priority landing page revamp → baseline growth roadmap.',
      features: [
        'Complete GA4, GTM & CRM tracking audit & instrumentation',
        'Conversion friction review across top 5 high-traffic pages',
        'Search visibility baseline & technical SEO remediations',
        '1 high-converting intent-matched landing page built and tested',
        'Executive roadmap with 90-day revenue expansion priorities',
      ],
      badge: '4-Week Setup',
      ctaText: 'Build the Foundation',
    },
    {
      id: 'performance',
      name: 'PERFORMANCE & CONVERSION',
      tagline: 'Scale Paid Media, Slash CPL & Accelerate Conversion',
      bestFor:
        'Teams with active ad spend or traffic who need to lower CPL, raise ROAS, and stop conversion drop-offs.',
      typicalFlow:
        'Sprint 1: Campaign restructure & conversion audit → Sprint 2: A/B page testing & ad creatives → Sprint 3+: Bi-weekly optimization & attribution.',
      features: [
        'Dedicated paid search & paid social campaign management',
        'Bi-weekly conversion rate optimization (CRO) A/B sprints',
        'Custom multi-variant landing page creation & copy testing',
        'Lead qualification, form scoring, and CRM routing automation',
        'Weekly CPL, ROAS, and pipeline contribution dashboards',
      ],
      badge: 'Most Popular',
      popular: true,
      ctaText: 'Improve Performance',
    },
    {
      id: 'partner',
      name: 'ONGOING GROWTH PARTNER',
      tagline: 'Full-Spectrum Growth Team Embedded in Your Business',
      bestFor:
        'Growing businesses seeking an embedded digital growth team across SEO, paid acquisition, CRO, and analytics.',
      typicalFlow:
        'Continuous monthly sprints across channels → unified attribution reporting → ongoing testing backlog → strategic revenue scaling.',
      features: [
        'Omnichannel growth execution: Organic SEO, Paid Search & Social',
        'Continuous CRO hypothesis backlog & UX journey iteration',
        'Full-funnel conversion copywriting and creative production',
        'Closed-loop multi-touch revenue attribution modeling',
        'Dedicated Growth Director & bi-weekly strategic executive reviews',
      ],
      badge: 'Quarterly Partnership',
      ctaText: 'Discuss Ongoing Growth',
    },
  ];

  // Section 08: FAQ Questions & Answers Data (8 items verbatim)
  const faqList = [
    {
      q: 'How quickly can we expect to see results from digital growth efforts?',
      a: 'Paid acquisition and conversion optimization (CRO) typically show measurable changes within 2 to 4 weeks once new campaigns or landing pages launch. SEO and organic search visibility build compounding momentum, typically showing significant movement within 60 to 90 days. We establish clear early indicators so you see directional progress before full ROI compounds.',
    },
    {
      q: 'Do you manage our ad spend directly or do we pay platforms ourselves?',
      a: 'You always pay advertising platforms (Google Ads, LinkedIn, Meta, etc.) directly through your own accounts. You retain 100% ownership and administrative control of your ad accounts, pixels, and data at all times. Our fees cover strategy, management, creative, technical setup, and optimization.',
    },
    {
      q: 'What tools and analytics platforms do you work with?',
      a: 'We work across modern analytics and marketing stacks including Google Analytics 4 (GA4), Google Tag Manager, HubSpot, Salesforce, Mixpanel, PostHog, Hotjar, Microsoft Clarity, SEMrush, Ahrefs, and major ad networks. If you have an existing stack, we optimize what you have before recommending changes.',
    },
    {
      q: 'How do you decide whether we need SEO, paid ads, or conversion optimization first?',
      a: 'We audit your current traffic, conversion rates, and unit economics during our initial evaluation. If you already have healthy traffic that isn’t converting, CRO and landing page optimization yield the fastest ROI. If you lack predictable traffic, paid ads build immediate pipeline while SEO creates compounding long-term value.',
    },
    {
      q: 'How does attribution work if our sales cycle is weeks or months long?',
      a: 'For B2B businesses with multi-touch, extended sales cycles, we implement first-touch, last-touch, and weighted multi-touch attribution connected directly to your CRM. This allows us to track which campaign or keyword originally introduced the buyer, what content engaged them mid-funnel, and what finally triggered the qualified sales opportunity.',
    },
    {
      q: 'Will you write the ad copy and design the landing pages, or do we need in-house resources?',
      a: 'We provide full end-to-end execution: conversion copywriting, landing page design, UI/UX development, ad creatives, and technical tracking setup. If you already have in-house designers or writers, we can collaborate seamlessly and provide creative briefs and technical direction.',
    },
    {
      q: 'What kind of reporting and communication can we expect?',
      a: 'You receive a live, transparent dashboard tracking core KPIs (traffic, conversion rate, CPL, ROAS, qualified pipeline) alongside weekly async updates and bi-weekly strategic review calls. We eliminate vanity metrics and report on numbers that matter to revenue.',
    },
    {
      q: 'How do we get started?',
      a: "Click 'Start a Conversation' to share your current growth bottlenecks and goals. We’ll conduct an initial review of your digital presence and outline a tailored roadmap and recommended engagement model within 48 hours.",
    },
  ];

  return (
    <div className="bg-canvas text-ink">
      {/* =========================================================================
          01 — HERO SECTION
          ========================================================================= */}
      <section className="relative overflow-hidden border-b border-line bg-[linear-gradient(125deg,#fffdf7_0%,#f4e1c1_55%,#e7eee4_100%)] py-16 lg:py-24">
        {/* Subtle grid backdrop */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#173b38_0.75px,transparent_0.75px)] [background-size:24px_24px] opacity-10" />

        <div className="relative mx-auto max-w-[1320px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Column: Core Positioning */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-accent">
                <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                DIGITAL GROWTH & EXPERIENCE
              </div>

              <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight text-ink md:text-5xl lg:text-6xl leading-[1.08]">
                Turn High-Intent Traffic Into Qualified Leads and Higher ROAS
              </h1>

              <p className="mt-5 text-lg leading-relaxed text-muted md:text-xl font-normal max-w-2xl">
                Convert more search and paid visitors into qualified leads through focused conversion optimization and connected analytics.
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  onClick={onBookCall}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition-all hover:bg-[#006969] hover:shadow-xl active:scale-[0.99]"
                >
                  Start a Conversation
                  <Icon name="arrow" className="h-4 w-4 -rotate-45" />
                </button>
                <button
                  onClick={() => scrollToSection('growth-leaks')}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line bg-ivory/80 px-6 py-3.5 text-sm font-semibold text-ink backdrop-blur-sm transition-all hover:border-accent hover:bg-ivory hover:text-accent"
                >
                  See Where Growth Leaks
                  <Icon name="arrow-down" className="h-4 w-4" />
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-line/60 pt-6">
                <div>
                  <div className="font-heading text-2xl font-bold text-ink lg:text-3xl">3.2x</div>
                  <div className="mt-1 text-xs text-muted font-medium">Avg Lead Velocity Lift</div>
                </div>
                <div>
                  <div className="font-heading text-2xl font-bold text-accent lg:text-3xl">-41%</div>
                  <div className="mt-1 text-xs text-muted font-medium">Blended CPL Reduction</div>
                </div>
                <div>
                  <div className="font-heading text-2xl font-bold text-ink lg:text-3xl">100%</div>
                  <div className="mt-1 text-xs text-muted font-medium">Closed-Loop Attribution</div>
                </div>
              </div>
            </div>

            {/* Right Column: Premium Growth Pipeline & Analytics Console Visual */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#23433e] bg-[#112320] p-5 text-white shadow-2xl relative overflow-hidden">
                {/* Glow effects */}
                <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-accent/20 blur-3xl" />
                <div className="pointer-events-none absolute -left-20 -bottom-20 h-52 w-52 rounded-full bg-[#18534f]/30 blur-3xl" />

                {/* Header of Console */}
                <div className="flex items-center justify-between border-b border-[#21413c] pb-3.5">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-mono font-semibold tracking-wider text-emerald-300 uppercase">
                      REVENUE FUNNEL ENGINE · LIVE
                    </span>
                  </div>
                  <span className="rounded bg-[#1a3833] px-2 py-0.5 text-[11px] font-mono text-zinc-300">
                    ROAS: 4.8x
                  </span>
                </div>

                {/* Visual Pipeline Journey: Traffic → Engagement → Conversion → Qualified Lead → Revenue */}
                <div className="mt-4">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    Customer Journey Throughput
                  </p>

                  <div className="mt-3 space-y-2.5">
                    {/* Step 1: Traffic */}
                    <div className="rounded-lg border border-[#274843] bg-[#152e2a] p-2.5 transition hover:border-accent">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="flex items-center gap-2 text-zinc-200">
                          <span className="flex h-5 w-5 items-center justify-center rounded bg-accent/20 text-[10px] text-accent">01</span>
                          Traffic (Organic & Paid)
                        </span>
                        <span className="font-mono text-zinc-300 font-bold">124,500 visits</span>
                      </div>
                      <div className="mt-2 h-1.5 w-full rounded-full bg-[#1d3d37] overflow-hidden">
                        <div className="h-full bg-emerald-400" style={{ width: '100%' }} />
                      </div>
                      <div className="mt-1.5 flex justify-between text-[10px] text-zinc-400">
                        <span>High-intent search & precision social</span>
                        <span className="text-emerald-400 font-mono">+34% YoY</span>
                      </div>
                    </div>

                    {/* Step 2: Engagement */}
                    <div className="rounded-lg border border-[#274843] bg-[#152e2a] p-2.5 transition hover:border-accent">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="flex items-center gap-2 text-zinc-200">
                          <span className="flex h-5 w-5 items-center justify-center rounded bg-accent/20 text-[10px] text-accent">02</span>
                          Engagement & Intent
                        </span>
                        <span className="font-mono text-zinc-300 font-bold">48,200 engaged</span>
                      </div>
                      <div className="mt-2 h-1.5 w-full rounded-full bg-[#1d3d37] overflow-hidden">
                        <div className="h-full bg-accent" style={{ width: '68%' }} />
                      </div>
                      <div className="mt-1.5 flex justify-between text-[10px] text-zinc-400">
                        <span>74% scroll depth · 3m 12s avg dwell</span>
                        <span className="text-zinc-300 font-mono">38.7% retain</span>
                      </div>
                    </div>

                    {/* Step 3: Conversion */}
                    <div className="rounded-lg border border-[#274843] bg-[#152e2a] p-2.5 transition hover:border-accent">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="flex items-center gap-2 text-zinc-200">
                          <span className="flex h-5 w-5 items-center justify-center rounded bg-accent/20 text-[10px] text-accent">03</span>
                          Conversion (Landing Pages)
                        </span>
                        <span className="font-mono text-zinc-300 font-bold">4,180 actions</span>
                      </div>
                      <div className="mt-2 h-1.5 w-full rounded-full bg-[#1d3d37] overflow-hidden">
                        <div className="h-full bg-teal-400" style={{ width: '42%' }} />
                      </div>
                      <div className="mt-1.5 flex justify-between text-[10px] text-zinc-400">
                        <span>Optimized 2-step booking & demo flows</span>
                        <span className="text-teal-300 font-mono font-semibold">+94% vs prev</span>
                      </div>
                    </div>

                    {/* Step 4: Qualified Lead */}
                    <div className="rounded-lg border border-[#274843] bg-[#152e2a] p-2.5 transition hover:border-accent">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="flex items-center gap-2 text-zinc-200">
                          <span className="flex h-5 w-5 items-center justify-center rounded bg-accent/20 text-[10px] text-accent">04</span>
                          Qualified Lead (MQL → SQL)
                        </span>
                        <span className="font-mono text-emerald-300 font-bold">842 sales-ready</span>
                      </div>
                      <div className="mt-2 h-1.5 w-full rounded-full bg-[#1d3d37] overflow-hidden">
                        <div className="h-full bg-emerald-500" style={{ width: '28%' }} />
                      </div>
                      <div className="mt-1.5 flex justify-between text-[10px] text-zinc-400">
                        <span>CRM sync · 4 min lead response SLA</span>
                        <span className="text-emerald-300 font-mono">82% SQL rate</span>
                      </div>
                    </div>

                    {/* Step 5: Revenue */}
                    <div className="rounded-lg border border-[#2a5951] bg-[#183934] p-2.5">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="flex items-center gap-2 text-emerald-200">
                          <span className="flex h-5 w-5 items-center justify-center rounded bg-emerald-500/30 text-[10px] text-emerald-300 font-bold">05</span>
                          Revenue & Pipeline
                        </span>
                        <span className="font-mono text-emerald-300 font-bold text-sm">$1.42M Created</span>
                      </div>
                      <div className="mt-2 h-1.5 w-full rounded-full bg-[#1d3d37] overflow-hidden">
                        <div className="h-full bg-emerald-400" style={{ width: '20%' }} />
                      </div>
                      <div className="mt-1.5 flex justify-between text-[10px] text-zinc-300">
                        <span>Closed-loop attributed deals</span>
                        <span className="text-emerald-400 font-mono font-bold">118 Contracts</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Console Footer Live Attribution Feed */}
                <div className="mt-4 border-t border-[#21413c] pt-3 flex items-center justify-between text-[11px] text-zinc-300">
                  <div className="flex items-center gap-2">
                    <Icon name="check-circle" className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Attribution: GA4 + CRM synchronized</span>
                  </div>
                  <span className="font-mono text-accent">CPL $68 (-41%)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          02 — WHERE GROWTH LEAKS
          ========================================================================= */}
      <section id="growth-leaks" className="border-b border-line bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          {/* Section Header */}
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
              WHERE THE FRICTION STARTS
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-5xl">
              Where Traffic Fails to Move Forward
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
              Visitors land on the site or see campaigns, but drop-offs, confusing journeys, and unclear numbers keep interest from turning into real pipeline.
            </p>
          </div>

          {/* Interactive Friction Explorer Grid */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: 4 Friction Point Cards */}
            <div className="lg:col-span-7 space-y-4">
              {frictionPoints.map((point, index) => {
                const isActive = activeFrictionIndex === index;
                return (
                  <div
                    key={point.id}
                    onClick={() => setActiveFrictionIndex(index)}
                    className={`cursor-pointer rounded-2xl border p-6 transition-all duration-200 ${
                      isActive
                        ? 'border-accent bg-sage/30 shadow-md ring-1 ring-accent'
                        : 'border-line bg-white/70 hover:border-accent/40 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold font-mono transition-colors ${
                            isActive
                              ? 'bg-accent text-white'
                              : 'bg-sand text-ink'
                          }`}
                        >
                          {point.id}
                        </span>
                        <span className="rounded-full bg-line/60 px-2.5 py-0.5 text-[11px] font-semibold text-ink">
                          {point.tag}
                        </span>
                      </div>
                      <span className="text-xs font-medium text-accent">
                        {isActive ? 'Inspecting' : 'Click to inspect'}
                      </span>
                    </div>

                    <h3 className="mt-3 font-heading text-lg font-bold text-ink md:text-xl">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {point.description}
                    </p>
                  </div>
                );
              })}

              {/* CTA linking to next section */}
              <div className="pt-2">
                <button
                  onClick={() => scrollToSection('growth-services')}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-accent hover:shadow-lg"
                >
                  See How We Fix Growth Leaks
                  <Icon name="arrow-down" className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right: Detailed Friction Diagnosis & Remediation Panel */}
            <div className="lg:col-span-5 sticky top-24">
              <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted">
                    <Icon name="shield" className="h-4 w-4 text-accent" />
                    <span>DIAGNOSIS & REMEDIATION</span>
                  </div>
                  <span className="rounded bg-accent/10 px-2.5 py-1 text-xs font-mono font-bold text-accent">
                    Leak #{frictionPoints[activeFrictionIndex].id}
                  </span>
                </div>

                <div className="mt-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-clay">
                    Identified Friction Symptom
                  </span>
                  <p className="mt-1.5 text-sm font-medium text-ink bg-clay/10 p-3.5 rounded-xl border border-clay/20">
                    {frictionPoints[activeFrictionIndex].symptom}
                  </p>
                </div>

                <div className="mt-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                    Nexora Systematic Resolution
                  </span>
                  <p className="mt-1.5 text-sm font-medium text-ink bg-sage/60 p-3.5 rounded-xl border border-accent/20">
                    {frictionPoints[activeFrictionIndex].fix}
                  </p>
                </div>

                <div className="mt-6 border-t border-line pt-5">
                  <div className="flex items-center justify-between text-xs text-muted mb-3 font-medium">
                    <span>Funnel Revenue Vulnerability</span>
                    <span className="text-clay font-bold">Critical Growth Blocker</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-sand/60 overflow-hidden">
                    <div
                      className="h-full bg-accent transition-all duration-300"
                      style={{ width: `${(activeFrictionIndex + 1) * 25}%` }}
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    onClick={onBookCall}
                    className="w-full inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#006969]"
                  >
                    Audit This Leak With an Expert
                    <Icon name="arrow" className="h-4 w-4 -rotate-45" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          03 — DIGITAL GROWTH SERVICES
          ========================================================================= */}
      <section id="growth-services" className="border-b border-line bg-canvas py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          {/* Section Header */}
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
              WHAT WE DO
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-5xl">
              Build a Growth System That Turns Attention Into Action
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
              From search visibility and paid acquisition to conversion optimization and attribution, we connect the parts of your digital growth system so every improvement has a clear purpose.
            </p>
          </div>

          {/* 7 Services Grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {digitalGrowthServices.map((service) => (
              <div
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-white p-7 transition-all duration-200 hover:border-accent hover:shadow-lg hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sand/70 text-ink font-bold font-mono text-sm group-hover:bg-accent group-hover:text-white transition-colors">
                      {service.number}
                    </span>
                    <span className="rounded-full bg-sage px-3 py-1 text-xs font-semibold text-accent">
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl font-bold text-ink group-hover:text-accent transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-line/60 pt-5">
                  <button
                    onClick={() => {
                      scrollToSection('engagement-models');
                    }}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-accent group-hover:text-ink transition-colors"
                  >
                    <span>{service.cta}</span>
                    <Icon name="arrow" className="h-4 w-4 -rotate-45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          04 — WHAT YOU GET
          ========================================================================= */}
      <section className="border-y border-line bg-[#f8f5ed] py-20 lg:py-25">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          {/* Header */}
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <p className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-accent">
              <span className="h-1.5 w-5 rounded-full bg-accent" />
              HOW YOUR CUSTOMER JOURNEY SMOOTHS OUT
            </p>

            {/* Heading */}
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-[42px]">
              Turn More Visitors Into Customers With a Clearer Digital Journey
            </h2>

            {/* Description */}
            <p className="mt-4 text-base leading-relaxed text-muted">
              We connect acquisition, conversion, tracking, and follow-up so your customers move through a clearer journey—and your team can see what is actually driving growth.
            </p>
          </div>

          {/* Interactive Deliverables Docket Selector */}
          <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
            {/* Left Nav: 7 Services List */}
            <div className="space-y-2 max-h-[580px] overflow-y-auto pr-2">
              {deliverables.map((item, idx) => {
                const isSelected = activeDeliverableIndex === idx;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveDeliverableIndex(idx)}
                    className={`w-full rounded-xl border p-4 text-left transition-all ${
                      isSelected
                        ? 'border-accent bg-ivory shadow-md ring-1 ring-accent'
                        : 'border-line/70 bg-white/60 hover:bg-white hover:border-line'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs font-bold ${
                          isSelected ? 'text-accent' : 'text-ink'
                        }`}
                      >
                        {item.serviceName}
                      </span>
                      <Icon
                        name="chart"
                        className={`h-4 w-4 ${
                          isSelected ? 'text-accent' : 'text-muted'
                        }`}
                      />
                    </div>
                    <span className="mt-1 block text-[11px] text-muted">
                      {item.metricBadge}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Display: Dual View "What You Get" vs "Outcome" */}
            <div className="rounded-3xl border border-line bg-ivory p-8 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
                  <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">
                    DELIVERABLE SPECIFICATION
                  </span>
                  <span className="font-mono text-xs text-muted">
                    0{activeDeliverableIndex + 1} / 07
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-2xl font-bold text-ink">
                  {deliverables[activeDeliverableIndex].serviceName}
                </h3>

                <div className="mt-6 space-y-6">
                  {/* What you get */}
                  <div className="rounded-2xl border border-accent/20 bg-sage/50 p-5">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-accent text-white">
                        <Icon name="check" className="h-3.5 w-3.5" />
                      </span>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-accent font-mono">
                        WHAT YOU GET:
                      </h4>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-ink/90 font-medium">
                      {deliverables[activeDeliverableIndex].whatYouGet}
                    </p>
                  </div>

                  {/* Outcome */}
                  <div className="rounded-2xl border border-[#d6c6aa] bg-[#f9eedc]/70 p-5">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#a45e40] text-white">
                        <Icon name="spark" className="h-3.5 w-3.5" />
                      </span>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#a45e40] font-mono">
                        THE BUSINESS OUTCOME:
                      </h4>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-ink/90 font-medium">
                      {deliverables[activeDeliverableIndex].outcome}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-line pt-6 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-muted">
                  Full attribution tracking and revenue-connected reporting included.
                </span>
                <button
                  onClick={onBookCall}
                  className="rounded-xl bg-accent px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#006969]"
                >
                  Scope This Growth Work
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          05 — HOW WE WORK
          ========================================================================= */}
      <section className="scroll-mt-20 bg-ink py-20 text-ivory lg:py-25">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          {/* Header */}
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <p className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-sand">
              <span className="h-1.5 w-5 rounded-full bg-sand" />
              HOW WE WORK
            </p>

            {/* Heading */}
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-[42px]">
              From Growth Audit to Measurable Improvement
            </h2>

            {/* Description */}
            <p className="mt-4 text-base leading-relaxed text-[#c0d4c8]">
              We start with the channels, funnels, and numbers already in front of you, identify where growth is leaking, build a focused plan, and continuously improve based on real performance signals.
            </p>
          </div>

          {/* Stepper Tabs */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3">
            {workStages.map((stage, idx) => {
              const isActive = activeWorkStage === idx;
              return (
                <button
                  key={stage.number}
                  onClick={() => setActiveWorkStage(idx)}
                  className={`rounded-2xl border p-5 text-left transition-all ${
                    isActive
                      ? 'border-sand bg-sand text-ink shadow-xl'
                      : 'border-white/10 bg-white/5 text-white hover:bg-white/10'
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-bold ${
                      isActive ? 'text-accent' : 'text-sand'
                    }`}
                  >
                    STAGE {stage.number}
                  </span>
                  <h4 className="mt-2 font-heading text-sm font-semibold line-clamp-1">
                    {stage.title.replace(/^\d+\s*—\s*/, '')}
                  </h4>
                </button>
              );
            })}
          </div>

          {/* Active Stage Detailed Card */}
          <div className="mt-6 rounded-3xl border border-[#3e6659] bg-[#122e2a] p-8 lg:p-10 shadow-2xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-sand">
                  STAGE {workStages[activeWorkStage].number} // {workStages[activeWorkStage].duration}
                </span>
                <h3 className="mt-1 font-heading text-2xl font-bold text-white md:text-3xl">
                  {workStages[activeWorkStage].title}
                </h3>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-sand">
                <Icon name="check" className="h-3.5 w-3.5 text-sand" />
                Active Growth Phase
              </span>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <h4 className="text-xs uppercase font-mono font-semibold text-sand tracking-wider">
                  Phase Objectives & Process:
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#c0d4c8]">
                  {workStages[activeWorkStage].description}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-sand/90 font-medium">
                  {workStages[activeWorkStage].subtitle}
                </p>
              </div>

              <div>
                <h4 className="text-xs uppercase font-mono font-semibold text-sand tracking-wider">
                  Key Deliverables & Action Items:
                </h4>
                <div className="mt-2 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-white">
                  <div className="space-y-2.5">
                    {workStages[activeWorkStage].outputs.map((output, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <Icon name="check" className="h-3.5 w-3.5 text-emerald-400 mt-0.5 shrink-0" />
                        <span className="leading-relaxed">{output}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-between items-center border-t border-white/10 pt-6 text-xs text-sand">
              <button
                onClick={() => setActiveWorkStage((prev) => (prev > 0 ? prev - 1 : 3))}
                className="hover:underline flex items-center gap-1"
              >
                ← Previous Stage
              </button>
              <button
                onClick={() => setActiveWorkStage((prev) => (prev < 3 ? prev + 1 : 0))}
                className="hover:underline flex items-center gap-1"
              >
                Next Stage →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          07 — FLEXIBLE ENGAGEMENT MODELS
          ========================================================================= */}
      <section id="engagement-models" className="border-b border-line bg-canvas py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          {/* Section Header */}
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
              FLEXIBLE WAYS TO WORK WITH US
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-5xl">
              Choose the Growth Model That Fits Your Stage
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
              Whether you need to establish the fundamentals, improve an active growth engine, or build ongoing momentum, we can structure the engagement around your priorities.
            </p>
          </div>

          {/* 3 Models Grid */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {engagementModels.map((model, idx) => {
              const isSelected = selectedEngagement === idx;
              return (
                <div
                  key={model.id}
                  onClick={() => setSelectedEngagement(idx)}
                  className={`relative flex flex-col justify-between rounded-2xl border p-8 transition-all cursor-pointer ${
                    model.popular
                      ? 'border-accent bg-white shadow-xl ring-2 ring-accent'
                      : isSelected
                      ? 'border-accent bg-white shadow-lg'
                      : 'border-line bg-white/80 hover:border-accent/40 hover:bg-white'
                  }`}
                >
                  {model.popular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-md">
                      {model.badge}
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
                        MODEL 0{idx + 1}
                      </span>
                      {!model.popular && (
                        <span className="rounded-full bg-line/60 px-2.5 py-0.5 text-[11px] font-semibold text-muted">
                          {model.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-heading text-2xl font-bold text-ink">
                      {model.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-accent">
                      {model.tagline}
                    </p>

                    {/* Best for */}
                    <div className="mt-5 border-t border-line/60 pt-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-ink">
                        Best For:
                      </span>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {model.bestFor}
                      </p>
                    </div>

                    {/* Typical Flow */}
                    <div className="mt-4 rounded-xl border border-line/70 bg-canvas/60 p-3.5">
                      <span className="text-xs font-bold uppercase tracking-wider text-accent">
                        Typical Flow:
                      </span>
                      <p className="mt-1 text-xs leading-relaxed text-ink font-medium">
                        {model.typicalFlow}
                      </p>
                    </div>

                    {/* Features */}
                    <div className="mt-6 space-y-2.5">
                      <span className="text-xs font-bold uppercase tracking-wider text-ink">
                        What is Included:
                      </span>
                      {model.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2.5 text-xs text-muted">
                          <Icon name="check" className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 border-t border-line pt-6">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onBookCall();
                      }}
                      className={`w-full inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
                        model.popular
                          ? 'bg-accent text-white hover:bg-[#006969] shadow-md'
                          : 'border border-line bg-canvas text-ink hover:border-accent hover:bg-sage'
                      }`}
                    >
                      {model.ctaText}
                      <Icon name="arrow" className="h-4 w-4 -rotate-45" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          06 — SELECTED GROWTH WORK (NO TABS!)
          ========================================================================= */}
      <section className="border-b border-line bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          {/* Section Header */}
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
              SELECTED GROWTH WORK
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-5xl">
              Turning Digital Friction Into Measurable Growth
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
              More traffic is only part of the equation. We focus on what happens after the click—from the first visit through conversion and into measurable pipeline.
            </p>
          </div>

          {/* 3 Full-Featured Case Studies Displayed Simultaneously (NO TABS) */}
          <div className="mt-12 space-y-12">
            {caseStudies.map((cs) => (
              <div
                key={cs.id}
                className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-all hover:border-accent hover:shadow-md"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left Column: Visual Image & Metric Highlights */}
                  <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-[420px] bg-ink">
                    <img
                      src={cs.image}
                      alt={cs.title}
                      className="h-full w-full object-cover opacity-85 transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

                    <div className="absolute top-4 left-4">
                      <span className="rounded-full bg-white/90 backdrop-blur-sm px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-ink shadow-sm">
                        {cs.industry}
                      </span>
                    </div>

                    <div className="absolute bottom-5 left-5 right-5">
                      <span className="rounded bg-accent/80 backdrop-blur-sm px-2.5 py-0.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-white">
                        {cs.badge}
                      </span>
                      <h4 className="mt-1 text-lg font-bold text-white font-heading">
                        {cs.client}
                      </h4>

                      {/* Key Metric Highlights */}
                      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/20 pt-3">
                        {cs.stats.map((s, idx) => (
                          <div key={idx}>
                            <div className="font-heading text-lg font-bold text-emerald-400">
                              {s.value}
                            </div>
                            <div className="text-[10px] text-zinc-300 font-medium">
                              {s.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Case Details & Outcomes */}
                  <div className="lg:col-span-7 p-7 lg:p-10 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between border-b border-line pb-4">
                        <h3 className="font-heading text-xl lg:text-2xl font-bold text-ink">
                          {cs.title}
                        </h3>
                      </div>

                      {/* Focus */}
                      <div className="mt-5">
                        <span className="text-xs font-bold uppercase tracking-wider text-accent">
                          Focus
                        </span>
                        <p className="mt-1 text-sm leading-relaxed text-ink font-medium">
                          {cs.focus}
                        </p>
                      </div>

                      {/* What We Solve */}
                      <div className="mt-4">
                        <span className="text-xs font-bold uppercase tracking-wider text-clay">
                          What We Solve
                        </span>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {cs.whatWeSolve}
                        </p>
                      </div>

                      {/* What Changes */}
                      <div className="mt-4 rounded-xl border border-accent/20 bg-sage/40 p-4">
                        <span className="text-xs font-bold uppercase tracking-wider text-accent">
                          What Changes
                        </span>
                        <p className="mt-1 text-sm leading-relaxed text-ink font-medium">
                          {cs.whatChanges}
                        </p>
                      </div>

                      {/* Testimonial Quote */}
                      <blockquote className="mt-5 border-l-2 border-accent pl-4 text-xs italic text-muted">
                        {cs.testimonial}
                        <footer className="mt-1 not-italic font-semibold text-ink">
                          — {cs.author}
                        </footer>
                      </blockquote>
                    </div>

                    <div className="mt-8 border-t border-line pt-6 flex flex-wrap items-center justify-between gap-4">
                      <button
                        onClick={() => onNavigate('case-studies')}
                        className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#006969]"
                      >
                        View Case Study
                        <Icon name="arrow" className="h-4 w-4 -rotate-45" />
                      </button>

                      <button
                        onClick={onBookCall}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-accent transition-colors"
                      >
                        <span>Discuss similar results for your business</span>
                        <Icon name="arrow" className="h-3.5 w-3.5 -rotate-45" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          08 — PRACTICAL ANSWERS BEFORE YOU START (FAQ)
          ========================================================================= */}
      <section className="border-b border-line bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          {/* Section Header */}
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
              FAQ
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-5xl">
              Practical Answers Before You Start
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
              Straightforward answers regarding timelines, platform ownership, analytics setup, attribution, and our execution workflow.
            </p>
          </div>

          {/* 8 FAQs Accordion */}
          <div className="mt-12 space-y-4 max-w-4xl">
            {faqList.map((item, idx) => {
              const isOpen = !!openFaq[idx];
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-line bg-white overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="flex w-full items-center justify-between p-6 text-left transition hover:bg-canvas/50"
                  >
                    <span className="font-heading text-base md:text-lg font-bold text-ink pr-4">
                      {item.q}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-transform duration-200 ${
                        isOpen
                          ? 'rotate-180 border-accent bg-accent text-white'
                          : 'border-line text-muted'
                      }`}
                    >
                      <Icon name="chevron-down" className="h-4 w-4" />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-line/60 bg-canvas/30 px-6 pb-6 pt-4 text-sm md:text-base leading-relaxed text-muted">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          09 — FINAL CTA (NO FORM INPUTS!)
          ========================================================================= */}
      <section className="relative overflow-hidden bg-[#112c29] py-16 text-white lg:py-24">
        {/* Architectural backdrop glow */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 -bottom-32 h-96 w-96 rounded-full bg-[#18534f]/30 blur-3xl" />

        <div className="relative mx-auto max-w-[1320px] px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-400">
              READY TO CLOSE THE GROWTH GAPS?
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl leading-tight">
              Turn More of Your Traffic Into Real Pipeline
            </h2>
            <p className="mt-5 text-base leading-relaxed text-zinc-300 md:text-lg">
              If traffic is coming in but growth isn't keeping up, let's find where the journey breaks, fix the highest-impact leaks, and build a growth system you can measure.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={onBookCall}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:bg-[#006969] hover:shadow-xl"
              >
                Start a Conversation
                <Icon name="arrow" className="h-4 w-4 -rotate-45" />
              </button>
              <button
                onClick={() => scrollToSection('growth-leaks')}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-emerald-400 hover:bg-white/10"
              >
                See Where Growth Leaks
                <Icon name="arrow-down" className="h-4 w-4" />
              </button>
            </div>

            {/* Reassurance points */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2 text-xs text-zinc-300">
                <Icon name="check-circle" className="h-4 w-4 text-emerald-400" />
                <span>Zero long-term lock-in</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-300">
                <Icon name="check-circle" className="h-4 w-4 text-emerald-400" />
                <span>Direct platform account ownership</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-300">
                <Icon name="check-circle" className="h-4 w-4 text-emerald-400" />
                <span>Closed-loop pipeline attribution</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
