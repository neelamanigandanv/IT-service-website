import { useState } from 'react';
import { Icon } from '../components/icons';
import { PageId } from '../types';

interface PageProps {
  onNavigate: (page: PageId) => void;
  onBookCall: () => void;
}

export function TechEngineeringPage({ onNavigate, onBookCall }: PageProps) {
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

  // Section 02: Where The Friction Starts Data
  const frictionPoints = [
    {
      id: '01',
      title: '01 — Your workflows have outgrown spreadsheets and manual work',
      description:
        'Critical workflows rely on fragile sheets and ad-hoc steps that break as the business grows.',
      tag: 'Spreadsheet Fragility',
      symptom: 'VLOOKUP errors, broken macros, duplicate entries, and version mismatch between team members.',
      fix: 'Custom web database and internal portal tailored to exact business workflows with role-based access.',
    },
    {
      id: '02',
      title: '02 — You are shipping a new product, MVP, portal, or commerce flow',
      description:
        'Early shortcuts, rushed builds, or shaky foundations create rework right when momentum matters most.',
      tag: 'MVP Rework & Debt',
      symptom: 'Haphazard freelance codebases or no-code limits preventing feature expansion and slowing user adoption.',
      fix: 'Production-grade software architecture engineered for velocity today and long-term modular scale.',
    },
    {
      id: '03',
      title: '03 — Your data is trapped in silos',
      description:
        'Information sits split across tools, manual updates cause mistakes, and older systems block newer workflows.',
      tag: 'Disconnected Systems',
      symptom: 'Manual copy-pasting between CRM, billing, ERP, and warehouse sheets leading to lost orders.',
      fix: 'Bi-directional webhooks, unified REST/GraphQL APIs, and automated event synchronization.',
    },
    {
      id: '04',
      title: '04 — Apps run slow and deployments feel risky',
      description:
        'Slow pages, unexpected downtime, unclear cloud spend, and brittle code turn routine changes into stress.',
      tag: 'Deployment Anxiety',
      symptom: 'Manual FTP/SSH uploads, fear of breaking production on Friday releases, and bloated cloud bills.',
      fix: 'Automated CI/CD canary releases, containerization, multi-region caching, and 99.99% availability SLAs.',
    },
  ];

  // Section 03: Core Engineering Services Data
  const coreEngineeringServices = [
    {
      id: 'web-apps',
      title: 'Web Applications & Custom Software Development',
      description:
        'Build scalable web applications, internal business portals, and tailored software systems engineered around your workflows and growth goals.',
      cta: 'Explore Web Applications',
      tag: 'Software Engineering',
      icon: 'code' as const,
    },
    {
      id: 'corporate-web',
      title: 'Corporate Websites & Digital Platforms',
      description:
        'Design and develop fast, responsive, SEO-ready corporate websites and digital hubs that establish credibility and support lead generation.',
      cta: 'Explore Digital Platforms',
      tag: 'Digital Platforms',
      icon: 'globe' as const,
    },
    {
      id: 'ecommerce',
      title: 'eCommerce & Marketplace Solutions',
      description:
        'Create end-to-end online stores and commerce platforms with smooth checkout flows, inventory/order synchronization, and payment/shipping integrations.',
      cta: 'Explore eCommerce',
      tag: 'Scalable Commerce',
      icon: 'chart' as const,
    },
    {
      id: 'crm-business-systems',
      title: 'CRM & Business System Engineering',
      description:
        'Develop or customize CRM platforms and operational business tools to centralize customer data, pipelines, and team workflows.',
      cta: 'Explore Business Systems',
      tag: 'Operational Tooling',
      icon: 'users' as const,
    },
    {
      id: 'ai-engineering',
      title: 'AI-Led Engineering Products',
      description:
        'Architect and build software products and applications with AI capabilities such as smart assistants, search/recommendation flows, and data-driven features.',
      cta: 'Explore AI Engineering',
      tag: 'Applied Intelligence',
      icon: 'spark' as const,
    },
    {
      id: 'api-modernization',
      title: 'API Integrations & System Modernization',
      description:
        'Connect third-party tools, payment gateways, ERP/CRM systems, and legacy applications while upgrading outdated architecture for speed and reliability.',
      cta: 'Explore System Modernization',
      tag: 'Integration & Modernization',
      icon: 'cpu' as const,
    },
    {
      id: 'cloud-devops',
      title: 'Cloud, DevOps & Ongoing Engineering Support',
      description:
        'Set up cloud infrastructure, CI/CD deployments, performance/security hardening, and post-launch maintenance or SLA support.',
      cta: 'Explore Cloud & DevOps',
      tag: 'Infrastructure & SLA',
      icon: 'shield' as const,
    },
  ];

  // Section 04: What You Get Deliverables & Outcomes Data
  const deliverables = [
    {
      title: 'Web Applications & Custom Software',
      whatYouGet:
        'A scalable web application or internal portal built around your workflows, complete with role-based access, source-code/repository access, and deployment/user handoff guides.',
      outcome:
        'Your team runs core operations in software tailored to how you actually work rather than forcing workflows into rigid off-the-shelf tools.',
      badge: 'CUSTOM APPLICATION',
      icon: 'code' as const,
    },
    {
      title: 'Corporate Websites & Digital Platforms',
      whatYouGet:
        'A fast, responsive, SEO-ready website or digital hub with a manageable CMS and integrated lead/inquiry capture.',
      outcome:
        'Buyers see a credible, modern brand presence that loads quickly across devices and turns visitors into inbound leads.',
      badge: 'BRAND HUB & CMS',
      icon: 'globe' as const,
    },
    {
      title: 'eCommerce & Marketplace Solutions',
      whatYouGet:
        'A launch-ready online store or marketplace with streamlined checkout, payment/shipping integrations, inventory and order sync, and an admin guide.',
      outcome:
        'Customers can browse and buy smoothly without friction while orders and stock stay synced behind the scenes.',
      badge: 'COMMERCE ENGINE',
      icon: 'chart' as const,
    },
    {
      title: 'CRM & Business System Engineering',
      whatYouGet:
        'A customized CRM or internal operational system with structured pipelines, data migration, team permissions, and staff training walkthroughs.',
      outcome:
        'Customer records, deals, and operational handoffs live in one place so nothing slips through the cracks as your team grows.',
      badge: 'UNIFIED CRM & OPS',
      icon: 'users' as const,
    },
    {
      title: 'AI-Led Engineering Products',
      whatYouGet:
        'Software features or products with AI capabilities—such as smart assistants, search/recommendation flows, or data-driven tools—plus evaluation checks and safe fallback handling.',
      outcome:
        'You ship differentiated AI-powered product experiences that stay reliable and useful in real-world user scenarios.',
      badge: 'AI PRODUCT SUITE',
      icon: 'spark' as const,
    },
    {
      title: 'API Integrations & System Modernization',
      whatYouGet:
        'Connected APIs/webhooks across your tools, payment gateways, or ERP/CRM systems, data sync error logs, refactored legacy modules, and technical documentation.',
      outcome:
        'Disconnected systems share data automatically and legacy bottlenecks are upgraded so performance doesn\'t hold back growth.',
      badge: 'CONNECTED ECOSYSTEM',
      icon: 'cpu' as const,
    },
    {
      title: 'Cloud, DevOps & Ongoing Engineering Support',
      whatYouGet:
        'Configured cloud infrastructure, CI/CD deployment pipelines, monitoring/alerts, security/backup hardening, and ongoing maintenance or SLA support.',
      outcome:
        'Releases go out safely and predictably while your systems stay fast, resilient, and supported as traffic and usage scale.',
      badge: 'RESILIENT CLOUD & SLA',
      icon: 'shield' as const,
    },
  ];

  // Section 05: How We Work 4 Stages Data
  const workStages = [
    {
      number: '01',
      title: 'Scope, Architecture & System Alignment',
      summary:
        'We start by reviewing your business goals, current workflows, existing tools or legacy code, and integration needs.',
      details:
        'Before writing code, we lock down technical scope, system architecture, and milestones so expectations stay aligned and surprises stay low.',
      milestone: 'Technical Scope Spec, Architecture Diagram & Locked Milestones',
    },
    {
      number: '02',
      title: 'Milestone-Driven Build & Integration',
      summary:
        'We build web apps, platforms, eCommerce flows, custom CRMs, AI product features, or API connections in structured stages rather than a black box.',
      details:
        'You get regular progress check-ins and working demos so your team can review and give feedback early.',
      milestone: 'Bi-Weekly Sprint Demos, Working Code Increments & CI/CD Staging',
    },
    {
      number: '03',
      title: 'Testing, Hardening & Launch Readiness',
      summary:
        'Before going live, we test core user journeys, data syncs, edge cases, performance, and access/security controls.',
      details:
        'That way launch day focuses on shipping smoothly rather than putting out preventable fires.',
      milestone: 'Security Audit, Load Testing & Pre-Launch Validation Checklist',
    },
    {
      number: '04',
      title: 'Deployment, Handoff & Ongoing Support',
      summary:
        'We handle clean production deployment, share repository/access credentials and practical documentation, and train your team where needed.',
      details:
        'For ongoing growth, we stay available with structured maintenance, monitoring, or SLA support as usage scales.',
      milestone: 'Production Release, Source Code Handoff & Active SLA Monitoring',
    },
  ];

  // Section 06: Featured Engineering Work Data (3 Case Studies, proper images, no tabs)
  const caseStudies = [
    {
      id: 'case-01',
      number: 'Case Study 01',
      title: 'Legacy Workflow Modernization',
      focus: 'Replacing spreadsheet-driven and manual workflows with a scalable software system.',
      whatSolved: 'Legacy processes, fragmented data, and manual operational steps.',
      whatChanged: 'A more structured and dependable workflow with software built around the team\'s actual operating model.',
      image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80',
      tag: 'INTERNAL BUSINESS PORTAL',
      metrics: [
        { stat: '85%', label: 'Manual Tasks Eliminated' },
        { stat: '0', label: 'Spreadsheet Errors' },
        { stat: '4x', label: 'Workflow Throughput' },
      ],
    },
    {
      id: 'case-02',
      number: 'Case Study 02',
      title: 'Commerce & System Integration',
      focus: 'Connecting commerce, payment, inventory, and operational systems.',
      whatSolved: 'Disconnected systems and manual synchronization between customer and internal workflows.',
      whatChanged: 'A smoother commerce experience with connected data flowing between systems.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
      tag: 'ECOMMERCE & API ECOSYSTEM',
      metrics: [
        { stat: '<1s', label: 'Inventory Sync Latency' },
        { stat: '99.99%', label: 'Checkout Availability' },
        { stat: '3.2x', label: 'Order Processing Speed' },
      ],
    },
    {
      id: 'case-03',
      number: 'Case Study 03',
      title: 'Business System Engineering',
      focus: 'Centralizing customer, operational, and team workflows into one connected platform.',
      whatSolved: 'Disconnected tools, scattered information, and inefficient handoffs.',
      whatChanged: 'Teams gained a centralized system for managing their day-to-day operations.',
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80',
      tag: 'CUSTOM CRM & DATA HUB',
      metrics: [
        { stat: '100%', label: 'Single Source of Truth' },
        { stat: '-40%', label: 'Onboarding Time' },
        { stat: '35%', label: 'Cross-Team Velocity Lift' },
      ],
    },
  ];

  // Section 07: Engagement Models Data
  const engagementModels = [
    {
      id: 'build-launch',
      title: 'BUILD & LAUNCH',
      badge: 'NEW PRODUCT / SYSTEM',
      bestFor: 'New products, web applications, portals, and commerce platforms.',
      typicalFlow: ['Scope', 'Architecture', 'Development', 'Testing', 'Launch'],
      cta: 'Build With Us',
      description:
        'End-to-end software delivery taking your brief from initial architectural blueprint to production deployment with full repository ownership.',
    },
    {
      id: 'modernize-integrate',
      title: 'MODERNIZE & INTEGRATE',
      badge: 'LEGACY & INTEGRATION',
      bestFor: 'Legacy applications, disconnected systems, API integrations, and technical debt.',
      typicalFlow: ['Assess', 'Architect', 'Integrate', 'Refactor', 'Test', 'Modernize'],
      cta: 'Modernize Your Stack',
      description:
        'Refactor brittle modules, connect third-party APIs, and migrate fragile spreadsheets into resilient, maintainable cloud applications without business disruption.',
    },
    {
      id: 'ongoing-support',
      title: 'ONGOING ENGINEERING SUPPORT',
      badge: 'RETAINER & SLA',
      bestFor: 'Teams that need maintenance, monitoring, improvements, or SLA support.',
      typicalFlow: ['Monitor', 'Maintain', 'Improve', 'Secure', 'Scale'],
      cta: 'Discuss Ongoing Support',
      description:
        'Continuous embedded engineering capacity providing SLA uptime coverage, security hardening, automated backups, and feature improvements as your user base scales.',
    },
  ];

  // Section 08: FAQ Data (All 8 Questions verbatim)
  const faqs = [
    {
      question: 'Can you work with our existing application or legacy code?',
      answer:
        'Yes. We can review existing applications, workflows, integrations, and legacy code and determine the right modernization approach.',
    },
    {
      question: 'Do you build new applications from scratch?',
      answer:
        'Yes. We can take a product or workflow from technical scope and architecture through development, testing, deployment, and handoff.',
    },
    {
      question: 'Can you integrate our existing CRM, ERP, or third-party tools?',
      answer:
        'Yes. We can connect third-party tools, payment gateways, ERP/CRM systems, and legacy applications through APIs and integrations.',
    },
    {
      question: 'Can you build eCommerce and marketplace platforms?',
      answer:
        'Yes. We can build commerce platforms with checkout, payment and shipping integrations, inventory synchronization, and order management.',
    },
    {
      question: 'Do we receive the source code?',
      answer:
        'Yes. Source-code/repository access and practical deployment or handoff documentation can be included in the delivery.',
    },
    {
      question: 'Do you provide support after launch?',
      answer:
        'Yes. Ongoing engineering support can include maintenance, monitoring, performance improvements, security hardening, and SLA support.',
    },
    {
      question: 'Do you handle testing before launch?',
      answer:
        'Yes. Testing can cover core user journeys, data synchronization, edge cases, performance, and access/security controls.',
    },
    {
      question: 'What if we don\'t know exactly what technology we need?',
      answer:
        'You don\'t need to arrive with the technical solution already decided. We can begin with your business goals, workflows, existing systems, and constraints and define the appropriate technical direction.',
    },
  ];

  return (
    <div className="bg-ivory text-ink">
      {/* =========================================================
          01. HERO
         ========================================================= */}
      <section className="relative isolate overflow-hidden border-b border-[#d6c6aa] bg-[linear-gradient(115deg,#fffaf0_5%,#f4e1c1_100%)] py-18 lg:py-26">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-60 -top-60 -z-10 h-[850px] w-[850px] rounded-full border border-[#cfb990]/40 before:absolute before:inset-14 before:rounded-full before:border before:border-[#cfb990]/40 after:absolute after:inset-28 after:rounded-full after:border after:border-[#cfb990]/40"
        />

        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="max-w-2xl">
              {/* Eyebrow */}
              <p className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-accent">
                <span className="h-1.5 w-5 rounded-full bg-accent" />
                TECH & SYSTEM MODERNIZATION
              </p>

              {/* Headline */}
              <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-ink md:text-5xl lg:text-[54px] lg:leading-[1.12]">
                Modernize Legacy Stacks Through Scalable Software Engineering
              </h1>

              {/* Subheadline */}
              <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
                Upgrade fragile spreadsheets and aging platforms into secure web apps, seamless API
                integrations, and scalable commerce flows.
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
                  See Where Legacy Code Slows Teams Down
                  <Icon name="chevron-down" className="h-4 w-4 text-accent" />
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[#d8c7ad] pt-6 text-xs text-muted">
                <span className="flex items-center gap-2">
                  <Icon name="check" className="h-4 w-4 text-accent" />
                  99.99% Production Uptime Target
                </span>
                <span className="flex items-center gap-2">
                  <Icon name="check" className="h-4 w-4 text-accent" />
                  100% Source Code & IP Handoff
                </span>
                <span className="flex items-center gap-2">
                  <Icon name="check" className="h-4 w-4 text-accent" />
                  Zero-Downtime Deployment
                </span>
              </div>
            </div>

            {/* Visual Direction: Dark technical system interface visual showing connected apps, APIs, data flows */}
            <div className="relative min-w-0">
              <div className="overflow-hidden rounded-3xl border border-[#3e6659] bg-ink p-7 text-ivory shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-3 w-3 rounded-full bg-[#34d399] animate-pulse" />
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#cadccf]">
                      LIVE SYSTEM TELEMETRY
                    </span>
                  </div>
                  <span className="font-mono text-xs text-sand">ACTIVE DEPLOYMENT</span>
                </div>

                {/* System Architecture Topology Node Flow */}
                <div className="mt-6 space-y-3 font-mono text-xs">
                  {/* Node 1: Ingestion / Modernized Web Apps */}
                  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3.5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/20 text-accent">
                        <Icon name="code" className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-sans font-semibold text-white">Custom Web Apps & Portals</p>
                        <p className="text-[10px] text-[#9ab5a7]">React 19 · Role-Based Auth · Next.js</p>
                      </div>
                    </div>
                    <span className="rounded bg-accent/30 px-2 py-0.5 text-[10px] text-sand">
                      LATENCY &lt;45ms
                    </span>
                  </div>

                  {/* Flow Arrow */}
                  <div className="flex justify-center text-sand/60">
                    <span className="h-4 w-px bg-sand/30" />
                  </div>

                  {/* Node 2: Connected APIs & Middleware */}
                  <div className="flex items-center justify-between rounded-xl border border-sand/30 bg-sand/10 p-3.5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sand/20 text-sand">
                        <Icon name="cpu" className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-sans font-semibold text-white">API Integrations & Event Bus</p>
                        <p className="text-[10px] text-sand">Kafka Streams · Bi-Directional Webhooks · ERP Sync</p>
                      </div>
                    </div>
                    <span className="rounded bg-sand/20 px-2 py-0.5 text-[10px] text-sand">
                      100% SYNCED
                    </span>
                  </div>

                  {/* Flow Arrow */}
                  <div className="flex justify-center text-sand/60">
                    <span className="h-4 w-px bg-sand/30" />
                  </div>

                  {/* Node 3: Cloud Infrastructure */}
                  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3.5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/20 text-accent">
                        <Icon name="shield" className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-sans font-semibold text-white">Resilient Cloud Infrastructure</p>
                        <p className="text-[10px] text-[#9ab5a7]">Terraform IaC · Docker/K8s · Multi-Region</p>
                      </div>
                    </div>
                    <span className="rounded bg-accent/30 px-2 py-0.5 text-[10px] text-sand">
                      99.99% UPTIME
                    </span>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4 flex items-center justify-between text-xs">
                  <span className="text-[#a4baa9]">From brittle spreadsheets to scalable software.</span>
                  <button
                    onClick={() => scrollToSection('core-services-section')}
                    className="font-semibold text-sand hover:underline flex items-center gap-1"
                  >
                    Explore what we build <Icon name="arrow" className="h-3 w-3" />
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
              Where Legacy Code Slows Teams Down
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Spreadsheets, workarounds, and aging software slow down daily work, make every release
              risky, and create constant friction for the team.
            </p>
          </div>

          {/* Interactive Friction Diagnostic Console */}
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
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="mt-3 font-heading text-lg font-bold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      {item.description}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-line/60 pt-3 text-[11px]">
                      <span className={isActive ? 'font-semibold text-accent' : 'text-muted'}>
                        {isActive ? '● Inspecting Technical Diagnostic' : 'Click to inspect diagnostic'}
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
                  TECHNICAL FRICTION FORENSIC // 0{activeFrictionIndex + 1}
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-sand">
                  {frictionPoints[activeFrictionIndex].tag}
                </span>
              </div>

              <h3 className="mt-5 font-heading text-2xl font-bold text-white">
                {frictionPoints[activeFrictionIndex].title}
              </h3>

              <div className="mt-6 space-y-4">
                {/* Observable Symptom */}
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-sand">
                    Symptom in Daily Work:
                  </p>
                  <p className="mt-1 text-xs text-[#c0d4c8] leading-relaxed">
                    {frictionPoints[activeFrictionIndex].symptom}
                  </p>
                </div>

                {/* Nexora Remediation Fix */}
                <div className="rounded-2xl border border-accent/40 bg-accent/20 p-4">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-white flex items-center gap-1.5">
                    <Icon name="check" className="h-3.5 w-3.5 text-sand" />
                    How Engineering Resolves This:
                  </p>
                  <p className="mt-1 text-xs font-medium text-white leading-relaxed">
                    {frictionPoints[activeFrictionIndex].fix}
                  </p>
                </div>
              </div>

              {/* Section 02 CTA: See How We Can Help */}
              <div className="mt-8 border-t border-white/10 pt-5 flex items-center justify-between gap-4">
                <button
                  onClick={() => scrollToSection('core-services-section')}
                  className="w-full rounded-xl bg-accent py-3 text-center text-xs font-semibold text-white shadow-md transition hover:bg-[#006969]"
                >
                  See How We Can Help
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          03. CORE ENGINEERING SERVICES
         ========================================================= */}
      <section
        id="core-services-section"
        className="scroll-mt-20 mx-auto max-w-[1320px] px-6 py-20 lg:py-25 lg:px-12"
      >
        <div className="max-w-2xl border-b border-line pb-8">
          {/* Eyebrow */}
          <p className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-accent">
            <span className="h-1.5 w-5 rounded-full bg-accent" />
            WHAT WE BUILD
          </p>

          {/* Heading */}
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-[42px]">
            Engineering Solutions Built Around Your Business
          </h2>

          {/* Description */}
          <p className="mt-4 text-base leading-relaxed text-muted">
            From new digital products to legacy modernization, we build software, integrations, and
            technical systems around how your business actually works.
          </p>
        </div>

        {/* 7 Services Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {coreEngineeringServices.map((service, idx) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-2xl border border-line bg-canvas/40 p-7 transition-all duration-200 hover:-translate-y-1 hover:border-accent hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-[10px] font-semibold text-accent">
                    {service.tag}
                  </span>
                  <span className="font-mono text-xs text-muted">0{idx + 1}</span>
                </div>

                <h3 className="mt-5 font-heading text-xl font-bold text-ink group-hover:text-accent transition-colors">
                  {service.title}
                </h3>

                <p className="mt-3 text-xs leading-relaxed text-muted">
                  {service.description}
                </p>
              </div>

              <div className="mt-8 border-t border-line pt-4">
                <button
                  onClick={onBookCall}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                >
                  {service.cta}
                  <Icon name="arrow" className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =========================================================
          04. WHAT YOU GET
         ========================================================= */}
      <section className="border-y border-line bg-[#f8f5ed] py-20 lg:py-25">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          {/* Header */}
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <p className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-accent">
              <span className="h-1.5 w-5 rounded-full bg-accent" />
              WHAT CHANGES WHEN YOU WORK WITH US
            </p>

            {/* Heading */}
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-[42px]">
              From Fragile Systems to Software Your Team Can Rely On
            </h2>

            {/* Description */}
            <p className="mt-4 text-base leading-relaxed text-muted">
              We don't just deliver code. You get a working system, clear ownership, and the
              technical foundation needed to keep improving it after launch.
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
                      {item.badge}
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
                  Full repository access, documentation and post-launch stability.
                </span>
                <button
                  onClick={onBookCall}
                  className="rounded-xl bg-accent px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#006969]"
                >
                  Scope This Solution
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
            {/* Eyebrow */}
            <p className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-sand">
              <span className="h-1.5 w-5 rounded-full bg-sand" />
              HOW WE WORK
            </p>

            {/* Heading */}
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-[42px]">
              From Technical Scope to Production-Ready Systems
            </h2>

            {/* Description */}
            <p className="mt-4 text-base leading-relaxed text-[#c0d4c8]">
              We work in clear stages so your team understands what is being built, why it is being
              built, and what happens next.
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
                    {stage.title}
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
                  STAGE {workStages[activeWorkStage].number} // STRUCTURED DELIVERY
                </span>
                <h3 className="mt-1 font-heading text-2xl font-bold text-white md:text-3xl">
                  {workStages[activeWorkStage].title}
                </h3>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-sand">
                <Icon name="check" className="h-3.5 w-3.5 text-sand" />
                Active Engineering Phase
              </span>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <h4 className="text-xs uppercase font-mono font-semibold text-sand tracking-wider">
                  Phase Objectives:
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#c0d4c8]">
                  {workStages[activeWorkStage].summary}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#c0d4c8]">
                  {workStages[activeWorkStage].details}
                </p>
              </div>

              <div>
                <h4 className="text-xs uppercase font-mono font-semibold text-sand tracking-wider">
                  Phase Milestone Output:
                </h4>
                <div className="mt-2 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-white">
                  <p className="leading-relaxed font-medium">
                    {workStages[activeWorkStage].milestone}
                  </p>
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

      {/* =========================================================
          06. FEATURED ENGINEERING WORK (3 Case Studies, proper images, NO TABS)
         ========================================================= */}
      <section className="border-y border-line bg-[#f0f2e9] py-20 lg:py-25">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          {/* Header */}
          <div className="max-w-2xl mb-12">
            {/* Eyebrow */}
            <p className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-accent">
              <span className="h-1.5 w-5 rounded-full bg-accent" />
              SELECTED ENGINEERING WORK
            </p>

            {/* Heading */}
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-[42px]">
              From Technical Friction to Working Systems
            </h2>

            {/* Description */}
            <p className="mt-4 text-base leading-relaxed text-muted">
              See how engineering can turn fragile workflows, disconnected systems, and outdated
              technology into dependable platforms built for growth.
            </p>
          </div>

          {/* 3 Case Studies Displayed Simultaneously in a 3-Column Visual Grid (NO TABS) */}
          <div className="grid gap-8 lg:grid-cols-3">
            {caseStudies.map((study) => (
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
                        {study.number}
                      </span>
                      <span className="rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-semibold text-sand backdrop-blur-md">
                        {study.tag}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="font-heading text-lg font-bold text-white leading-tight">
                        {study.title}
                      </h3>
                      <p className="text-[11px] text-[#bad0c4] mt-0.5 line-clamp-1">{study.focus}</p>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    {/* Focus */}
                    <div className="mb-3">
                      <p className="font-mono text-[10px] uppercase font-bold text-accent">
                        FOCUS:
                      </p>
                      <p className="mt-0.5 text-xs text-ink/80 leading-relaxed font-medium">
                        {study.focus}
                      </p>
                    </div>

                    {/* What we solved */}
                    <div className="rounded-xl border border-line/70 bg-canvas/60 p-3.5 text-xs">
                      <p className="font-mono text-[10px] uppercase font-bold text-clay">
                        WHAT WE SOLVED:
                      </p>
                      <p className="mt-1 text-muted leading-relaxed">
                        {study.whatSolved}
                      </p>
                    </div>

                    {/* What changed */}
                    <div className="mt-3 rounded-xl border border-accent/20 bg-sage/50 p-3.5 text-xs">
                      <p className="font-mono text-[10px] uppercase font-bold text-accent">
                        WHAT CHANGED:
                      </p>
                      <p className="mt-1 font-medium text-ink leading-relaxed">
                        {study.whatChanged}
                      </p>
                    </div>

                    {/* Metrics Grid */}
                    <div className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-3.5 text-center">
                      {study.metrics.map((m) => (
                        <div key={m.label} className="p-1">
                          <span className="font-heading text-base font-bold text-accent block leading-none">
                            {m.stat}
                          </span>
                          <span className="mt-1 block text-[9px] text-muted leading-tight">
                            {m.label}
                          </span>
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
                    View Case Study
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          07. ENGAGEMENT MODELS
         ========================================================= */}
      <section className="mx-auto max-w-[1320px] px-6 py-20 lg:py-25 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          {/* Eyebrow */}
          <p className="flex items-center justify-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-accent">
            <span className="h-1.5 w-5 rounded-full bg-accent" />
            FLEXIBLE WAYS TO WORK WITH US
          </p>

          {/* Heading */}
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-[42px]">
            Choose the Engineering Approach That Fits Your Stage
          </h2>

          {/* Description */}
          <p className="mt-4 text-base leading-relaxed text-muted">
            Whether you're launching something new, modernizing an existing system, or need
            continuous engineering support, choose the model that fits the work ahead.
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
                    <span className="font-mono text-xs text-muted">MODEL 0{idx + 1}</span>
                  </div>

                  <h3 className="mt-6 font-heading text-2xl font-bold text-ink">
                    {model.title}
                  </h3>

                  <p className="mt-3 text-xs leading-relaxed text-muted">
                    {model.description}
                  </p>

                  {/* Best For */}
                  <div className="mt-5 rounded-xl border border-line bg-sage/40 p-3.5 text-xs text-muted">
                    <strong className="text-ink font-semibold">Best for: </strong>
                    {model.bestFor}
                  </div>

                  {/* Typical Flow */}
                  <div className="mt-5">
                    <p className="text-[11px] font-mono uppercase font-semibold text-ink mb-2">
                      Typical Flow:
                    </p>
                    <div className="flex flex-wrap items-center gap-1 text-xs font-medium text-ink">
                      {model.typicalFlow.map((step, sIdx) => (
                        <span key={step} className="flex items-center gap-1">
                          <span className="rounded bg-ivory border border-line px-2 py-0.5 text-[11px]">
                            {step}
                          </span>
                          {sIdx < model.typicalFlow.length - 1 && (
                            <span className="text-muted font-bold text-[10px]">→</span>
                          )}
                        </span>
                      ))}
                    </div>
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
                    {model.cta}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================
          08. PRACTICAL ANSWERS BEFORE YOU START (FAQ - 8 Questions)
         ========================================================= */}
      <section className="mx-auto max-w-[1320px] px-6 py-20 lg:py-25 lg:px-12">
        <div className="text-center max-w-2xl mx-auto">
          {/* Eyebrow */}
          <p className="flex items-center justify-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-accent">
            <span className="h-1.5 w-5 rounded-full bg-accent" />
            FAQ
          </p>

          {/* Heading */}
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-[42px]">
            Practical Answers Before You Start
          </h2>
        </div>

        {/* 8 Questions Accordion */}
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
                  <span className="font-heading text-base md:text-lg font-semibold text-ink">
                    {faq.question}
                  </span>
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
          09. FINAL CTA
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
              READY TO MODERNIZE?
            </p>

            {/* Heading */}
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-[46px] lg:leading-[1.14]">
              Turn Technical Roadblocks Into Systems That Scale
            </h2>

            {/* Description */}
            <p className="mt-5 text-base leading-relaxed text-[#c0d4c8] md:text-lg">
              Whether you're replacing spreadsheets, modernizing legacy software, connecting
              disconnected systems, or building something new, let's define the right technical
              path and move it forward.
            </p>

            {/* Actions */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={onBookCall}
                className="inline-flex min-h-13 items-center justify-center gap-3 rounded-xl bg-sand px-8 py-4 text-base font-semibold text-ink shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Start a Conversation
                <Icon name="arrow" className="h-4 w-4 -rotate-45" />
              </button>

              <button
                onClick={() => scrollToSection('core-services-section')}
                className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore Our Engineering Services
                <Icon name="arrow" className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-6 text-xs text-[#bad0c4]">
              No obligation · 30-minute discovery call with our principal engineers.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
