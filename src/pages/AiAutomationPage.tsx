import { useState } from 'react';
import { Icon } from '../components/icons';
import { PageId } from '../types';

interface PageProps {
  onNavigate: (page: PageId) => void;
  onBookCall: () => void;
}

export function AiAutomationPage({ onNavigate, onBookCall }: PageProps) {
  // Section 01 Hero Simulation Stage
  const [activeHeroNode, setActiveHeroNode] = useState<number>(1);

  // Section 02 Friction Selection State
  const [activeFrictionIndex, setActiveFrictionIndex] = useState(0);

  // Section 04 What You Get Active Deliverable State
  const [activeDeliverableIndex, setActiveDeliverableIndex] = useState(0);

  // Section 05 How We Work Stepper State
  const [activeWorkStage, setActiveWorkStage] = useState(0);

  // Section 07 Selected Engagement Model State
  const [selectedEngagement, setSelectedEngagement] = useState<number>(1);

  // Section 08 FAQ Accordion State (all 9 questions toggleable)
  const [openFaq, setOpenFaq] = useState<Record<number, boolean>>({
    0: true,
    1: false,
    2: false,
    3: false,
    4: false,
    5: false,
    6: false,
    7: false,
    8: false,
  });

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  // Section 01: Hero Interactive Pipeline Nodes (Trigger → AI / Automation → Decision → Action → Completed)
  const heroWorkflowNodes = [
    {
      id: 0,
      phase: 'Trigger',
      title: '01 · Event Trigger',
      desc: 'Inbound lead, incoming invoice PDF, webhook alert, or WhatsApp query detected.',
      tools: 'Gmail / HubSpot / Stripe / WhatsApp API',
      latency: 'Captured in 38ms',
      badge: 'Real-Time Ingestion',
    },
    {
      id: 1,
      phase: 'AI / Automation',
      title: '02 · AI Extraction & Parse',
      desc: 'Multimodal document parser extracts line items, tax IDs, entities, and customer intent.',
      tools: 'Private Vision LLM + OCR + Schema Guard',
      latency: '99.4% Confidence Score',
      badge: 'Zero Data Leakage',
    },
    {
      id: 2,
      phase: 'Decision',
      title: '03 · Decision & HITL Guard',
      desc: 'Automated policy rule check. Exception routed to 1-click human review only if confidence <98%.',
      tools: 'Deterministic Rules + Review Queue',
      latency: 'Automated Pass (Audit Logged)',
      badge: 'Safe Guardrails',
    },
    {
      id: 3,
      phase: 'Action',
      title: '04 · Multi-System Action',
      desc: 'Synchronous API write to ERP/CRM, calendar booking confirmation, and team alert dispatch.',
      tools: 'SAP ERP + Salesforce + Slack Bot',
      latency: 'Dispatched to 3 Platforms',
      badge: 'Idempotent Sync',
    },
    {
      id: 4,
      phase: 'Completed',
      title: '05 · Workflow Completed',
      desc: 'End-to-end task finished without manual transcription or staff follow-up delays.',
      tools: 'Immutable Audit Log & BI Telemetry',
      latency: 'Total Duration: 1.2s',
      badge: '100% Verified',
    },
  ];

  // Section 02: Where Manual Work Slows Teams Down Data (4 items verbatim)
  const frictionPoints = [
    {
      id: '01',
      title: '01 — Your team spends hours copying data and chasing updates',
      description:
        'People lose time moving information across spreadsheets, CRMs, email, and chat—or repeatedly nudging others for routine approvals and status updates.',
      tag: 'Data Silos & Chasing',
      symptom:
        'Manual copy-pasting between ERP, spreadsheets, and CRM; approval requests lost in email threads; and constant status pings.',
      fix:
        'Event-driven bi-directional sync pipelines, automated approval routing bots, and single-click decision flows across Slack and Teams.',
    },
    {
      id: '02',
      title: '02 — Leads and support requests pile up while customers wait',
      description:
        'Incoming questions and requests sit unanswered or get misrouted, slowing response times and hurting lead follow-up.',
      tag: 'Response Lag & Lost Leads',
      symptom:
        'Average first response time exceeds 6 hours; weekend leads go cold; tickets bounce between departments without clear ownership.',
      fix:
        '24/7 AI-powered conversational assistants, instant lead scoring, automated calendar booking, and intelligent ticket classification.',
    },
    {
      id: '03',
      title: '03 — Your team spends too much time searching through documents',
      description:
        'Staff waste time digging through PDFs, invoices, forms, SOPs, and folders just to find information they need to complete routine work.',
      tag: 'Document Chaos',
      symptom:
        'Staff spend 30+ minutes per day searching shared drives, reading 60-page PDF policy documents, or interrupting seniors for answers.',
      fix:
        'Indexed internal AI knowledge search (RAG) that answers questions in seconds with direct citations to original SOPs and policy pages.',
    },
    {
      id: '04',
      title: '04 — You want AI time savings without turning live operations into a testbed',
      description:
        'Unchecked experiments, unreliable outputs, or risky AI setups can create more headaches than they solve when introduced directly into live operations.',
      tag: 'Unreliable AI Risk',
      symptom:
        'Fear of hallucinations, customer-facing blunders, data leakage into public models, and fragile no-code scripts that break unexpectedly.',
      fix:
        'Private tenant architecture, deterministic confidence thresholds, human-in-the-loop exception queues, and strict data privacy fences.',
    },
  ];

  // Section 03: AI Automation & Intelligent Solutions Services (7 items verbatim)
  const automationServices = [
    {
      id: 'workflow-automation',
      number: '01',
      title: 'End-to-End Workflow & Process Automation',
      description:
        'Automate repetitive, multi-step processes such as approvals, alerts, handoffs, and status updates across your existing tools.',
      cta: 'Explore Workflow Automation',
      tag: 'Orchestration',
      icon: 'cpu' as const,
    },
    {
      id: 'ai-agents',
      number: '02',
      title: 'AI Agents, Chatbots & Support Assistants',
      description:
        'Deploy smart assistants across websites, WhatsApp, or internal channels to answer common questions, qualify leads, book calls, or route support tickets.',
      cta: 'Explore AI Assistants',
      tag: 'Conversational AI',
      icon: 'bot' as const,
    },
    {
      id: 'crm-automation',
      number: '03',
      title: 'CRM, Sales & Operations Automation',
      description:
        'Connect lead capture, CRM stages, follow-ups, invoicing, and fulfillment workflows so data moves automatically without manual copy-pasting or dropped leads.',
      cta: 'Explore CRM Automation',
      tag: 'RevOps Pipelines',
      icon: 'chart' as const,
    },
    {
      id: 'document-processing',
      number: '04',
      title: 'Intelligent Document & Data Processing',
      description:
        'Extract structured data from invoices, PDFs, forms, emails, or spreadsheets and push clean updates directly into business systems or databases.',
      cta: 'Explore Intelligent Processing',
      tag: 'Document AI',
      icon: 'file-text' as const,
    },
    {
      id: 'knowledge-search',
      number: '05',
      title: 'AI Knowledge Search & Internal Copilots',
      description:
        'Build internal search and assistant workflows over SOPs, manuals, product documents, and team knowledge bases so staff can get fast answers without hunting through folders.',
      cta: 'Explore AI Knowledge Systems',
      tag: 'Internal Copilots',
      icon: 'spark' as const,
    },
    {
      id: 'smart-reporting',
      number: '06',
      title: 'Automated Reporting & Smart Decision Alerts',
      description:
        'Generate scheduled performance summaries, anomaly alerts, and action prompts from operational and business data so leaders can catch issues early.',
      cta: 'Explore Smart Reporting',
      tag: 'Decision Intelligence',
      icon: 'zap' as const,
    },
    {
      id: 'readiness-rollout',
      number: '07',
      title: 'AI Readiness, Workflow Audit & Safe Rollout',
      description:
        'Evaluate which processes are genuinely ready for AI and automation, establish data privacy and human-in-the-loop guardrails, and roll out solutions step by step with measurable ROI.',
      cta: 'Assess Your AI Readiness',
      tag: 'Governance & ROI',
      icon: 'shield' as const,
    },
  ];

  // Section 04: What Changes When You Work With Us Deliverables & Outcomes Data (7 items verbatim)
  const deliverables = [
    {
      id: 'deliv-workflow',
      number: '01',
      serviceName: 'END-TO-END WORKFLOW & PROCESS AUTOMATION',
      whatYouGet:
        'Live automated workflows handling multi-step approvals, alerts, handoffs, and status updates across your existing apps, complete with error/retry handling and runbooks.',
      outcome:
        'Your team spends far less time chasing updates or coordinating routine steps manually, and processes run consistently every time.',
      badge: 'Zero Dropped Steps',
    },
    {
      id: 'deliv-agents',
      number: '02',
      serviceName: 'AI AGENTS, CHATBOTS & SUPPORT ASSISTANTS',
      whatYouGet:
        'A deployed assistant across your website, WhatsApp, or internal channels configured with your knowledge/prompts, lead-booking or ticket-routing actions, and human handoff rules.',
      outcome:
        'Common questions get instant answers, leads get qualified or booked smoothly, and complex issues reach the right person without friction.',
      badge: '<15s Lead Response',
    },
    {
      id: 'deliv-crm',
      number: '03',
      serviceName: 'CRM, SALES & OPERATIONS AUTOMATION',
      whatYouGet:
        'Automated lead capture-to-CRM stage updates, follow-up triggers, and quote, invoice, or fulfillment syncs backed by sync logs and exception alerts.',
      outcome:
        'New leads get followed up promptly instead of going cold, and sales and ops data stays accurate without manual copy-pasting.',
      badge: '100% CRM Data Accuracy',
    },
    {
      id: 'deliv-docs',
      number: '04',
      serviceName: 'INTELLIGENT DOCUMENT & DATA PROCESSING',
      whatYouGet:
        'An automated extraction pipeline for invoices, PDFs, forms, emails, or spreadsheets with field validation, confidence checks, structured writes to your systems, and an exception review queue.',
      outcome:
        'Teams process high-volume paperwork and data entries much faster with fewer manual transcription errors.',
      badge: '99.2% Extraction Accuracy',
    },
    {
      id: 'deliv-knowledge',
      number: '05',
      serviceName: 'AI KNOWLEDGE SEARCH & INTERNAL COPILOTS',
      whatYouGet:
        'An indexed internal knowledge base over your SOPs, manuals, product docs, and team files with source-cited answers, access permissions, and accuracy tuning.',
      outcome:
        'Staff find accurate answers in seconds instead of digging through folders or interrupting teammates for routine questions.',
      badge: 'Instant Source-Cited Answers',
    },
    {
      id: 'deliv-reporting',
      number: '06',
      serviceName: 'AUTOMATED REPORTING & SMART DECISION ALERTS',
      whatYouGet:
        'Scheduled performance digests, threshold/anomaly alert rules delivered to Slack, email, or dashboards, and clear metric definitions.',
      outcome:
        'Leaders spot dips, anomalies, or key shifts early and act on timely signals instead of waiting for end-of-week manual reports.',
      badge: 'Early Warning Anomaly Detection',
    },
    {
      id: 'deliv-readiness',
      number: '07',
      serviceName: 'AI READINESS, WORKFLOW AUDIT & SAFE ROLLOUT',
      whatYouGet:
        'A process automation readiness assessment, data privacy and human-in-the-loop guardrail specifications, a phased rollout plan, and ROI/time-saved tracking.',
      outcome:
        'You invest in high-fit automation first, keep sensitive data and high-stakes decisions protected, and scale adoption with measurable return.',
      badge: 'Protected & Compliant',
    },
  ];

  // Section 05: How We Work Stages Data (4 stages verbatim)
  const workStages = [
    {
      number: '01',
      title: '01 — MAP WORKFLOWS, SYSTEMS & AUTOMATION FIT',
      subtitle: 'Identify High-Fit Automation & Remove Immediate Bottlenecks',
      description:
        'We walk through your actual day-to-day workflows, tools, data sources, and manual handoffs. This can include approvals, lead routing, document processing, internal SOP search, or reporting. Instead of forcing AI everywhere, we identify which steps are genuinely ready for automation, where clean data or human approval is needed, and which changes can remove friction fastest.',
      deliverables: [
        'End-to-end operational workflow & handoff mapping',
        'Data source integrity & API connection audit',
        'Automation readiness scorecard & prioritization matrix',
        'High-impact quick-win pilot definition',
      ],
      timeframe: 'Weeks 1–2',
    },
    {
      number: '02',
      title: '02 — ARCHITECT AUTOMATIONS, AGENTS & GUARDRAILS',
      subtitle: 'Design Exact System Logic, Fallbacks & Data Privacy',
      description:
        'We design the exact system behavior before building. This includes trigger-to-action logic, API/CRM/operations connections, assistant prompts, escalation rules, document extraction fields, and alert thresholds. We also establish data privacy, permission boundaries, and fallback paths upfront so the automation stays predictable and safe.',
      deliverables: [
        'Trigger-to-action state machine architecture',
        'Prompt templates, context boundary fences & system instructions',
        'Human-in-the-loop escalation criteria & exception flows',
        'Zero-retention data privacy & security compliance specifications',
      ],
      timeframe: 'Weeks 3–4',
    },
    {
      number: '03',
      title: '03 — BUILD, INTEGRATE & STRESS-TEST ON REAL CASES',
      subtitle: 'Connect Tools & Stress-Test With Edge Cases',
      description:
        'We build workflows, AI agents and assistants, knowledge-search systems, data pipelines, or reporting automations and connect them to your existing stack. Then we test against messy real-world inputs, edge cases, and failure scenarios so your team can review and refine behavior before anything goes live.',
      deliverables: [
        'Production integration across CRM, ERP, Slack, and cloud storage',
        'Multimodal parsing testing with skewed, low-res, or complex documents',
        'Factual accuracy and hallucination boundary test suites',
        'Team walkthrough and staging sandbox acceptance sign-off',
      ],
      timeframe: 'Sprint Execution',
    },
    {
      number: '04',
      title: '04 — LAUNCH SAFELY, MONITOR & EXPAND',
      subtitle: 'Phased Rollout With Real-Time Telemetry & Scaling',
      description:
        'We roll out automations in controlled stages with clear runbooks, error/retry alerts, human-review queues where needed, and visibility into time saved or operational impact. Once the first workflows prove reliable in production, we tune them using live feedback and expand into the next high-value processes.',
      deliverables: [
        'Phased canary deployment with live monitoring dashboard',
        'Exception review queue UI and operator runbooks',
        'Hours-saved and accuracy KPI tracking reports',
        'Expansion roadmap for subsequent business unit automations',
      ],
      timeframe: 'Ongoing Cadence',
    },
  ];

  // Section 06: Selected Automation Work (3 Case Studies - NO TABS!)
  const caseStudies = [
    {
      id: 'cs-01',
      title: 'CASE STUDY 01: Workflow & Process Automation',
      client: 'Vanguard Freight & Logistics',
      domain: 'Global Supply Chain Operations',
      image:
        'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
      badge: 'Orchestration & Approvals',
      stats: [
        { label: 'Approval Speedup', value: '82%' },
        { label: 'Dropped Handoffs', value: '0' },
        { label: 'Hours Saved', value: '14h/wk/mgr' },
      ],
      focus: 'Automating repetitive approvals, handoffs, alerts, and status updates.',
      whatWeSolve:
        'Manual coordination, repeated follow-ups, fragmented updates, and slow approval cycles.',
      whatChanges:
        'Routine workflows move automatically with clearer status visibility, error handling, and human intervention where needed.',
      testimonial:
        '"Our dispatch handoffs used to require 4 phone calls and 3 spreadsheets. Now the entire pipeline triggers and updates in under 2 seconds."',
      author: 'David Chen, Director of Operations at Vanguard Freight',
    },
    {
      id: 'cs-02',
      title: 'CASE STUDY 02: AI Support & Lead Automation',
      client: 'SaaSFlow Intelligence',
      domain: 'Enterprise Cloud Software',
      image:
        'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
      badge: 'Conversational Intelligence',
      stats: [
        { label: 'First Response Time', value: '<15s' },
        { label: 'Resolution Rate', value: '91%' },
        { label: 'Qualified Demos', value: '3.4x' },
      ],
      focus: 'Automating customer questions, lead qualification, booking, or support routing.',
      whatWeSolve:
        'Slow replies, repetitive questions, missed leads, and manual ticket routing.',
      whatChanges:
        'Common requests receive faster responses while qualified leads and complex issues move to the right people.',
      testimonial:
        '"The AI assistant handles 90% of routine questions instantly and books demos directly onto our account executives\' calendars without dropping leads."',
      author: 'Sarah Jenkins, VP of Customer Success at SaaSFlow',
    },
    {
      id: 'cs-03',
      title: 'CASE STUDY 03: Document & Data Automation',
      client: 'Meridian Specialty Insurance',
      domain: 'Commercial Underwriting & Risk',
      image:
        'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1200&q=80',
      badge: 'Intelligent Document Processing',
      stats: [
        { label: 'Extraction Accuracy', value: '99.2%' },
        { label: 'Daily Volume', value: '1,800+ Docs' },
        { label: 'Keystrokes Reduced', value: '-95%' },
      ],
      focus: 'Turning documents and unstructured information into usable business data.',
      whatWeSolve:
        'Manual data entry from invoices, PDFs, forms, emails, or spreadsheets.',
      whatChanges:
        'Information is extracted, validated, and pushed into business systems with exception handling for cases that need human review.',
      testimonial:
        '"Underwriters no longer spend hours transcribing tables from 40-page loss runs. Clean data flows straight into our core underwriting platform."',
      author: 'Robert Sterling, Chief Underwriting Officer at Meridian',
    },
  ];

  // Section 07: Flexible Engagement Models Data (3 models verbatim)
  const engagementModels = [
    {
      id: 'discovery',
      name: 'AUTOMATION DISCOVERY',
      tagline: 'Pinpoint Where AI Creates the Highest Operational ROI',
      bestFor:
        'Teams that know manual work is slowing them down but aren’t sure where AI or automation will create the most value.',
      typicalFlow:
        'Workflow Audit → Opportunity Mapping → Prioritization → Automation Roadmap',
      features: [
        'Comprehensive manual workflow & time-loss audit across core teams',
        'Tool & data integration compatibility evaluation',
        'Automation opportunity scorecard ranked by ROI & implementation speed',
        'Security, data privacy & human-in-the-loop compliance checklist',
        'Detailed architectural blueprint for the top 2 highest-value pilots',
      ],
      badge: 'Strategy & Roadmap',
      ctaText: 'Find Your Best Automation Opportunity',
    },
    {
      id: 'build',
      name: 'BUILD & INTEGRATE',
      tagline: 'End-to-End Production Automation Connected to Your Stack',
      bestFor:
        'Teams ready to automate specific workflows, connect existing tools, or deploy AI assistants.',
      typicalFlow: 'Architecture → Build → Integrate → Test → Launch',
      features: [
        'Full build & integration across your CRM, ERP, email, and messaging tools',
        'Custom AI agents, conversational assistants, or document pipelines',
        'Rigorous edge-case testing, schema validation & deterministic guardrails',
        'Human-in-the-loop exception dashboard & error-alerting setup',
        'Operator documentation, runbooks, and hands-on team onboarding',
      ],
      badge: 'Most Popular',
      popular: true,
      ctaText: 'Build an Automation',
    },
    {
      id: 'partner',
      name: 'ONGOING AUTOMATION PARTNER',
      tagline: 'Continuous Operational Optimization & Enterprise Scaling',
      bestFor:
        'Businesses that want to continuously identify, improve, monitor, and expand automation across operations.',
      typicalFlow: 'Monitor → Optimize → Expand → Measure → Improve',
      features: [
        'Continuous monitoring, proactive error mitigation & prompt optimization',
        'Monthly automation expansion sprints for new teams & workflows',
        'Ongoing integration updates as third-party APIs and systems evolve',
        'Dedicated Automation Architect & quarterly ROI reviews with leadership',
        'Priority SLA support for mission-critical production pipelines',
      ],
      badge: 'Embedded Partnership',
      ctaText: 'Discuss Ongoing Automation',
    },
  ];

  // Section 08: FAQ Questions & Answers Data (9 items verbatim)
  const faqList = [
    {
      q: 'Do we need to replace our existing software to use AI automation?',
      a: 'No. The goal is often to connect automation with the tools you already use. Workflows can be designed around your existing systems, APIs, CRM, email, documents, and operational tools.',
    },
    {
      q: 'How do you decide what should be automated?',
      a: 'We first map the actual workflow and identify repetitive steps, manual handoffs, data movement, approval points, and areas where automation can remove the most friction.',
    },
    {
      q: 'Can AI make decisions without human approval?',
      a: 'It depends on the workflow. For sensitive or high-stakes processes, human-in-the-loop approval and fallback paths can be built into the system.',
    },
    {
      q: 'Can you automate our CRM and sales processes?',
      a: 'Yes. Automation can connect lead capture, CRM stages, follow-ups, invoicing, fulfillment, and related operational workflows.',
    },
    {
      q: 'Can you process invoices, PDFs, forms, and other documents?',
      a: 'Yes. Intelligent document processing can extract structured information from documents and route validated data into business systems, with exception handling for cases requiring review.',
    },
    {
      q: 'Can we build an AI chatbot for our website or WhatsApp?',
      a: 'Yes. AI assistants can be deployed across websites, WhatsApp, or internal channels for common questions, lead qualification, booking, and support routing.',
    },
    {
      q: 'Can employees search our internal documents using AI?',
      a: 'Yes. Internal knowledge-search and copilot systems can work across SOPs, manuals, product documents, and team knowledge bases with access permissions and source-aware answers.',
    },
    {
      q: 'How do you make sure AI doesn’t create problems in production?',
      a: 'We use controlled rollout, testing against real-world inputs and edge cases, permission boundaries, fallback paths, human review where required, and monitoring after launch.',
    },
    {
      q: 'How do we measure whether automation is actually helping?',
      a: 'Depending on the workflow, we can track time saved, processing volume, response speed, error rates, exception rates, and other operational impact measures.',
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
            {/* Left Column: Hero Positioning */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-accent">
                <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                AI AUTOMATION & INTELLIGENT SOLUTIONS
              </div>

              <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight text-ink md:text-5xl lg:text-6xl leading-[1.08]">
                Automate Manual Operations Through Practical AI Engineering
              </h1>

              <p className="mt-5 text-lg leading-relaxed text-muted md:text-xl font-normal max-w-2xl">
                Replace repetitive approvals and manual data entry with automated workflows that run smoothly across your existing tools.
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  onClick={onBookCall}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition-all hover:bg-[#006969] hover:shadow-xl active:scale-[0.99]"
                >
                  Start a Conversation
                  <Icon name="arrow" className="h-4 w-4 -rotate-45" />
                </button>
                <button
                  onClick={() => scrollToSection('manual-work-friction')}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line bg-ivory/80 px-6 py-3.5 text-sm font-semibold text-ink backdrop-blur-sm transition-all hover:border-accent hover:bg-ivory hover:text-accent"
                >
                  See Where Manual Work Slows Teams Down
                  <Icon name="arrow-down" className="h-4 w-4" />
                </button>
              </div>

              {/* Telemetry Highlights */}
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-line/60 pt-6">
                <div>
                  <div className="font-heading text-2xl font-bold text-ink lg:text-3xl">99.2%</div>
                  <div className="mt-1 text-xs text-muted font-medium">Data Extraction Accuracy</div>
                </div>
                <div>
                  <div className="font-heading text-2xl font-bold text-accent lg:text-3xl">&lt;15s</div>
                  <div className="mt-1 text-xs text-muted font-medium">Avg Lead Response Time</div>
                </div>
                <div>
                  <div className="font-heading text-2xl font-bold text-ink lg:text-3xl">420+ hrs</div>
                  <div className="mt-1 text-xs text-muted font-medium">Monthly Manual Labor Saved</div>
                </div>
              </div>
            </div>

            {/* Right Column: Premium Automation-System Workflow Console Visual */}
            {/* Visual Direction: Trigger → AI / Automation → Decision → Action → Completed */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#23433e] bg-[#102421] p-5 text-white shadow-2xl relative overflow-hidden">
                {/* Glow effects */}
                <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />
                <div className="pointer-events-none absolute -left-20 -bottom-20 h-56 w-56 rounded-full bg-[#18534f]/30 blur-3xl" />

                {/* Console Header */}
                <div className="flex items-center justify-between border-b border-[#21413c] pb-3.5">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-mono font-semibold tracking-wider text-emerald-300 uppercase">
                      SYSTEM WORKFLOW ENGINE · ACTIVE
                    </span>
                  </div>
                  <span className="rounded bg-[#1a3833] px-2 py-0.5 text-[11px] font-mono text-zinc-300">
                    SLA: 99.98%
                  </span>
                </div>

                {/* Workflow Architecture Pipeline (Trigger → AI → Decision → Action → Completed) */}
                <div className="mt-4 space-y-2">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    Interactive Automation Pipeline
                  </p>

                  <div className="space-y-2">
                    {heroWorkflowNodes.map((node) => {
                      const isSelected = activeHeroNode === node.id;
                      return (
                        <div
                          key={node.id}
                          onClick={() => setActiveHeroNode(node.id)}
                          className={`cursor-pointer rounded-xl border p-2.5 transition-all ${
                            isSelected
                              ? 'border-accent bg-[#163832] shadow-md ring-1 ring-accent'
                              : 'border-[#22443e] bg-[#122824] hover:border-accent/40 hover:bg-[#142e2a]'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span
                                className={`flex h-5 w-5 items-center justify-center rounded text-[10px] font-mono font-bold ${
                                  isSelected
                                    ? 'bg-accent text-white'
                                    : 'bg-[#1e3f39] text-zinc-300'
                                }`}
                              >
                                {node.id + 1}
                              </span>
                              <span className="text-xs font-semibold text-zinc-100">
                                {node.title}
                              </span>
                            </div>
                            <span className="rounded bg-[#1e413b] px-2 py-0.5 text-[10px] font-mono text-emerald-300">
                              {node.latency}
                            </span>
                          </div>

                          {/* Expanded detail for the active workflow step */}
                          {isSelected && (
                            <div className="mt-2.5 border-t border-[#234b43] pt-2 text-[11px]">
                              <p className="text-zinc-300 leading-relaxed font-normal">
                                {node.desc}
                              </p>
                              <div className="mt-2 flex flex-wrap items-center justify-between gap-1 text-[10px] text-zinc-400">
                                <span>Connected: <strong className="text-zinc-200">{node.tools}</strong></span>
                                <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-emerald-300 font-mono">
                                  {node.badge}
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Console Telemetry Footer */}
                <div className="mt-4 border-t border-[#21413c] pt-3 flex items-center justify-between text-[11px] text-zinc-300">
                  <div className="flex items-center gap-1.5">
                    <Icon name="check-circle" className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Human-in-the-Loop Guard: Enabled</span>
                  </div>
                  <span className="font-mono text-accent">Zero Data Retention</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          02 — WHERE MANUAL WORK SLOWS TEAMS DOWN
          ========================================================================= */}
      <section id="manual-work-friction" className="border-b border-line bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          {/* Section Header */}
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
              WHERE THE FRICTION STARTS
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-5xl">
              Where Manual Workflows Need Automation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
              Repetitive coordination, delayed replies, and heavy document work eat up hours every day while critical tasks wait on manual follow-through.
            </p>
          </div>

          {/* 4 Friction Points with Interactive Diagnostic Panel */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: 4 Points */}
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
                            isActive ? 'bg-accent text-white' : 'bg-sand text-ink'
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

              <div className="pt-2">
                <button
                  onClick={() => scrollToSection('automation-services')}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-accent hover:shadow-lg"
                >
                  See Where Automation Can Help
                  <Icon name="arrow-down" className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right: Diagnosis & Resolution Panel */}
            <div className="lg:col-span-5 sticky top-24">
              <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted">
                    <Icon name="shield" className="h-4 w-4 text-accent" />
                    <span>WORKFLOW BOTTLENECK ANALYSIS</span>
                  </div>
                  <span className="rounded bg-accent/10 px-2.5 py-1 text-xs font-mono font-bold text-accent">
                    Bottleneck #{frictionPoints[activeFrictionIndex].id}
                  </span>
                </div>

                <div className="mt-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-clay">
                    Operational Pain Point
                  </span>
                  <p className="mt-1.5 text-sm font-medium text-ink bg-clay/10 p-3.5 rounded-xl border border-clay/20">
                    {frictionPoints[activeFrictionIndex].symptom}
                  </p>
                </div>

                <div className="mt-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                    Nexora Automated System Solution
                  </span>
                  <p className="mt-1.5 text-sm font-medium text-ink bg-sage/60 p-3.5 rounded-xl border border-accent/20">
                    {frictionPoints[activeFrictionIndex].fix}
                  </p>
                </div>

                <div className="mt-6 border-t border-line pt-5">
                  <div className="flex items-center justify-between text-xs text-muted mb-3 font-medium">
                    <span>Automation Impact Potential</span>
                    <span className="text-emerald-700 font-bold">High ROI · Fast Deployment</span>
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
                    Discuss Automating This Process
                    <Icon name="arrow" className="h-4 w-4 -rotate-45" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          03 — AI AUTOMATION & INTELLIGENT SOLUTIONS (SERVICES)
          ========================================================================= */}
      <section id="automation-services" className="border-b border-line bg-canvas py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          {/* Section Header */}
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
              WHAT WE AUTOMATE
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-5xl">
              Practical AI Systems That Take Work Off Your Team's Plate
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
              We connect automation, AI, and your existing business tools to remove repetitive work, speed up responses, and make important information easier to access.
            </p>
          </div>

          {/* 7 Services Grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {automationServices.map((service) => (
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
          04 — WHAT CHANGES WHEN YOU WORK WITH US
          ========================================================================= */}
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
              From Manual Workflows to Systems That Work While You Sleep
            </h2>

            {/* Description */}
            <p className="mt-4 text-base leading-relaxed text-muted">
              We don't automate for the sake of adding AI. We build practical workflows that reduce repetitive work, improve response times, and give your team better access to the information they need.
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
                        name="check"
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
                  Full production readiness, monitoring and operational runbooks included.
                </span>
                <button
                  onClick={onBookCall}
                  className="rounded-xl bg-accent px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#006969]"
                >
                  Scope This Automation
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
              From Workflow Audit to Safe, Production-Ready Automation
            </h2>

            {/* Description */}
            <p className="mt-4 text-base leading-relaxed text-[#c0d4c8]">
              We start with the work your team actually does today, identify where automation creates the most value, design the system and guardrails, then test it against real-world conditions before expanding it.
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
                  STAGE {workStages[activeWorkStage].number} // {workStages[activeWorkStage].timeframe}
                </span>
                <h3 className="mt-1 font-heading text-2xl font-bold text-white md:text-3xl">
                  {workStages[activeWorkStage].title}
                </h3>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-sand">
                <Icon name="check" className="h-3.5 w-3.5 text-sand" />
                Active Automation Phase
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
                  Key Action Items & Deliverables:
                </h4>
                <div className="mt-2 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-white">
                  <div className="space-y-2.5">
                    {workStages[activeWorkStage].deliverables.map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <Icon name="check" className="h-3.5 w-3.5 text-emerald-400 mt-0.5 shrink-0" />
                        <span className="leading-relaxed">{item}</span>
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
              Choose the Automation Approach That Fits Your Business
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
              Whether you're starting with one repetitive workflow or planning a broader automation program, we can begin with the highest-value opportunity and expand from there.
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
          06 — SELECTED AUTOMATION WORK (NO TABS!)
          ========================================================================= */}
      <section className="border-b border-line bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          {/* Section Header */}
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
              SELECTED AUTOMATION WORK
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-5xl">
              Turning Repetitive Work Into Reliable Systems
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
              The goal isn't simply to add AI. It's to remove unnecessary manual work while keeping people, data, and business decisions in the right places.
            </p>
          </div>

          {/* 3 Case Studies Displayed Simultaneously (NO TABS) */}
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
                        {cs.domain}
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

                      {/* Verified Result / Quote */}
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
                        <span>Discuss similar automation for your team</span>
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
              Straightforward guidance regarding system compatibility, guardrails, security boundaries, and operational measurement.
            </p>
          </div>

          {/* 9 FAQs Accordion */}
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
        {/* Glow backdrop */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 -bottom-32 h-96 w-96 rounded-full bg-[#18534f]/30 blur-3xl" />

        <div className="relative mx-auto max-w-[1320px] px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-400">
              READY TO AUTOMATE?
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl leading-tight">
              Turn Manual Work Into Systems That Run Smarter
            </h2>
            <p className="mt-5 text-base leading-relaxed text-zinc-300 md:text-lg">
              If your team is spending too much time copying data, chasing approvals, answering repetitive questions, or searching through documents, let's identify what can be automated safely and build it into your existing workflow.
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
                onClick={() => scrollToSection('manual-work-friction')}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-emerald-400 hover:bg-white/10"
              >
                See Where Manual Work Slows Teams Down
                <Icon name="arrow-down" className="h-4 w-4" />
              </button>
            </div>

            {/* Reassurance points */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2 text-xs text-zinc-300">
                <Icon name="check-circle" className="h-4 w-4 text-emerald-400" />
                <span>Zero model retraining on private data</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-300">
                <Icon name="check-circle" className="h-4 w-4 text-emerald-400" />
                <span>Human-in-the-loop fallback safeguards</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-300">
                <Icon name="check-circle" className="h-4 w-4 text-emerald-400" />
                <span>Connected directly to existing software</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
