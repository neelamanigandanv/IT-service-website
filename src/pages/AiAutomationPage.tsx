import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Icon } from '../components/icons';
import { PageId } from '../types';

type AutomationCard = {
  id: string;
  title: string;
  description: string;
  cta: string;
  tag: string;
  image: string;
  alt: string;
  icon: ReactNode;
};

function AutomateCard({ card, onExplore }: { card: AutomationCard; onExplore: () => void }) {
  return (
    <article className="automate-card">
      <div className="pic">
        <img src={card.image} alt={card.alt} loading="lazy" />
      </div>
      <div className="ic">{card.icon}</div>
      <div className="txt">
        <span className="tag">{card.tag}</span>
        <h3>{card.title}</h3>
        <p className="desc">{card.description}</p>
        <button type="button" className="explore" onClick={onExplore}>
          {card.cta} <span aria-hidden="true">?</span>
        </button>
      </div>
    </article>
  );
}

interface PageProps {
  onNavigate: (page: PageId) => void;
  onBookCall: () => void;
}

export function AiAutomationPage({ onNavigate, onBookCall }: PageProps) {
  // Section 02 friction cards reveal

  // Section 04 What You Get Active Deliverable State
  const [activeDeliverableIndex, setActiveDeliverableIndex] = useState(0);

  // Section 05 How We Work reveal
  const howRef = useRef<HTMLDivElement | null>(null);
  const [howSeen, setHowSeen] = useState(false);
  useEffect(() => {
    const el = howRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setHowSeen(true); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setHowSeen(true); io.disconnect(); }
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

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

  // Section 02: Where Manual Workflows Need Automation
  const frictionRef = useRef<HTMLDivElement | null>(null);
  const [frictionVisible, setFrictionVisible] = useState(false);
  useEffect(() => {
    const el = frictionRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setFrictionVisible(true); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        setFrictionVisible(true);
        io.disconnect();
      }
    }, { threshold: 0.18 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Why AI Automation reveal
  const whyRef = useRef<HTMLDivElement | null>(null);
  const [whySeen, setWhySeen] = useState(false);
  useEffect(() => {
    const el = whyRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setWhySeen(true); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        setWhySeen(true);
        io.disconnect();
      }
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const frictionPoints = [
    {
      icon: 'database' as const,
      title: 'Your team spends hours copying data and chasing updates',
      text: 'People lose time moving information across spreadsheets, CRMs, email, and chat, or repeatedly nudging others for approvals and status updates.',
      cardBg: '#FFFFFF',
      titleColor: '#12383A',
      textColor: '#4E6A6A',
      iconColor: '#0A8F84',
      pillBg: '#FFFFFF',
      pillText: '#12383A',
      pillBorder: '#D7E7E5',
    },
    {
      icon: 'messages' as const,
      title: 'Leads and support requests pile up while customers wait',
      text: 'Incoming questions and requests sit unanswered or get misrouted, slowing response times and hurting lead follow-up.',
      cardBg: '#12E6C8',
      titleColor: '#06201F',
      textColor: '#0F3D3A',
      iconColor: '#06201F',
      pillBg: '#12E6C8',
      pillText: '#06201F',
      pillBorder: '#0ECFB4',
      decor: true,
    },
    {
      icon: 'file-search' as const,
      title: 'Your team spends too much time searching through documents',
      text: 'Staff waste time digging through PDFs, invoices, forms, SOPs, and folders just to find what they need for routine work.',
      cardBg: '#0B3B3A',
      titleColor: '#FFFFFF',
      textColor: '#BFE3DF',
      iconColor: '#12E6C8',
      pillBg: '#0B3B3A',
      pillText: '#FFFFFF',
      pillBorder: '#1A5A58',
    },
  ];

  // Section 03: What We Automate (6 cards)
  const automationServices = [
    {
      id: 'workflow-automation',
      title: 'End-to-End Workflow & Process Automation',
      description:
        'Automate repetitive, multi-step processes such as approvals, alerts, handoffs, and status updates across your existing tools.',
      cta: 'Explore Workflow Automation',
      tag: 'Orchestration',
      image: `${import.meta.env.BASE_URL}images/automate/workflow-automation.jpg`,
      alt: 'End-to-End Workflow & Process Automation',
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: 24, height: 24, fill: 'none', stroke: '#06121a', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }}>
          <path d="M4 6h16M4 12h10M4 18h16" />
        </svg>
      ),
    },
    {
      id: 'ai-agents',
      title: 'AI Agents, Chatbots & Support Assistants',
      description:
        'Deploy smart assistants across websites, WhatsApp, or internal channels to answer common questions, qualify leads, book calls, or route support tickets.',
      cta: 'Explore AI Assistants',
      tag: 'Conversational AI',
      image: `${import.meta.env.BASE_URL}images/automate/ai-chatbot.jpg`,
      alt: 'AI Agents, Chatbots & Support Assistants',
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: 24, height: 24, fill: 'none', stroke: '#06121a', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }}>
          <path d="M4 5h16v11H9l-5 4z" />
        </svg>
      ),
    },
    {
      id: 'crm-automation',
      title: 'CRM, Sales & Operations Automation',
      description:
        'Connect lead capture, CRM stages, follow-ups, invoicing, and fulfillment workflows so data moves automatically without manual copy-pasting or dropped leads.',
      cta: 'Explore CRM Automation',
      tag: 'RevOps Pipelines',
      image: `${import.meta.env.BASE_URL}images/automate/crm-automation.jpg`,
      alt: 'CRM, Sales & Operations Automation',
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: 24, height: 24, fill: 'none', stroke: '#06121a', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }}>
          <path d="M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-4 3-6 7-6s7 2 7 6M17 8v6M14 11h6" />
        </svg>
      ),
    },
    {
      id: 'document-processing',
      title: 'Intelligent Document & Data Processing',
      description:
        'Extract structured data from invoices, PDFs, forms, emails, or spreadsheets and push clean updates directly into business systems or databases.',
      cta: 'Explore Intelligent Processing',
      tag: 'Document AI',
      image: `${import.meta.env.BASE_URL}images/automate/document-ai.jpg`,
      alt: 'Intelligent Document & Data Processing',
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: 24, height: 24, fill: 'none', stroke: '#06121a', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }}>
          <path d="M6 3h9l4 4v14H6zM15 3v5h4M9 13h7M9 17h7" />
        </svg>
      ),
    },
    {
      id: 'knowledge-search',
      title: 'AI Knowledge Search & Internal Copilots',
      description:
        'Build internal search and assistant workflows over SOPs, manuals, product documents, and team knowledge bases so staff can get fast answers without hunting through folders.',
      cta: 'Explore AI Knowledge Systems',
      tag: 'Internal Copilots',
      image: `${import.meta.env.BASE_URL}images/automate/knowledge-search.jpg`,
      alt: 'AI Knowledge Search & Internal Copilots',
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: 24, height: 24, fill: 'none', stroke: '#06121a', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }}>
          <path d="M10 17a7 7 0 100-14 7 7 0 000 14zM15 15l6 6" />
        </svg>
      ),
    },
    {
      id: 'smart-reporting',
      title: 'Automated Reporting & Smart Decision Alerts',
      description:
        'Generate scheduled performance summaries, anomaly alerts, and action prompts from operational and business data so leaders can catch issues early.',
      cta: 'Explore Smart Reporting',
      tag: 'Decision Intelligence',
      image: `${import.meta.env.BASE_URL}images/automate/smart-alerts.jpg`,
      alt: 'Automated Reporting & Smart Decision Alerts',
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: 24, height: 24, fill: 'none', stroke: '#06121a', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }}>
          <path d="M12 3l10 18H2zM12 10v5M12 18v.5" />
        </svg>
      ),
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
      id: 'cs-04',
      title: 'CASE STUDY 04: Reporting & Operations Visibility',
      client: 'Northline Retail Group',
      domain: 'Retail Operations',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      badge: 'Reporting Automation',
      stats: [
        { label: 'Reporting Time', value: '-68%' },
        { label: 'Team Visibility', value: 'Real-time' },
        { label: 'Manual Updates', value: '0' },
      ],
      focus: 'Automating recurring reports, dashboards, and operational alerts.',
      whatWeSolve:
        'Manual spreadsheet reporting, delayed updates, and low visibility across teams.',
      whatChanges:
        'Teams get timely reports and alerts automatically, with fewer manual check-ins and cleaner decisions.',
      testimonial:
        '"Weekly reporting used to take half a day. Now the numbers arrive automatically and everyone sees the same live view."',
      author: 'Priya Nandakumar, Operations Lead at Northline Retail Group',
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
      domain: 'Specialty Underwriting & Claims',
      image:
        'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80',
      badge: 'Automated Extraction & Entry',
      stats: [
        { label: 'Data Extraction Accuracy', value: '99.2%' },
        { label: 'Forms Per Hour', value: '3,000' },
        { label: 'Manual Labor Saved', value: '420 hrs/mo' },
      ],
      focus: 'Extracting data from invoices, forms, PDFs, and emails into systems.',
      whatWeSolve:
        'Manual entry, document backlog, copy-paste errors, and slow processing.',
      whatChanges:
        'Documents are processed faster with structured outputs and cleaner records across systems.',
      testimonial:
        '"OCR used to fail us constantly on skewed scans. The new pipeline extracts messy claim forms flawlessly and flags edge cases for review."',
      author: 'Marcus Thorne, Head of Claims Operations at Meridian',
    },
  ];

  // Section 07: Flexible Engagement Models Data (3 models verbatim)
  const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const engagementRef = useRef<HTMLDivElement | null>(null);
  const engagementCardRefs = useRef<(HTMLElement | null)[]>([]);
  const [engagementSeen, setEngagementSeen] = useState(() => (typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false));
  const [engagementCardsSeen, setEngagementCardsSeen] = useState<boolean[]>(() => {
    const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return [reduce, reduce, reduce];
  });
  useEffect(() => {
    if (reduceMotion) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        if (entry.target === engagementRef.current) {
          setEngagementSeen(true);
          obs.unobserve(entry.target);
          return;
        }
        const idx = Number((entry.target as HTMLElement).dataset.engIndex);
        if (!Number.isNaN(idx)) {
          setEngagementCardsSeen((prev) => {
            if (prev[idx]) return prev;
            const next = [...prev];
            next[idx] = true;
            return next;
          });
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });
    if (engagementRef.current) obs.observe(engagementRef.current);
    engagementCardRefs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, [reduceMotion]);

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

  const toTitleCase = (value: string) =>
    value
      .toLowerCase()
      .replace(/([^\s\/\-&]+)/g, (word) => word.charAt(0).toUpperCase() + word.slice(1))
      .replace(/\bAi\b/g, 'AI')
      .replace(/\bApi\b/g, 'API')
      .replace(/\bCrm\b/g, 'CRM')
      .replace(/\bErp\b/g, 'ERP')
      .replace(/\bSop\b/g, 'SOP')
      .replace(/\bRoi\b/g, 'ROI')
      .replace(/\bUi\b/g, 'UI');

  return (
    <div className="bg-canvas text-ink">
      <section className="relative isolate overflow-hidden bg-[#F4F9F9] text-[#12332F] min-h-[100svh] pt-[88px] lg:pt-[96px] pb-8 lg:pb-10 flex items-center">
        <div className="absolute inset-y-0 right-0 hidden w-[56%] overflow-hidden lg:block">
          <img
            src={`${import.meta.env.BASE_URL}images/ai-chip-hand.jpg`}
            alt="AI automation and intelligent systems"
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 lg:hidden">
          <img
            src={`${import.meta.env.BASE_URL}images/ai-chip-hand.jpg`}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center opacity-20"
          />
          <div className="absolute inset-0 bg-[#F4F9F9]/75" />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 hidden bg-[#0B9E8E] lg:block"
          style={{ clipPath: 'polygon(52.5% 0, 56% 0, 68% 100%, 64.5% 100%)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 hidden bg-[#F4F9F9] lg:block"
          style={{ clipPath: 'polygon(0 0, 53.5% 0, 65.5% 100%, 0 100%)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 z-20 hidden h-28 w-24 bg-[#0B9E8E] lg:block"
          style={{ clipPath: 'polygon(0 0, 100% 100%, 0 100%)' }}
        />
        <svg
          viewBox="0 0 280 150"
          aria-hidden="true"
          className="pointer-events-none absolute -right-px -top-px z-20 hidden h-[150px] w-[300px] lg:block"
          preserveAspectRatio="none"
        >
          <polygon points="44,0 92,0 252,152 204,152" fill="#0B9E8E" />
          <polygon points="92,-2 282,-2 282,152 252,152" fill="#F4F9F9" />
        </svg>

        <div className="relative z-30 mx-auto w-full max-w-[1720px] px-6 py-10 lg:px-[5.7vw] lg:py-12">
          <div className="max-w-[640px]">
            <p className="mb-5 flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#0A8F84]">
              <span className="inline-block h-[2px] w-6 rounded-full bg-[#0A8F84]" />
              AI AUTOMATION &amp; INTELLIGENT SOLUTIONS
            </p>

            <h1 className="font-heading text-[40px] font-bold leading-[1.1] tracking-[-0.03em] text-[#12383A] sm:text-[50px] lg:text-[58px]">
              Automate Manual Operations Through Practical AI Engineering
            </h1>

            <p className="mt-6 max-w-[580px] text-[16px] leading-[1.8] text-[#56706F] sm:text-[17px]">
              Replace repetitive approvals and manual data entry with automated workflows that run smoothly across your existing tools.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={onBookCall}
                className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#0B9E8E] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_8px_22px_rgba(11,158,142,0.24)] transition hover:bg-[#0D897B]"
              >
                <span>Start a Conversation</span>
              </button>
              <button
                onClick={() => scrollToSection('manual-work-friction')}
                className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-[#12383A]/25 bg-transparent px-6 py-3.5 text-[15px] font-medium text-[#12383A] transition hover:border-[#0B9E8E]/50 hover:bg-[#0B9E8E]/[0.04]"
              >
                <span>See Where Manual Work Slows Teams Down</span>
                <Icon name="arrow" className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
              {[
                { icon: 'check-circle' as const, title: '99.2% Accuracy', sub: 'Data extraction quality' },
                { icon: 'zap' as const, title: '<15s Response', sub: 'Average lead response time' },
                { icon: 'chart' as const, title: '420+ hrs Saved', sub: 'Monthly manual labor' },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#0B9E8E]/20 bg-[#0B9E8E]/10 text-[#0A8F84]">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[15px] font-semibold leading-[1.25] text-[#12383A] sm:text-[16px]">{item.title}</span>
                    <span className="mt-1 block text-[12px] leading-[1.45] text-[#56706F] sm:text-[13px]">{item.sub}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          WHY AI AUTOMATION
          ========================================================================= */}
      <section id="why-ai-automation" className="relative overflow-hidden bg-[#0E2A28]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_20%_50%,rgba(18,230,200,0.10)_0%,rgba(14,42,40,0)_70%)]" />

        <div ref={whyRef} className="relative mx-auto flex min-h-0 w-full max-w-[1720px] items-center px-6 py-16 lg:min-h-[min(calc(100vh-88px),760px)] lg:px-[5.7vw] lg:py-14">
          <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[45%_55%] lg:gap-12 xl:gap-16">
            <div
              className="order-1"
              style={{
                opacity: whySeen ? 1 : 0,
                transform: whySeen ? 'translateX(0px)' : 'translateX(-28px)',
                transition: 'opacity 700ms ease, transform 700ms ease',
              }}
            >
              <div className="group relative mx-auto w-full max-w-[520px] lg:max-w-none">
                <div className="relative aspect-square max-h-[70vh] overflow-hidden rounded-[8px] bg-[#dceceb] shadow-[0_20px_50px_rgba(18,56,58,0.10)]">
                  <img
                    src={`${import.meta.env.BASE_URL}images/ai-chip-hand.jpg`}
                    alt="Robotic hand holding a glowing AI chip"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,22,26,0.00)_0%,rgba(4,22,26,0.06)_45%,rgba(4,22,26,0.38)_100%)]" />

                  <button
                    type="button"
                    onClick={() => scrollToSection('manual-work-friction')}
                    aria-label="Scroll to next section"
                    className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-white/20 bg-white/10 text-white shadow-[0_8px_24px_rgba(0,0,0,0.2)] backdrop-blur-md transition-all duration-300 hover:bg-white/18 hover:border-[#12E6C8]/50 hover:text-[#12E6C8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12E6C8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E2A28]" 
                  >
                    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                      <path d="M7 7h10v10M7 17 17 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>

                  <div className="absolute inset-x-0 bottom-0 hidden border-t border-white/10 bg-[#08181C]/52 px-5 py-4 backdrop-blur-md min-[481px]:block">
                    <div className="grid grid-cols-3 divide-x divide-white/12">
                      <div className="px-3 first:pl-0">
                        <div className="text-[24px] font-semibold leading-none tracking-[-0.02em] text-white">24/7</div>
                        <div className="mt-2 text-[12px] leading-[1.45] text-[#B9D0CC]">Workflows keep running</div>
                      </div>
                      <div className="px-3">
                        <div className="text-[24px] font-semibold leading-none tracking-[-0.02em] text-white">Human</div>
                        <div className="mt-2 text-[12px] leading-[1.45] text-[#B9D0CC]">Approval where it matters</div>
                      </div>
                      <div className="px-3 last:pr-0">
                        <div className="text-[24px] font-semibold leading-none tracking-[-0.02em] text-white">Your</div>
                        <div className="mt-2 text-[12px] leading-[1.45] text-[#B9D0CC]">Existing tools, connected</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 rounded-[8px] border border-white/10 bg-[#08181C]/60 p-4 backdrop-blur-md min-[481px]:hidden">
                  <div className="border-b border-white/10 pb-3">
                    <div className="text-[24px] font-semibold leading-none tracking-[-0.02em] text-white">24/7</div>
                    <div className="mt-2 text-[13px] leading-[1.45] text-[#B9D0CC]">Workflows keep running</div>
                  </div>
                  <div className="border-b border-white/10 pb-3">
                    <div className="text-[24px] font-semibold leading-none tracking-[-0.02em] text-white">Human</div>
                    <div className="mt-2 text-[13px] leading-[1.45] text-[#B9D0CC]">Approval where it matters</div>
                  </div>
                  <div>
                    <div className="text-[24px] font-semibold leading-none tracking-[-0.02em] text-white">Your</div>
                    <div className="mt-2 text-[13px] leading-[1.45] text-[#B9D0CC]">Existing tools, connected</div>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="order-2 max-w-[560px] lg:pl-2"
              style={{
                opacity: whySeen ? 1 : 0,
                transform: whySeen ? 'translateX(0px)' : 'translateX(28px)',
                transition: 'opacity 700ms ease, transform 700ms ease',
                transitionDelay: whySeen ? '120ms' : '0ms',
              }}
            >
              <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#7FE3D6]">WHY AI AUTOMATION</p>
              <h2 className="mt-5 max-w-[520px] font-heading text-[36px] font-semibold leading-[1.18] tracking-[-0.02em] text-white sm:text-[44px]">
                Let your team focus on work that needs people.
              </h2>
              <p className="mt-6 max-w-[540px] text-[17px] leading-[1.8] text-[#C9D8D5]">
                Copying data, chasing approvals and searching for documents take hours that your team could spend on customers and decisions.
              </p>
              <p className="mt-5 max-w-[540px] text-[17px] leading-[1.8] text-[#C9D8D5]">
                We automate these steps inside the tools you already use, with clear checks and human approval where mistakes would be costly.
              </p>
              <div className="mt-8">
                <button
                  onClick={() => onNavigate('contact')}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-[8px] bg-[#12E6C8] px-7 py-3.5 text-[15px] font-semibold text-[#042522] shadow-[0_12px_30px_rgba(18,230,200,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#44F0D8] hover:shadow-[0_16px_36px_rgba(18,230,200,0.30)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12E6C8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E2A28]" 
                >
                  Talk to Us
                  <Icon name="arrow" className="h-4 w-4 -rotate-45" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          02 ? WHERE MANUAL WORKFLOWS NEED AUTOMATION
          ========================================================================= */}
      <section id="manual-work-friction" className="relative overflow-hidden bg-[#F4F9F9] py-16 lg:py-24">
        <div ref={frictionRef} className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,560px)_minmax(0,1fr)] lg:items-end lg:gap-12">
            <div className="max-w-[520px]">
              <p className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.18em] text-[#0A8F84]">
                <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-[#12E6C8]" />
                WHERE THE FRICTION STARTS
              </p>
              <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.12] tracking-[-0.02em] text-[#12383A] md:text-[44px]">
                Where Manual Workflows Need Automation
              </h2>
            </div>
            <p className="max-w-[560px] text-[15px] leading-[1.75] text-[#56706F] md:text-[16px] lg:pb-2">
              Repetitive coordination, delayed replies, and heavy document work eat up hours every day while critical tasks wait on manual follow-through.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-6">
            {frictionPoints.map((point, index) => (
              <div
                key={point.title}
                className="mx-auto w-full max-w-[520px] lg:max-w-none"
                style={{
                  opacity: frictionVisible ? 1 : 0,
                  transform: frictionVisible ? 'translateY(0px)' : 'translateY(24px)',
                  transition: 'opacity 600ms ease, transform 600ms ease',
                  transitionDelay: frictionVisible ? `${index * 120}ms` : '0ms',
                }}
              >
                <div className="group relative">
                  <article
                    className="relative flex min-h-[320px] flex-col overflow-hidden rounded-[20px] p-8 transition-[transform,box-shadow] duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_18px_40px_rgba(18,56,58,0.10)]"
                    style={{ backgroundColor: point.cardBg }}
                  >
                    {point.decor && (
                      <div aria-hidden="true" className="pointer-events-none absolute -bottom-10 -right-8 h-40 w-40 rounded-full bg-[#0EA89A]/35" />
                    )}
                    <div className="relative z-[1] flex h-full flex-col">
                      <div style={{ color: point.iconColor }}>
                        <Icon name={point.icon} className="h-12 w-12" />
                      </div>
                      <div className="mt-auto pb-14 pt-10">
                        <h3 className="text-[20px] font-semibold leading-[1.35] tracking-[-0.01em]" style={{ color: point.titleColor }}>
                          {point.title}
                        </h3>
                        <p className="mt-4 max-w-[320px] text-[15px] leading-[1.7]" style={{ color: point.textColor }}>
                          {point.text}
                        </p>
                      </div>
                    </div>
                    {/* notch mask */}
                    <div aria-hidden="true" className="absolute bottom-0 left-0 h-[64px] w-[168px] rounded-tr-[28px] bg-[#F4F9F9]" />
                    <div aria-hidden="true" className="absolute bottom-[64px] left-0 h-6 w-6 rounded-bl-[20px] shadow-[-10px_10px_0_0_#F4F9F9]" />
                    <div aria-hidden="true" className="absolute bottom-0 left-[168px] h-6 w-6 rounded-bl-[20px] shadow-[-10px_10px_0_0_#F4F9F9]" />
                  </article>

                  <button
                    type="button"
                    onClick={() => scrollToSection('automation-services')}
                    className="absolute bottom-2 left-2 z-10 inline-flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-semibold shadow-[0_2px_10px_rgba(18,56,58,0.06)] transition-all duration-300 hover:brightness-[0.98]"
                    style={{ backgroundColor: point.pillBg, color: point.pillText, border: `1px solid ${point.pillBorder}` }}
                  >
                    <span>Explore More</span>
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">?</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <section id="automation-services" style={{ background: '#f4f9f9', padding: '72px 0' }}>
        <div style={{ width: 'min(1320px,94%)', margin: '0 auto' }}>
          <header style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 48px' }}>
            <p style={{ color: '#0a8f84', fontSize: 12, fontWeight: 700, letterSpacing: '.2em', margin: 0 }}>WHAT WE AUTOMATE</p>
            <h2 style={{ fontSize: 'clamp(28px,3.4vw,42px)', lineHeight: 1.2, margin: '12px 0', color: '#12383a', fontWeight: 700 }}>
              Practical AI Systems That Take Work Off Your Team's Plate
            </h2>
            <p style={{ color: '#56706f', lineHeight: 1.7, margin: 0 }}>
              We connect automation, AI, and your existing business tools to remove repetitive work, speed up responses, and make important information easier to access.
            </p>
          </header>

          <div className="automate-grid">
            <style>{`
              .automate-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:28px}
              .automate-card{color:#12383a;display:flex;flex-direction:column;background:#ffffff;border:1px solid #D7E7E5;border-radius:8px;overflow:hidden;box-shadow:0 8px 24px rgba(18,56,58,0.06);transition:transform .35s,box-shadow .35s,border-color .35s}
              .automate-card .pic{aspect-ratio:16/11;overflow:hidden;background:#eef5f4}
              .automate-card .pic img{width:100%;height:100%;object-fit:cover;transition:transform .6s;display:block}
              .automate-card .ic{position:relative;z-index:1;width:62px;height:62px;margin:-31px 0 0 22px;border-radius:50%;background:#12e6c8;border:4px solid #fff;display:grid;place-items:center;flex:none;box-shadow:0 6px 16px rgba(18,56,58,0.10)}
              .automate-card .txt{padding:14px 24px 24px;display:flex;flex-direction:column;flex:1}
              .automate-card .tag{color:#0A8F84;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}
              .automate-card h3{font-size:19px;line-height:1.35;margin:8px 0 10px;color:#12383A;font-weight:700}
              .automate-card .desc{color:#56706F;font-size:14px;line-height:1.65;margin:0 0 18px 0}
              .automate-card .explore{margin-top:auto;border-top:1px solid #DCEAE8;padding-top:16px;color:#0A8F84;font-weight:700;font-size:14px;text-decoration:none;background:none;border-left:0;border-right:0;border-bottom:0;width:100%;text-align:left;cursor:pointer;display:inline-flex;align-items:center;gap:4px;font:inherit}
              .automate-card:hover{transform:translateY(-6px);box-shadow:0 18px 40px rgba(18,56,58,0.10);border-color:#9FD8D1}
              .automate-card:hover .pic img{transform:scale(1.07)}
              @media(max-width:960px){.automate-grid{grid-template-columns:1fr 1fr}}
              @media(max-width:620px){.automate-grid{grid-template-columns:1fr}}
              @media(prefers-reduced-motion:reduce){.automate-card,.automate-card .pic img{transition:none !important}.automate-card:hover{transform:none}.automate-card:hover .pic img{transform:none}}
            `}</style>
            {automationServices.map((service) => (
              <AutomateCard key={service.id} card={service} onExplore={() => scrollToSection('engagement-models')} />
            ))}
          </div>
        </div>
      </section>

      {false && (
      <section className="border-y border-line bg-[#f8f5ed] py-20 lg:py-25">
        <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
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
      )}

      {/* =========================================================================
          05 — HOW WE WORK
          ========================================================================= */}

      <section className="how-we-work-ai">
        <style>{`
.how-we-work-ai{min-height:100vh;display:flex;align-items:center;padding:4vh 0;background:radial-gradient(circle at 85% 70%,#12948a66,transparent 55%),#06403f;color:#eef2ff;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;overflow:hidden}
.how-we-work-ai *{box-sizing:border-box}
.how-we-work-ai .wrap{width:min(1180px,90%);margin:auto}
.how-we-work-ai .top{display:grid;grid-template-columns:1.05fr .95fr;gap:56px;align-items:start;margin-bottom:4vh}
.how-we-work-ai .top .label{color:#12e6c8;font-size:13px;font-weight:700;letter-spacing:.2em;margin-bottom:14px}
.how-we-work-ai h2{font-size:clamp(28px,min(3.4vw,6vh),46px);line-height:1.18;margin:0;font-weight:700}
.how-we-work-ai .top>p{color:#d3eeea;line-height:1.75;font-size:17px;padding-top:34px;margin:0}
@media(max-width:860px){.how-we-work-ai .top>p{padding-top:0}}
.how-we-work-ai .body{display:grid;grid-template-columns:.9fr 1.1fr;gap:56px;align-items:center}
.how-we-work-ai ul{list-style:none;display:grid;gap:min(34px,4vh);padding:0;margin:0}
.how-we-work-ai li{display:flex;gap:16px;font-size:clamp(18px,1.6vw,23px);font-weight:600;line-height:1.4}
.how-we-work-ai li i{flex:none;width:32px;height:32px;border:2px solid #12e6c8;border-radius:6px;color:#12e6c8;font-style:normal;font-size:18px;display:grid;place-items:center;margin-top:8px}
.how-we-work-ai li small{display:block;font-size:13px;letter-spacing:.15em;color:#7ff5e3;margin-bottom:4px}
.how-we-work-ai .art{position:relative;aspect-ratio:1.3;width:min(100%,74vh);justify-self:end}
@media(max-width:860px){.how-we-work-ai .art{width:100%}}
.how-we-work-ai .cut{position:absolute;overflow:hidden;border:1px solid #12e6c844}
.how-we-work-ai .cut img{position:absolute;object-fit:cover;object-position:50% 45%;max-width:none}
.how-we-work-ai .back{left:18%;top:0;width:82%;height:74%}.how-we-work-ai .back img{left:-21.95%;top:0;width:121.95%;height:135.14%}
.how-we-work-ai .front{left:0;top:18%;width:84%;height:82%;box-shadow:0 0 0 8px #06403f}.how-we-work-ai .front img{left:0;top:-21.95%;width:119.05%;height:121.95%}
.how-we-work-ai .back img{filter:brightness(.55)}
@keyframes howUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
.how-we-work-ai .how-item{opacity:0;transform:translateY(16px)}
.how-we-work-ai .how-item.is-visible{animation:howUp .6s var(--d) both}
@media(max-width:860px){.how-we-work-ai{min-height:auto;display:block;padding:56px 0}.how-we-work-ai .top,.how-we-work-ai .body{grid-template-columns:1fr;gap:28px}.how-we-work-ai .top{margin-bottom:36px}}
@media(prefers-reduced-motion:reduce){.how-we-work-ai .how-item{opacity:1;transform:none;animation:none !important}}
        `}</style>
        <div className="wrap" ref={howRef}>
          <div className="top">
            <div>
              <p className="label">HOW WE WORK</p>
              <h2>From Workflow Audit to Safe, Production-Ready Automation</h2>
            </div>
            <p>We start with the work your team actually does today, identify where automation creates the most value, design the system and guardrails, then test it against real-world conditions before expanding it.</p>
          </div>
          <div className="body">
            <ul>
              {workStages.map((stage, index) => (
                <li
                  key={stage.number}
                  className={`how-item${howSeen ? ' is-visible' : ''}`}
                  style={{ ['--d' as string]: `${index * 0.12}s` }}
                >
                  <div>
                    <small>STAGE {stage.number}</small>
                    {toTitleCase(stage.title.replace(/^\d+\s*[??-]\s*/, ''))}
                  </div>
                </li>
              ))}
            </ul>
            <div className="art">
              <div className="cut back">
                <img src={`${import.meta.env.BASE_URL}images/reference/_AI-Powered Marketing_ The Future Is Now 🤖✨_.jpg`} alt="" />
              </div>
              <div className="cut front">
                <img src={`${import.meta.env.BASE_URL}images/reference/_AI-Powered Marketing_ The Future Is Now 🤖✨_.jpg`} alt="AI-powered marketing future concept visual" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="engagement-models" className="scroll-mt-24 border-b border-line bg-[#F4F9F9] py-16 lg:py-24">
        <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div
            ref={engagementRef}
            className="max-w-3xl"
            style={{ opacity: engagementSeen ? 1 : 0, transition: reduceMotion ? 'none' : 'opacity 700ms ease-out' }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0A8F84]">
              FLEXIBLE WAYS TO WORK WITH US
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#12383A] md:text-4xl lg:text-5xl">
              Choose the Automation Approach That Fits Your Business
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#56706F] md:text-lg">
              Whether you're starting with one repetitive workflow or planning a broader automation program, we can begin with the highest-value opportunity and expand from there.
            </p>
          </div>

          <div className="relative mt-12">
            <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {engagementModels.map((model, idx) => {
                const seen = engagementCardsSeen[idx];
                const selected = selectedEngagement === idx;
                return (
                  <article
                    key={model.id}
                    ref={(el) => { engagementCardRefs.current[idx] = el; }}
                    data-eng-index={idx}
                    onClick={() => setSelectedEngagement(idx)}
                    className="group/card relative flex h-full min-w-0 cursor-pointer flex-col rounded-[8px] bg-white p-[14px] transition-[background-color,transform,box-shadow] duration-300 ease-[ease] hover:-translate-y-[6px] hover:shadow-[0_20px_50px_rgba(0,0,0,0.18)] sm:p-5" 
                    style={{
                      opacity: reduceMotion ? 1 : seen ? 1 : 0,
                      transform: reduceMotion ? 'none' : seen ? 'translateY(0)' : 'translateY(30px)',
                      transitionProperty: reduceMotion ? 'background-color, transform, box-shadow, border-color' : 'background-color, opacity, transform, box-shadow, border-color',
                      transitionDuration: reduceMotion ? '300ms' : '300ms, 700ms, 700ms, 300ms, 300ms',
                      transitionTimingFunction: 'ease, ease, ease-out, ease, ease',
                      transitionDelay: reduceMotion ? '0ms' : seen ? `${idx * 120}ms` : '0ms',
                    }}
                  >
                    {model.popular && (
                      <div className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2 rounded-full bg-[#0F8277] px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md">
                        {model.badge}
                      </div>
                    )}

                    <div className="relative h-[210px] overflow-hidden rounded-[12px] bg-[#132b2a]" style={{ backgroundImage: 'radial-gradient(circle at 50% 40%, rgba(45,212,191,0.16), transparent 65%)' }}>
                      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-60" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)', backgroundSize: '18px 18px' }} />
                      <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-[58px] h-px bg-gradient-to-r from-transparent via-[rgba(94,234,212,0.28)] to-transparent" />
                      <div aria-hidden="true" className="pointer-events-none absolute inset-x-10 bottom-[44px] h-px bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.10)] to-transparent" />
                      <div aria-hidden="true" className="pointer-events-none absolute inset-0 transition-shadow duration-300 group-hover/card:shadow-[inset_0_0_80px_rgba(0,128,128,0.08)]" />

                      {idx === 0 && (
                        <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                          <div className="relative flex items-center justify-center">
                            <span className="absolute h-[168px] w-[168px] rounded-full border border-[rgba(0,128,128,0.10)]" style={{ animation: (!reduceMotion && seen) ? 'engRingPulse 3s ease-in-out infinite' : 'none' }} />
                            <span className="absolute h-[168px] w-[168px] rounded-full" style={{ animation: (!reduceMotion && seen) ? 'engOrbit 6s linear infinite' : 'none' }}>
                              <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-[#70f0dc] shadow-[0_0_12px_rgba(112,240,220,0.8)]" />
                            </span>
                            <span className="absolute h-[128px] w-[128px] rounded-full border border-[rgba(0,128,128,0.16)]" style={{ animation: (!reduceMotion && seen) ? 'engRingPulse 3s ease-in-out infinite 0.2s' : 'none' }} />
                            <span className="absolute h-[94px] w-[94px] rounded-full border border-[rgba(0,128,128,0.24)]" style={{ animation: (!reduceMotion && seen) ? 'engRingPulse 3s ease-in-out infinite 0.4s' : 'none' }} />
                            <span className="absolute h-[72px] w-[72px] rounded-[20px] bg-[rgba(0,128,128,0.12)] blur-xl transition-all duration-300 group-hover/card:bg-[rgba(0,128,128,0.20)] group-hover/card:blur-2xl" />
                            <div className="relative flex h-[72px] w-[72px] items-center justify-center rounded-[20px] text-white shadow-[0_10px_30px_rgba(0,128,128,0.28)] transition-shadow duration-300 group-hover/card:shadow-[0_14px_36px_rgba(0,128,128,0.34)]" style={{ background: 'linear-gradient(135deg, #2AA7A0 0%, #0F7F78 100%)' }}>
                              <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )}

                      {idx === 1 && (
                        <div aria-hidden="true" className="absolute inset-0">
                          <svg viewBox="0 0 320 200" className="absolute inset-0 h-full w-full">
                            <defs>
                              <radialGradient id="globeFadeAi" cx="50%" cy="45%" r="50%">
                                <stop offset="0%" stopColor="#0F8277" stopOpacity="0.9" />
                                <stop offset="100%" stopColor="#0F8277" stopOpacity="0.15" />
                              </radialGradient>
                            </defs>
                            <g style={{ transformOrigin: '160px 105px', animation: (!reduceMotion && seen) ? 'engGlobeSpin 28s linear infinite' : 'none' }}>
                              <ellipse cx="160" cy="105" rx="72" ry="72" fill="none" stroke="rgba(0,128,128,0.16)" />
                              <ellipse cx="160" cy="105" rx="72" ry="28" fill="none" stroke="rgba(0,128,128,0.20)" />
                              <ellipse cx="160" cy="105" rx="72" ry="52" fill="none" stroke="rgba(0,128,128,0.12)" />
                              <ellipse cx="160" cy="105" rx="28" ry="72" fill="none" stroke="rgba(0,128,128,0.16)" />
                              <line x1="88" y1="105" x2="232" y2="105" stroke="rgba(0,128,128,0.12)" />
                              {[[130,70],[160,58],[190,72],[210,100],[196,138],[160,152],[124,136],[108,100],[145,92],[178,92],[160,118],[145,126],[176,126]].map(([cx,cy],p) => (
                                <circle key={p} cx={cx} cy={cy} r={p % 3 === 0 ? 2.2 : 1.5} fill="url(#globeFadeAi)" opacity={0.8 - (p % 4) * 0.08} />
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
                            <span key={pin.label} className="absolute inline-flex items-center gap-1.5 rounded-full border border-[#cfe0dc] bg-white/95 px-2.5 py-1 text-[11px] text-ink shadow-sm" style={{ ...pin.style, animation: (!reduceMotion && seen) ? `engPinFloat 4s ease-in-out infinite ${pin.delay}` : 'none' }}>
                              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                              {pin.label}
                            </span>
                          ))}
                        </div>
                      )}

                      {idx === 2 && (
                        <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                          <svg viewBox="0 0 240 150" className="h-[170px] w-[240px]">
                            {Array.from({ length: 25 }).map((_, tick) => {
                              const angle = -180 + (tick * 180) / 24;
                              const rad = (angle * Math.PI) / 180;
                              const cx = 120; const cy = 110; const inner = 58; const outer = tick % 2 === 0 ? 78 : 70;
                              const x1 = cx + inner * Math.cos(rad); const y1 = cy + inner * Math.sin(rad);
                              const x2 = cx + outer * Math.cos(rad); const y2 = cy + outer * Math.sin(rad);
                              const active = tick >= 14;
                              return <line key={tick} x1={x1} y1={y1} x2={x2} y2={y2} stroke={active ? '#0F8277' : 'rgba(23,59,56,0.22)'} strokeWidth={active ? 2.2 : 1.4} strokeLinecap="round" />;
                            })}
                            <path d="M44 110 A 76 76 0 0 1 196 110" fill="none" stroke="rgba(23,59,56,0.10)" strokeWidth="8" strokeLinecap="round" />
                            <path d="M44 110 A 76 76 0 0 1 196 110" fill="none" stroke="rgba(0,128,128,0.35)" strokeWidth="8" strokeLinecap="round" strokeDasharray="170 240" />
                            <g style={{ transformOrigin: '120px 110px', transform: (!reduceMotion && seen) ? undefined : 'rotate(-18deg)', animation: (!reduceMotion && seen) ? 'engNeedleSweep 6s ease-in-out infinite alternate' : 'none' }}>
                              <line x1="120" y1="110" x2="178" y2="110" stroke="#0F8277" strokeWidth="2.5" strokeLinecap="round" />
                              <circle cx="120" cy="110" r="5" fill="#0F8277" />
                            </g>
                            <circle cx="176" cy="82" r="5" fill="#0F8277" />
                            <circle cx="176" cy="82" r="9" fill="rgba(0,128,128,0.12)" />
                          </svg>
                          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center rounded-full border border-[#cfe0dc] bg-white/95 px-3 py-1 text-[11px] text-ink shadow-sm">Outcome</span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col pl-2">
                      <h3 className="mt-5 pb-2 font-heading text-[20px] font-semibold leading-[1.25] tracking-[-0.01em] text-ink">{model.name}</h3>
                      <p className="mt-2 text-[14px] leading-[1.6] text-muted">{model.bestFor}</p>

                      <ul className="mt-[18px] grid gap-[10px]">
                        {model.features.slice(0, 3).map((feat) => (
                          <li key={feat} className="flex items-start gap-[10px] text-[14px] leading-6 text-[#445552]">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true">
                              <path d="M20 6 9 17l-5-5" />
                            </svg>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto pt-5">
                        <button
                          onClick={(e) => { e.stopPropagation(); onBookCall(); }}
                          className="group/btn inline-flex w-full items-center justify-between px-1 py-[13px] text-[14px] font-semibold text-accent transition-colors duration-200 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                        >
                          <span>{model.ctaText}</span>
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
      </section>

      {/* =========================================================================
          06 ? SELECTED AUTOMATION WORK (home-style case studies)
          ========================================================================= */}
      <section id="case-studies" className="scroll-mt-24 border-b border-line bg-white py-16 lg:py-24">
        <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="max-w-[760px]">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">SELECTED AUTOMATION WORK</p>
            <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.12] tracking-[-1.2px] text-ink md:text-[42px]">
              Turning Repetitive Work Into Reliable Systems
            </h2>
            <p className="mt-4 max-w-[680px] text-[15px] leading-7 text-muted md:text-[16px]">
              The goal isn't simply to add AI. It's to remove unnecessary manual work while keeping people, data, and business decisions in the right places.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-6 lg:mt-12">
            {caseStudies.map((cs, index) => {
              const span =
                index === 0
                  ? 'md:col-span-2 lg:col-span-4'
                  : index === 1
                    ? 'md:col-span-1 lg:col-span-2'
                    : 'md:col-span-1 lg:col-span-3';
              const minH = index === 0 ? 'min-h-[390px]' : index === 1 ? 'min-h-[390px]' : 'min-h-[360px]';
              return (
                <article
                  key={cs.id}
                  onClick={() => onNavigate('case-studies')}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      onNavigate('case-studies');
                    }
                  }}
                  role="link"
                  tabIndex={0}
                  aria-label={`Open ${cs.title}`}
                  className={`group relative isolate flex ${minH} cursor-pointer flex-col overflow-hidden rounded-[8px] border border-line bg-[#1e302d] ${span} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2`}
                >
                  <img
                    src={cs.image}
                    alt={cs.title}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 z-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
                  />
                  <div aria-hidden="true" className="absolute inset-0 z-[1] bg-gradient-to-t from-[#111b1a]/95 via-[#111b1a]/40 to-[#111b1a]/10" />
                  <div className="relative z-10 mt-auto p-6 sm:p-8">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/72">{cs.client}</p>
                    <h3 className={`mt-3 max-w-[560px] font-heading font-semibold leading-tight tracking-[-0.8px] text-white ${index === 0 ? 'text-[26px] sm:text-[30px]' : 'text-[22px] sm:text-[24px]'}`}>
                      {cs.title.replace(/^CASE STUDY\s*\d+:\s*/i, '')}
                    </h3>
                    <p className={`mt-3 text-sm leading-6 text-white/88 ${index === 0 ? 'max-w-[560px]' : 'max-w-[46ch]'}`}>
                      {cs.whatChanges}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="faq" className="border-b border-line bg-ivory py-16 lg:py-24">
        <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div className="max-w-[520px]">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">FAQ</p>
              <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.12] tracking-[-1.2px] text-ink md:text-[42px]">
                Practical Answers Before You Start
              </h2>
              <p className="mt-4 max-w-[440px] text-[15px] leading-7 text-muted md:text-[16px]">
                Straightforward guidance regarding system compatibility, guardrails, security boundaries, and operational measurement.
              </p>
              <button onClick={onBookCall} className="mt-8 inline-flex items-center gap-2 rounded-[8px] bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#006969]">
                Talk to Us
                <Icon name="arrow" className="h-4 w-4 -rotate-45" />
              </button>
            </div>

            <div className="divide-y divide-[#e7e3dc] border-y border-[#e7e3dc]">
              {faqList.slice(0, 5).map((item, idx) => {
                const isOpen = !!openFaq[idx];
                return (
                  <div key={idx} className="bg-transparent">
                    <button
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left"
                    >
                      <span className="font-heading text-[18px] font-semibold leading-[1.35] tracking-[-0.3px] text-[#1f3a37] md:text-[20px]">
                        {item.q}
                      </span>
                      <span className={`shrink-0 text-accent transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
                        <Icon name="chevron-down" className="h-5 w-5" />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="pb-6 pr-10 text-[15px] leading-7 text-muted">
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

      <section id="contact" className="relative isolate scroll-mt-20 overflow-hidden border-t border-white/10 bg-[#303635] py-20 text-white lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-72 -left-60 -z-10 h-[700px] w-[700px] rounded-full border-[70px] border-white/5 before:absolute before:inset-10 before:rounded-full before:border before:border-white/10" />
        <div className="mx-auto grid w-full max-w-[1720px] items-start gap-12 px-6 lg:grid-cols-[1fr_0.85fr] lg:gap-24 lg:px-[5.7vw]">
          <div>
            <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7ed9cb]">
              <span className="inline-block h-[3px] w-6 rounded-full bg-[#7ed9cb]" />
              READY TO AUTOMATE?
            </p>
            <h2 className="mt-5 max-w-[620px] font-heading text-[34px] font-bold leading-[1.16] tracking-[-1.2px] text-white md:text-[42px]">
              Turn Manual Work Into <span className="text-[#7ed9cb]">Systems That Run Smarter</span>
            </h2>
            <p className="mt-6 max-w-[520px] text-[15px] leading-7 text-white/75 md:text-[16px]">
              If your team is spending too much time copying data, chasing approvals, answering repetitive questions, or searching through documents, let's identify what can be automated safely and build it into your existing workflow.
            </p>

            <button onClick={onBookCall} className="btn-shine mt-8 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[8px] bg-[#2ea88d] px-6 text-sm font-semibold text-white transition hover:bg-[#28987f]">
              Start a Conversation
              <Icon name="arrow" className="h-4 w-4 -rotate-45" />
            </button>

            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#c9b99e] pt-6 sm:max-w-[560px]">
              <div className="flex items-center gap-3 text-sm text-white/80">
                <Icon name="check-circle" className="h-4 w-4 text-[#7ed9cb]" />
                <span>Zero model retraining on private data</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/80">
                <Icon name="check-circle" className="h-4 w-4 text-[#7ed9cb]" />
                <span>Human-in-the-loop fallback safeguards</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/80">
                <Icon name="check-circle" className="h-4 w-4 text-[#7ed9cb]" />
                <span>Connected directly to existing software</span>
              </div>
            </div>
          </div>

          <form className="min-w-0 scroll-mt-28 rounded-[10px] border border-[#e2cfb1] bg-[#f7f3ea] p-6 text-ink shadow-[0_16px_40px_-20px_#61482530] md:p-8" onSubmit={(e) => e.preventDefault()}>
            <p className="text-xs font-semibold tracking-widest text-accent">LET'S FIND YOUR NEXT MOVE</p>
            <h3 className="mt-3 font-heading text-2xl font-semibold tracking-[-0.7px]">Book a Strategy and Audit Call</h3>
            <p className="mt-3 text-sm text-muted">A focused conversation. No obligation.</p>
            <div className="mt-7 grid gap-4">
              <label className="block text-sm font-medium text-ink">Your name
                <input name="name" autoComplete="name" placeholder="Alex Morgan" className="mt-2 w-full rounded-[8px] border border-[#d5d0c7] bg-white px-4 py-3.5 text-sm text-ink outline-none transition placeholder:text-muted/60 focus:border-accent focus:ring-2 focus:ring-accent/20" />
              </label>
              <label className="block text-sm font-medium text-ink">Work email
                <input name="email" type="email" autoComplete="email" placeholder="alex@company.com" className="mt-2 w-full rounded-[8px] border border-[#d5d0c7] bg-white px-4 py-3.5 text-sm text-ink outline-none transition placeholder:text-muted/60 focus:border-accent focus:ring-2 focus:ring-accent/20" />
              </label>
              <label className="block text-sm font-medium text-ink">What do you want to automate?
                <select name="priority" className="mt-2 w-full rounded-[8px] border border-[#d5d0c7] bg-white px-4 py-3.5 text-sm text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20">
                  <option>Workflow & approvals</option>
                  <option>AI support & lead routing</option>
                  <option>Document & data processing</option>
                  <option>Reporting & alerts</option>
                  <option>Not sure yet</option>
                </select>
              </label>
              <button type="submit" className="btn-shine mt-2 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#2ea88d] px-6 text-sm font-semibold text-white transition hover:bg-[#28987f]">
                Book your strategy call
                <Icon name="arrow" className="h-4 w-4 -rotate-45" />
              </button>
              <p className="text-xs text-muted">We?ll reply within one business day. No spam.</p>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
