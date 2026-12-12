import { useState } from 'react';
import { Icon } from '../components/icons';
import { PageId } from '../types';

interface PageProps {
  onNavigate: (page: PageId) => void;
  onBookCall: () => void;
}

export function BusinessGrowthPage({ onNavigate, onBookCall }: PageProps) {
  // Section 02: Selected Friction Point State
  const [activeFrictionIndex, setActiveFrictionIndex] = useState(0);

  // Section 03: Service Filter State
  const [serviceFilter, setServiceFilter] = useState<'all' | 'core' | 'addons'>('all');

  // Section 04: Selected Deliverable Tab State
  const [activeDeliverableIndex, setActiveDeliverableIndex] = useState(0);

  // Section 05: How We Work Step State
  const [activeWorkStep, setActiveWorkStep] = useState(0);

  // Section 06: Selected Engagement Model State
  const [selectedEngagement, setSelectedEngagement] = useState<number>(0);

  // Section 08: FAQ Accordion State (all 5 questions can be toggled)
  const [openFaq, setOpenFaq] = useState<Record<number, boolean>>({
    0: true,
    1: false,
    2: false,
    3: false,
    4: false,
  });

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  // Section 02: Friction Points Data
  const frictionPoints = [
    {
      id: 'plateau',
      title: 'Growth has plateaued or feels reactive',
      summary:
        'Plans change week to week, priorities stay unclear, and leadership has to react to problems instead of staying ahead of them.',
      badge: 'Directional Risk',
      symptom: 'Constantly pivoting initiatives without measurable milestone completion.',
      rootCause: 'Lack of shared ICP segmentation and realistic execution capacity modeling.',
      solution: '90-day disciplined scaling roadmap with quarterly board-level milestone locks.',
    },
    {
      id: 'bottlenecks',
      title: 'Leads stall between teams, delivery slows down, or margins tighten',
      summary:
        'Handoffs break down as volume grows, bottlenecks slow delivery, and rising costs squeeze profits.',
      badge: 'Margin Compression',
      symptom: 'Sales closes deals that operations cannot fulfill without manual heroics.',
      rootCause: 'Friction at cross-team handoffs, untracked SLA leakages, and manual workarounds.',
      solution: 'End-to-end diagnostic audit mapping pipeline leaks and operational bottlenecks.',
    },
    {
      id: 'packaging',
      title: 'You are launching an offer, changing pricing, or entering a new market',
      summary:
        'Packaging, pricing, or expansion moves forward without tested assumptions or clear unit economics.',
      badge: 'Pricing & GTM Risk',
      symptom: 'Prospects say your offer is confusing or sales cycles drag out across quarters.',
      rootCause: 'Unstructured packaging tiers, vague positioning, and unvalidated CAC-to-LTV ratios.',
      solution: 'Structured pricing tier redesign, positioning angles, and phased rollout sequence.',
    },
    {
      id: 'stack',
      title: 'You face build-vs-buy or stack decisions',
      summary:
        'Teams waste money on overlapping tools, over-scoped builds, or unclear trade-offs that slow execution down.',
      badge: 'Capital Allocation Waste',
      symptom: 'Runaway software license subscriptions and multi-month delays on custom builds.',
      rootCause: 'Premature optimization and building non-core utilities instead of leveraging proven SaaS.',
      solution: '14-day Build-vs-Buy Feasibility & Tech Stack rationalization roadmap.',
    },
  ];

  // Section 03: Core Services Data (Removed 'Business & Operational Bottleneck Audits' as requested)
  const coreServices = [
    {
      id: 'growth-strategy',
      type: 'core',
      title: 'Growth Strategy & Scaling Roadmaps',
      description:
        'Defining 90-day, 6-month, or annual growth priorities, target customer segments (ICPs), and revenue milestones tied to realistic execution capacity.',
      tag: 'Foundational Strategy',
      badge: 'Core Service',
      timeframe: '2–4 Weeks Initial Roadmap',
      keyBenefit: 'Replaces scattered guesswork with realistic quarterly milestones.',
    },
    {
      id: 'analytics-kpi',
      type: 'core',
      title: 'Analytics, Funnel & KPI Advisory',
      description:
        'Evaluating performance data across web, CRM, marketing, and operations—turning metrics and tracking into clear decisions on what to optimize or scale next.',
      tag: 'Intelligence & Telemetry',
      badge: 'Core Service',
      timeframe: 'Ongoing or Milestone Sprint',
      keyBenefit: 'Converts fragmented dashboard noise into dependable executive scorecards.',
    },
    {
      id: 'gtm-pricing',
      type: 'core',
      title: 'Go-To-Market (GTM) & Pricing Strategy',
      description:
        'Structuring service or product packaging, pricing tiers, positioning, and rollout steps for new launches or new markets.',
      tag: 'Revenue Packaging',
      badge: 'Core Service',
      timeframe: '3-Week Sprint',
      keyBenefit: 'Clarifies what you sell, how it is priced, and how buyer committees approve it.',
    },
    {
      id: 'build-vs-buy',
      type: 'addon',
      title: 'Product & MVP Scoping / Build-vs-Buy Advisory (Add-On)',
      description:
        'Helping decide what to custom-build, what to buy or configure, and how to scope an MVP or upgrade so budget and timelines stay protected.',
      tag: 'Technical Scoping',
      badge: 'High-Impact Add-On',
      timeframe: 'Focused 14-Day Appraisal',
      keyBenefit: 'Prevents six-figure software misallocations before engineering code begins.',
    },
    {
      id: 'tech-stack-audit',
      type: 'addon',
      title: 'Digital Maturity & Tech Stack Audit (Add-On)',
      description:
        'Assessing current tools, software licenses, integrations, and manual workarounds to eliminate wasted spend, gaps, and friction.',
      tag: 'Efficiency & Tooling',
      badge: 'High-Impact Add-On',
      timeframe: '2-Week Review',
      keyBenefit: 'Cuts duplicate SaaS overhead and removes manual copy-paste friction.',
    },
    {
      id: 'unit-economics',
      type: 'addon',
      title: 'Unit Economics, Market Readiness & Advisory Check-Ins (Add-On)',
      description:
        'Reviewing customer acquisition cost (CAC), conversion/retention health, new-market readiness, and ongoing leadership check-ins as plans roll out.',
      tag: 'Financial Health',
      badge: 'High-Impact Add-On',
      timeframe: 'Monthly Advisory Cadence',
      keyBenefit: 'Validates margin math before ramping sales spend and marketing budgets.',
    },
  ];

  const filteredServices = coreServices.filter((s) => {
    if (serviceFilter === 'core') return s.type === 'core';
    if (serviceFilter === 'addons') return s.type === 'addon';
    return true;
  });

  // Section 04: What You Get / Deliverables & Outcomes Data (Removed 'Business & Operational Bottleneck Audits' as requested)
  const deliverables = [
    {
      title: 'Growth Strategy & Scaling Roadmaps',
      whatYouGet:
        'A 90-day, 6-month, and 12-month growth roadmap with defined target customer segments (ICPs) and quarterly revenue milestones tied to realistic execution capacity.',
      outcome:
        'Your team focuses on clear priorities instead of scattered initiatives and executes against realistic targets.',
      artifactLabel: 'STRATEGY DOSSIER',
      outcomeLabel: 'ORGANIZATIONAL SHIFT',
      icon: 'compass' as const,
      tag: 'Execution Roadmap',
    },
    {
      title: 'Analytics, Funnel & KPI Advisory',
      whatYouGet:
        'A unified KPI scorecard, funnel conversion breakdown, tracking gap fixes, and a recurring review rhythm across web, CRM, marketing, and operations.',
      outcome:
        'Leadership makes decisions from reliable numbers rather than guesswork and knows what to scale, refine, or cut.',
      artifactLabel: 'UNIFIED SCORECARD',
      outcomeLabel: 'ORGANIZATIONAL SHIFT',
      icon: 'spark' as const,
      tag: 'Data Reliability',
    },
    {
      title: 'Go-To-Market (GTM) & Pricing Strategy',
      whatYouGet:
        'Structured service or product packaging, pricing tiers, positioning angles, and a practical rollout plan for new launches or markets.',
      outcome:
        'Your offer is clearer to buy and easier to launch with a repeatable go-to-market sequence.',
      artifactLabel: 'PACKAGING PLAYBOOK',
      outcomeLabel: 'ORGANIZATIONAL SHIFT',
      icon: 'layers' as const,
      tag: 'Revenue Packaging',
    },
    {
      title: 'Product & MVP Scoping / Build-vs-Buy Advisory (Add-On)',
      whatYouGet:
        'A prioritized MVP scope (Must-Have vs. Later), a build-vs-buy recommendation breakdown, and practical budget and timeline boundaries.',
      outcome:
        'You avoid overbuilding or buying the wrong software, keeping spend and timelines protected.',
      artifactLabel: 'BUILD-VS-BUY BLUEPRINT',
      outcomeLabel: 'ORGANIZATIONAL SHIFT',
      icon: 'code' as const,
      tag: 'Capital Protection',
    },
    {
      title: 'Digital Maturity & Tech Stack Audit (Add-On)',
      whatYouGet:
        'A complete review of your current tools, software licenses, integrations, and manual workarounds with a phased cleanup plan.',
      outcome:
        'You cut wasted software spend and eliminate repetitive manual handoffs between disconnected tools.',
      artifactLabel: 'TOOLING AUDIT & CLEANUP',
      outcomeLabel: 'ORGANIZATIONAL SHIFT',
      icon: 'cpu' as const,
      tag: 'Waste Elimination',
    },
    {
      title: 'Unit Economics, Market Readiness & Advisory Check-Ins (Add-On)',
      whatYouGet:
        'A clear view of CAC, funnel conversion, and retention health, a new-market readiness check, and structured advisory check-in notes.',
      outcome:
        'You verify that the growth math works before scaling spend and stay on track with steady guidance as plans roll out.',
      artifactLabel: 'FINANCIAL MODEL & LOGS',
      outcomeLabel: 'ORGANIZATIONAL SHIFT',
      icon: 'shield' as const,
      tag: 'Margin Modeling',
    },
  ];

  // Section 05: How We Work Steps Data
  const workSteps = [
    {
      number: '01',
      title: 'Align on Goals, Numbers & Bottlenecks',
      phase: 'Discovery & baseline check',
      description:
        'We start with a focused working session to review your current revenue goals, funnel and operational numbers, active tools, and team capacity. You do not need polished reports beforehand—we look at what is actually happening on the ground so we know where to focus.',
      milestone: 'Shared baseline brief & focus areas identified without paperwork overhead.',
      duration: 'Day 1 to 3',
    },
    {
      number: '02',
      title: 'Audit & Pinpoint High-Impact Priorities',
      phase: 'Early engagement — Diagnostic findings',
      description:
        'We examine your sales funnel, delivery workflows, unit economics, and GTM or tech gaps to separate real growth levers from noise. Instead of handing over a giant list of theory, we isolate the bottlenecks and opportunities that move revenue or efficiency first.',
      milestone: 'Forensic diagnostic findings isolating highest-yield operational leaks.',
      duration: 'Day 4 to 10',
    },
    {
      number: '03',
      title: 'Build Your Roadmap & Action Plan',
      phase: 'Clear scope, milestones & ownership',
      description:
        'Together, we shape a practical 90-day, 6-month, or annual roadmap—covering ICP focus, offer/pricing structure, MVP or stack decisions, and clear milestones. Every priority is tied to realistic team capacity and clear ownership so nothing sits on a shelf.',
      milestone: 'Actionable executive roadmap with defined milestones and team ownership.',
      duration: 'Day 11 to 14',
    },
    {
      number: '04',
      title: 'Execute, Review & Refine',
      phase: 'Ongoing cadence — Check-ins & adjustments',
      description:
        'As your team rolls out the plan, we hold structured advisory check-ins to track KPIs, troubleshoot roadblocks, and refine priorities as real market feedback comes in. When specialized engineering, growth campaigns, or automation are needed next, the roadmap transitions smoothly into execution.',
      milestone: 'Recurring advisory cadence ensuring seamless implementation and continuous ROI.',
      duration: 'Ongoing Cadence',
    },
  ];

  // Section 06: Engagement Models Data
  const engagementModels = [
    {
      id: 'audits',
      title: 'Strategic Audits & Scoping',
      badge: 'FOCUSED START',
      duration: '14 Days Fixed Sprint',
      description:
        'Focused 14-day diagnostics covering bottleneck identification, tech stack consolidation, or MVP/build-vs-buy trade-offs before committing major capital.',
      deliverables: [
        'Operational bottleneck map & revenue leak audit',
        'Build-vs-Buy trade-off & software license appraisal',
        'Executive roadmap with 90-day milestone priorities',
      ],
      idealFor: 'Leaders seeking fast clarity and objective validation before spending capital.',
    },
    {
      id: 'roadmaps',
      title: 'Project-Based Roadmaps',
      badge: 'MILESTONE DELIVERY',
      duration: '4 to 8 Weeks Phased',
      description:
        'Defined scope and clear milestone delivery for 90-day, 6-month, or annual GTM strategies, pricing structures, and unified KPI scorecards.',
      deliverables: [
        'Complete GTM packaging & pricing tier architecture',
        'Cross-functional operational workflow blueprints',
        'Unified KPI scorecard across sales, ops & marketing',
      ],
      idealFor: 'Teams launching new offers, entering new markets, or overhauling core delivery.',
    },
    {
      id: 'advisory',
      title: 'Ongoing Advisory & Retainers',
      badge: 'EMBEDDED MOMENTUM',
      duration: 'Monthly Structured Cadence',
      description:
        'Structured check-in cadence, KPI tracking, and hands-on guidance as leadership rolls out changes and responds to market feedback.',
      deliverables: [
        'Bi-weekly or monthly executive alignment check-ins',
        'Real-time troubleshooting of operational roadblocks',
        'Seamless handoff to technical, AI, or growth squads',
      ],
      idealFor: 'Executive teams who want continuous strategic accountability alongside their team.',
    },
  ];

  // Section 07: Three Case Studies with Images (No Tabs!)
  const caseStudiesData = [
    {
      id: 'saas-gtm',
      title: 'B2B SaaS Growth & GTM Alignment',
      category: 'B2B SOFTWARE / GTM STRATEGY',
      image:
        'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80',
      client: 'CloudMetrics Suite',
      challenge:
        'A growing SaaS business struggled with fragmented pricing models and unclear sales-to-delivery handoffs.',
      outcome:
        'Restructured GTM offer packaging and created a unified 90-day roadmap that eliminated pipeline friction and improved qualified deal progression.',
      metrics: [
        { stat: '+48%', label: 'Qualified Pipeline Velocity' },
        { stat: '90 Days', label: 'To Unified Roadmap' },
        { stat: '100%', label: 'Executive Board Alignment' },
      ],
      takeaways: [
        'Eliminated 3 confusing custom tiers into 2 high-conversion packages.',
        'Established clear sales-to-delivery SLA handoffs that reduced onboarding lag.',
      ],
    },
    {
      id: 'operational-stack',
      title: 'Operational Audit & Stack Consolidation',
      category: 'ENTERPRISE SERVICES / OPERATIONS',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
      client: 'Vanguard Logistics & Services',
      challenge:
        'A scaling service team experienced margin compression from overlapping tool licenses and manual data entry.',
      outcome:
        'Identified top operational leaks, streamlined software tools, and cut manual coordination steps by 35% without adding headcount.',
      metrics: [
        { stat: '-35%', label: 'Manual Coordination Steps' },
        { stat: '$110k', label: 'Eliminated Software Waste' },
        { stat: '0', label: 'Additional Headcount Required' },
      ],
      takeaways: [
        'Consolidated 6 overlapping SaaS subscriptions into a streamlined operational hub.',
        'Freed senior operators to focus on high-margin enterprise accounts.',
      ],
    },
    {
      id: 'build-vs-buy-scale',
      title: 'Fintech & HealthTech Build-vs-Buy & Pricing Scale',
      category: 'FINTECH & HEALTHCARE / CAPITAL ALLOCATION',
      image:
        'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80',
      client: 'NovaPay Health Platform',
      challenge:
        'Executive leadership was deadlocked between custom-building a costly proprietary payments engine or integrating proven enterprise infrastructure.',
      outcome:
        'Delivered a rigorous 14-day build-vs-buy feasibility appraisal, pre-empting $550k in wasted engineering burn and accelerating commercial launch by 6 months.',
      metrics: [
        { stat: '$550k', label: 'Development Burn Saved' },
        { stat: '6 Months', label: 'Accelerated Time-to-Market' },
        { stat: '99.9%', label: 'Billing SLA Reliability' },
      ],
      takeaways: [
        'Prioritized core competitive IP while leveraging off-the-shelf primitives.',
        'Established unit economic margin guardrails before committing capital.',
      ],
    },
  ];

  // Section 08: 5 Questions and Answers (Expanded to 5 as requested)
  const faqs = [
    {
      question: 'Do we need polished reports or clean data beforehand?',
      answer:
        'No. We begin with what is happening in your daily operations across your active numbers, software tools, and team capacity.',
      badge: 'Preparation',
    },
    {
      question: 'Will we receive a generic strategic deck?',
      answer:
        'No. Every roadmap connects directly to realistic execution capacity, clear milestone ownership, and practical metrics so your team can run with it right away.',
      badge: 'Deliverable Quality',
    },
    {
      question: 'What happens after the audit or roadmap is complete?',
      answer:
        'You can execute the action plan internally with our recurring advisory check-ins, or seamlessly bring in our technical, growth, or automation teams for build execution.',
      badge: 'Next Steps',
    },
    {
      question: 'How much bandwidth is required from our internal leadership team?',
      answer:
        'Typically just 3 to 4 focused hours per week during the initial 14-day diagnostic. We conduct lightweight stakeholder interviews and async telemetry reviews so your team stays focused on daily business operations.',
      badge: 'Team Bandwidth',
    },
    {
      question: 'How are consulting fees and project milestones structured?',
      answer:
        'We believe in transparent, predictable commercial agreements. Diagnostics and scoping roadmaps are structured as fixed-price milestone deliverables with clear SLA guarantees—no open-ended billing or surprise hourly overages.',
      badge: 'Commercial Terms',
    },
  ];

  return (
    <div className="bg-ivory text-ink">
      {/* =========================================================
          01. SERVICE HERO
         ========================================================= */}
      <section className="relative isolate overflow-hidden border-b border-[#d6c6aa] bg-[linear-gradient(115deg,#fffaf0_5%,#f4e1c1_100%)] py-18 lg:py-26">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-60 -top-60 -z-10 h-[850px] w-[850px] rounded-full border border-[#cfb990]/40 before:absolute before:inset-14 before:rounded-full before:border before:border-[#cfb990]/40 after:absolute after:inset-28 after:rounded-full after:border after:border-[#cfb990]/40"
        />

        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="max-w-2xl">
              {/* Eyebrow */}
              <p className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-accent">
                <span className="h-1.5 w-5 rounded-full bg-accent" />
                STRATEGY & EXECUTION
              </p>

              {/* Headline */}
              <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-ink md:text-5xl lg:text-[54px] lg:leading-[1.12]">
                Business & Growth Consulting to Turn Strategy Into Execution
              </h1>

              {/* Subheadline */}
              <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
                Get clarity on growth priorities, offer packaging, and build-vs-buy trade-offs
                before committing time and budget.
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  onClick={onBookCall}
                  className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#006969] hover:shadow-[0_6px_16px_#173b3815] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Start a Conversation
                  <Icon name="arrow" className="h-4 w-4 -rotate-45" />
                </button>

                <button
                  onClick={() => scrollToSection('friction-section')}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#bfcbbd] bg-ivory/80 px-6 py-3.5 text-sm font-semibold text-ink backdrop-blur-sm transition-all duration-200 hover:border-accent hover:bg-sage focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  See Where Friction Starts
                  <Icon name="chevron-down" className="h-4 w-4 text-accent" />
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[#d8c7ad] pt-6 text-xs text-muted">
                <span className="flex items-center gap-2">
                  <Icon name="check" className="h-4 w-4 text-accent" />
                  14-Day Rapid Audit Scoping
                </span>
                <span className="flex items-center gap-2">
                  <Icon name="check" className="h-4 w-4 text-accent" />
                  Unit Economics & Margin Rigor
                </span>
                <span className="flex items-center gap-2">
                  <Icon name="check" className="h-4 w-4 text-accent" />
                  Direct Advisory From Practitioners
                </span>
              </div>
            </div>

            {/* Interactive Hero Visual Card: The Strategy-to-Execution Compass */}
            <div className="relative min-w-0">
              <div className="overflow-hidden rounded-3xl border border-[#3e6659] bg-ink p-7 text-ivory shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-sand">
                      NEXORA ADVISORY BLUEPRINT
                    </span>
                    <h3 className="mt-1 font-heading text-lg font-semibold text-white">
                      From Ambiguity to Execution
                    </h3>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-sand">
                    <Icon name="compass" className="h-5 w-5" />
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-all hover:bg-white/10">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-sand">Phase 01 · Diagnostic</span>
                      <span className="font-mono text-[11px] text-[#bad0c4]">Day 01–14</span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#c0d4c8] leading-relaxed">
                      Forensic check of pipeline leaks, margin compression, and tool redundancy.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-all hover:bg-white/10">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-sand">Phase 02 · GTM & Scope</span>
                      <span className="font-mono text-[11px] text-[#bad0c4]">Quarterly Lock</span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#c0d4c8] leading-relaxed">
                      Offer packaging, pricing tier model, and build-vs-buy capital guardrails.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-all hover:bg-white/10">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-sand">Phase 03 · Execution Cadence</span>
                      <span className="font-mono text-[11px] text-[#bad0c4]">Bi-Weekly</span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#c0d4c8] leading-relaxed">
                      Structured advisory check-ins tracking KPIs and unlocking engineering squads.
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4 flex items-center justify-between text-xs">
                  <span className="text-[#a4baa9]">Actionable playbooks. Zero generic theory.</span>
                  <button
                    onClick={onBookCall}
                    className="font-semibold text-sand hover:underline flex items-center gap-1"
                  >
                    Start your roadmap <Icon name="arrow" className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          02. WHERE THE FRICTION STARTS
         ========================================================= */}
      <section
        id="friction-section"
        className="scroll-mt-20 border-b border-line bg-canvas/40 py-20 lg:py-25"
      >
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          {/* Header */}
          <div className="max-w-3xl">
            <p className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-accent">
              <span className="h-1.5 w-5 rounded-full bg-accent" />
              WHERE THE FRICTION STARTS
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-[42px]">
              Where Execution Lags Behind Strategy
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Early traction slows down, teams pull in different directions, and key decisions end up
              relying on guesswork instead of clear numbers.
            </p>
          </div>

          {/* Interactive Diagnostic Console */}
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            {/* Left Column: Interactive Friction Triggers */}
            <div className="space-y-4">
              {frictionPoints.map((item, idx) => {
                const isActive = activeFrictionIndex === idx;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveFrictionIndex(idx)}
                    className={`w-full rounded-2xl border p-6 text-left transition-all duration-200 ${
                      isActive
                        ? 'border-accent bg-ivory shadow-lg ring-1 ring-accent'
                        : 'border-line bg-white/70 hover:border-accent/50 hover:bg-white'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-accent">
                        FRICTION 0{idx + 1}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                          isActive
                            ? 'bg-accent text-white'
                            : 'bg-canvas text-muted border border-line'
                        }`}
                      >
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="mt-3 font-heading text-lg font-bold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      {item.summary}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-line/60 pt-3 text-[11px]">
                      <span className={isActive ? 'font-semibold text-accent' : 'text-muted'}>
                        {isActive ? '● Inspecting Diagnostic Analysis' : 'Click to inspect diagnostic analysis'}
                      </span>
                      <Icon
                        name="chevron-right"
                        className={`h-4 w-4 transition-transform ${
                          isActive ? 'translate-x-1 text-accent' : 'text-muted'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Dynamic Forensic Analysis Panel */}
            <div className="sticky top-28 self-start rounded-3xl border border-[#3e6659] bg-ink p-8 text-ivory shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-sand">
                  DIAGNOSTIC FORENSIC // 0{activeFrictionIndex + 1}
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-sand">
                  {frictionPoints[activeFrictionIndex].badge}
                </span>
              </div>

              <h3 className="mt-5 font-heading text-2xl font-bold text-white">
                {frictionPoints[activeFrictionIndex].title}
              </h3>

              <div className="mt-6 space-y-4">
                {/* Symptom */}
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-sand">
                    Observable Symptom:
                  </p>
                  <p className="mt-1 text-xs text-[#c0d4c8] leading-relaxed">
                    {frictionPoints[activeFrictionIndex].symptom}
                  </p>
                </div>

                {/* Root Cause */}
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-sand">
                    Underlying Root Cause:
                  </p>
                  <p className="mt-1 text-xs text-[#c0d4c8] leading-relaxed">
                    {frictionPoints[activeFrictionIndex].rootCause}
                  </p>
                </div>

                {/* Nexora Advisory Prescription */}
                <div className="rounded-2xl border border-accent/40 bg-accent/20 p-4">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-white flex items-center gap-1.5">
                    <Icon name="check" className="h-3.5 w-3.5 text-sand" />
                    Nexora Prescription:
                  </p>
                  <p className="mt-1 text-xs font-medium text-white leading-relaxed">
                    {frictionPoints[activeFrictionIndex].solution}
                  </p>
                </div>
              </div>

              <div className="mt-8 border-t border-white/10 pt-5">
                <button
                  onClick={onBookCall}
                  className="w-full rounded-xl bg-accent py-3 text-center text-xs font-semibold text-white shadow-md transition hover:bg-[#006969]"
                >
                  Schedule Bottleneck Audit for This Friction Point
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          03. CORE SERVICES (Removed 'Business & Operational Bottleneck Audits')
         ========================================================= */}
      <section className="mx-auto max-w-[1320px] px-6 py-20 lg:py-25 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-line pb-8">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-accent">
              <span className="h-1.5 w-5 rounded-full bg-accent" />
              CORE SERVICES
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-[42px]">
              Focused Consulting Across Strategy, Operations, and GTM
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Practical advisory tailored to your current stage, numbers, and execution capacity.
            </p>
          </div>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setServiceFilter('all')}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                serviceFilter === 'all'
                  ? 'bg-accent text-white shadow-sm'
                  : 'border border-line bg-canvas/40 text-muted hover:border-accent hover:text-ink'
              }`}
            >
              All Services ({coreServices.length})
            </button>
            <button
              onClick={() => setServiceFilter('core')}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                serviceFilter === 'core'
                  ? 'bg-accent text-white shadow-sm'
                  : 'border border-line bg-canvas/40 text-muted hover:border-accent hover:text-ink'
              }`}
            >
              Core Advisory (3)
            </button>
            <button
              onClick={() => setServiceFilter('addons')}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                serviceFilter === 'addons'
                  ? 'bg-accent text-white shadow-sm'
                  : 'border border-line bg-canvas/40 text-muted hover:border-accent hover:text-ink'
              }`}
            >
              High-Impact Add-Ons (3)
            </button>
          </div>
        </div>

        {/* Services Interactive Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service, idx) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-2xl border border-line bg-canvas/40 p-7 transition-all duration-200 hover:-translate-y-1 hover:border-accent hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-[10px] font-semibold text-accent">
                    {service.badge}
                  </span>
                  <span className="font-mono text-xs text-muted">0{idx + 1}</span>
                </div>

                <h3 className="mt-4 font-heading text-xl font-bold text-ink group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-muted">
                  {service.description}
                </p>

                <div className="mt-5 rounded-xl border border-line/70 bg-ivory p-3 text-xs">
                  <p className="font-mono text-[10px] uppercase text-accent font-semibold">
                    MEASURABLE ADVANTAGE
                  </p>
                  <p className="mt-1 font-medium text-ink">{service.keyBenefit}</p>
                </div>
              </div>

              <div className="mt-6 border-t border-line pt-4 flex items-center justify-between text-xs text-muted">
                <span>{service.timeframe}</span>
                <button
                  onClick={onBookCall}
                  className="font-semibold text-accent hover:underline flex items-center gap-1"
                >
                  Scope this <Icon name="arrow" className="h-3 w-3" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =========================================================
          04. WHAT YOU GET / WHAT YOU WALK AWAY WITH (Removed 'Business & Operational Bottleneck Audits')
         ========================================================= */}
      <section className="border-y border-line bg-[#f8f5ed] py-20 lg:py-25">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          {/* Header */}
          <div className="max-w-3xl">
            <p className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-accent">
              <span className="h-1.5 w-5 rounded-full bg-accent" />
              WHAT CHANGES INSIDE YOUR BUSINESS
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-[42px]">
              Concrete Plans, Clear Numbers, and Practical Next Steps
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Every engagement focuses on tangible outputs you can use right away and real shifts in
              how your team operates.
            </p>
          </div>

          {/* Interactive Deliverable Docket Selector */}
          <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
            {/* Left Nav: Select Deliverable */}
            <div className="space-y-2 max-h-[580px] overflow-y-auto pr-2">
              {deliverables.map((item, idx) => {
                const isSelected = activeDeliverableIndex === idx;
                return (
                  <button
                    key={item.title}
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
                        {item.title}
                      </span>
                      <Icon
                        name={item.icon}
                        className={`h-4 w-4 ${
                          isSelected ? 'text-accent' : 'text-muted'
                        }`}
                      />
                    </div>
                    <span className="mt-1 block text-[11px] text-muted">
                      {item.tag}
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
                    DELIVERABLE & OUTCOME BREAKDOWN
                  </span>
                  <span className="font-mono text-xs text-muted">
                    0{activeDeliverableIndex + 1} / 06
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-2xl font-bold text-ink">
                  {deliverables[activeDeliverableIndex].title}
                </h3>

                <div className="mt-6 space-y-6">
                  {/* What you get */}
                  <div className="rounded-2xl border border-accent/20 bg-sage/50 p-5">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-accent text-white">
                        <Icon name="check" className="h-3.5 w-3.5" />
                      </span>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-accent font-mono">
                        WHAT YOU GET (TANGIBLE DELIVERABLE):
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
                        THE BUSINESS OUTCOME (OPERATIONAL SHIFT):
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
                  Full IP transfer & board-ready executive documentation.
                </span>
                <button
                  onClick={onBookCall}
                  className="rounded-xl bg-accent px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#006969]"
                >
                  Request This Deliverable
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          05. HOW WE WORK
         ========================================================= */}
      <section className="scroll-mt-20 bg-ink py-20 text-ivory lg:py-25">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          {/* Header */}
          <div className="max-w-3xl">
            <p className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-sand">
              <span className="h-1.5 w-5 rounded-full bg-sand" />
              HOW WE WORK
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-[42px]">
              A Clear Path From Audit to Steady Execution
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#c0d4c8]">
              Built to move from real ground-level numbers to an actionable plan without heavy
              upfront overhead.
            </p>
          </div>

          {/* Stepper Tabs */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3">
            {workSteps.map((s, idx) => {
              const isActive = activeWorkStep === idx;
              return (
                <button
                  key={s.number}
                  onClick={() => setActiveWorkStep(idx)}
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
                    STEP {s.number}
                  </span>
                  <h4 className="mt-2 font-heading text-sm font-semibold line-clamp-1">
                    {s.title}
                  </h4>
                  <p
                    className={`mt-1 text-[11px] line-clamp-1 ${
                      isActive ? 'text-ink/80 font-medium' : 'text-[#bad0c4]'
                    }`}
                  >
                    {s.phase}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Step Detailed Card */}
          <div className="mt-6 rounded-3xl border border-[#3e6659] bg-[#122e2a] p-8 lg:p-10 shadow-2xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-sand">
                  PHASE {workSteps[activeWorkStep].number} // {workSteps[activeWorkStep].duration}
                </span>
                <h3 className="mt-1 font-heading text-2xl font-bold text-white md:text-3xl">
                  {workSteps[activeWorkStep].title}
                </h3>
                <p className="mt-1 text-xs text-sand font-medium">
                  {workSteps[activeWorkStep].phase}
                </p>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-sand">
                <Icon name="check" className="h-3.5 w-3.5 text-sand" />
                Active Workflow Step
              </span>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <h4 className="text-xs uppercase font-mono font-semibold text-sand tracking-wider">
                  Operational Execution:
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#c0d4c8]">
                  {workSteps[activeWorkStep].description}
                </p>
              </div>

              <div>
                <h4 className="text-xs uppercase font-mono font-semibold text-sand tracking-wider">
                  Target Tangible Milestone:
                </h4>
                <div className="mt-2 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-white">
                  <p className="leading-relaxed font-medium">
                    {workSteps[activeWorkStep].milestone}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-between items-center border-t border-white/10 pt-6 text-xs text-sand">
              <button
                onClick={() => setActiveWorkStep((prev) => (prev > 0 ? prev - 1 : 3))}
                className="hover:underline flex items-center gap-1"
              >
                ← Previous Step
              </button>
              <button
                onClick={() => setActiveWorkStep((prev) => (prev < 3 ? prev + 1 : 0))}
                className="hover:underline flex items-center gap-1"
              >
                Next Step →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          06. ENGAGEMENT MODELS
         ========================================================= */}
      <section className="mx-auto max-w-[1320px] px-6 py-20 lg:py-25 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="flex items-center justify-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-accent">
            <span className="h-1.5 w-5 rounded-full bg-accent" />
            ENGAGEMENT MODELS
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-[42px]">
            Flexible Ways to Partner Based on Your Stage
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Start with a focused diagnostic or roadmap, or bring ongoing advisory alongside your
            team.
          </p>
        </div>

        {/* 3 Model Cards */}
        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {engagementModels.map((model, idx) => {
            const isSelected = selectedEngagement === idx;
            return (
              <div
                key={model.id}
                className={`relative flex flex-col justify-between rounded-3xl border p-8 transition-all duration-300 ${
                  isSelected
                    ? 'border-accent bg-ivory shadow-xl ring-2 ring-accent'
                    : 'border-line bg-canvas/40 hover:border-accent hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">
                      {model.badge}
                    </span>
                    <span className="font-mono text-xs text-muted">{model.duration}</span>
                  </div>

                  <h3 className="mt-6 font-heading text-2xl font-bold text-ink">
                    {model.title}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-muted">
                    {model.description}
                  </p>

                  <div className="mt-6 border-t border-line/70 pt-5">
                    <p className="text-[11px] font-mono uppercase font-semibold text-ink mb-3">
                      Core Inclusions:
                    </p>
                    <ul className="space-y-2 text-xs text-ink/90">
                      {model.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <Icon name="check" className="mt-0.5 h-3.5 w-3.5 text-accent shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 rounded-xl border border-line bg-sage/40 p-3 text-xs text-muted">
                    <strong className="text-ink font-semibold">Best for: </strong>
                    {model.idealFor}
                  </div>
                </div>

                <div className="mt-8 border-t border-line pt-6">
                  <button
                    onClick={() => {
                      setSelectedEngagement(idx);
                      onBookCall();
                    }}
                    className={`w-full rounded-xl py-3 text-center text-xs font-semibold transition ${
                      isSelected
                        ? 'bg-accent text-white shadow-md hover:bg-[#006969]'
                        : 'border border-line bg-ivory text-ink hover:border-accent hover:bg-sage'
                    }`}
                  >
                    Select {model.title}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================
          07. PROVEN CASE STUDIES (3 Case Studies with Proper Images - NO TABS!)
         ========================================================= */}
      <section className="border-y border-line bg-[#f0f2e9] py-20 lg:py-25">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          {/* Header */}
          <div className="max-w-2xl mb-12">
            <p className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-accent">
              <span className="h-1.5 w-5 rounded-full bg-accent" />
              PROVEN OUTCOMES
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-[42px]">
              Measurable Shifts in Strategy and Execution
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Real outcomes from aligning growth priorities, tightening funnels, and clarifying tech scope.
            </p>
          </div>

          {/* 3 Case Studies Displayed Simultaneously in a 3-Column Visual Grid (NO TABS) */}
          <div className="grid gap-8 lg:grid-cols-3">
            {caseStudiesData.map((study, idx) => (
              <article
                key={study.id}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-line bg-ivory shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:border-accent hover:shadow-2xl"
              >
                <div>
                  {/* Case Study Image Header */}
                  <div className="relative h-56 w-full overflow-hidden bg-ink/10">
                    <img
                      src={study.image}
                      alt={study.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent" />
                    
                    {/* Floating Badges */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="rounded-full bg-accent/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-md backdrop-blur-md">
                        CASE 0{idx + 1}
                      </span>
                      <span className="rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-semibold text-sand backdrop-blur-md">
                        {study.client}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-sand">
                        {study.category}
                      </span>
                      <h3 className="mt-1 font-heading text-lg font-bold text-white leading-tight">
                        {study.title}
                      </h3>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    {/* Challenge */}
                    <div className="rounded-xl border border-line/70 bg-canvas/60 p-3.5 text-xs">
                      <p className="font-mono text-[10px] uppercase font-bold text-clay">
                        THE CHALLENGE:
                      </p>
                      <p className="mt-1 text-muted leading-relaxed">
                        {study.challenge}
                      </p>
                    </div>

                    {/* Outcome */}
                    <div className="mt-3.5 rounded-xl border border-accent/20 bg-sage/50 p-3.5 text-xs">
                      <p className="font-mono text-[10px] uppercase font-bold text-accent">
                        THE VERIFIED OUTCOME:
                      </p>
                      <p className="mt-1 font-medium text-ink leading-relaxed">
                        {study.outcome}
                      </p>
                    </div>

                    {/* Metrics Grid */}
                    <div className="mt-5 grid grid-cols-3 gap-2 border-y border-line py-4 text-center">
                      {study.metrics.map((m) => (
                        <div key={m.label} className="p-1">
                          <span className="font-heading text-lg font-bold text-accent block leading-none">
                            {m.stat}
                          </span>
                          <span className="mt-1 block text-[10px] text-muted leading-tight">
                            {m.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Execution Takeaways */}
                    <div className="mt-4 space-y-1.5">
                      {study.takeaways.map((t, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-ink/90">
                          <Icon name="check" className="mt-0.5 h-3.5 w-3.5 text-accent shrink-0" />
                          <span className="text-[11px]">{t}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-6 pt-0">
                  <button
                    onClick={onBookCall}
                    className="w-full rounded-xl bg-accent/10 py-2.5 text-center text-xs font-semibold text-accent transition hover:bg-accent hover:text-white"
                  >
                    Achieve Similar Results
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          08. COMMON QUESTIONS (FAQ - 5 Questions & Answers)
         ========================================================= */}
      <section className="mx-auto max-w-[1320px] px-6 py-20 lg:py-25 lg:px-12">
        <div className="text-center max-w-2xl mx-auto">
          <p className="flex items-center justify-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-accent">
            <span className="h-1.5 w-5 rounded-full bg-accent" />
            FAQ
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-[42px]">
            Practical Answers Before You Start
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Clear answers on preparation, deliverables, and how advisory moves into execution.
          </p>
        </div>

        {/* 5 Questions Accordion */}
        <div className="mt-12 max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq[idx] ?? false;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-line bg-canvas/40 transition-all hover:border-accent"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="flex min-h-16 w-full items-center justify-between gap-4 p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-[10px] font-semibold text-accent">
                      {faq.badge}
                    </span>
                    <span className="font-heading text-base md:text-lg font-semibold text-ink">
                      {faq.question}
                    </span>
                  </div>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-lg transition-transform ${
                      isOpen ? 'bg-accent text-white rotate-45' : 'bg-ivory text-muted border border-line'
                    }`}
                  >
                    +
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-line/60 bg-ivory px-6 pb-6 pt-4 text-sm leading-relaxed text-muted animate-[panel-in_200ms_ease-out]">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================
          09. FOOTER CTA (NO FORM)
         ========================================================= */}
      <section className="relative isolate overflow-hidden border-t border-[#dec6a1] bg-[#112c29] py-20 lg:py-26 text-ivory">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-72 -left-60 -z-10 h-[700px] w-[700px] rounded-full border-[70px] border-[#224d47]/50 before:absolute before:inset-10 before:rounded-full before:border before:border-[#224d47]/50"
        />

        <div className="mx-auto max-w-[1320px] px-6 lg:px-12 text-center">
          <div className="max-w-2xl mx-auto">
            {/* Eyebrow */}
            <p className="flex items-center justify-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-sand">
              <span className="h-1.5 w-5 rounded-full bg-sand" />
              BUILD YOUR ROADMAP
            </p>

            {/* Heading */}
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-[46px] lg:leading-[1.14]">
              Turn Your Tech and Growth Plans Into Live Systems
            </h2>

            {/* Subheadline */}
            <p className="mt-5 text-base leading-relaxed text-[#c0d4c8] md:text-lg">
              Connect directly with our engineers and growth specialists for clear guidance without pressure.
            </p>

            {/* Button (NO FORM) */}
            <div className="mt-9 flex justify-center">
              <button
                onClick={onBookCall}
                className="inline-flex min-h-13 items-center justify-center gap-3 rounded-xl bg-sand px-8 py-4 text-base font-semibold text-ink shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Start a Conversation
                <Icon name="arrow" className="h-4 w-4 -rotate-45" />
              </button>
            </div>

            <p className="mt-6 text-xs text-[#bad0c4]">
              No obligation · 30-minute discovery call with our managing partners.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
