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

  // Client Testimonials Carousel State
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const testimonials = [
    {
      name: 'David Chen',
      role: 'Director of Operations, Vanguard Freight',
      category: 'WORKFLOW ORCHESTRATION',
      heading: 'Manual dispatch handoffs turned into instant pipelines',
      quote:
        'Our dispatch handoffs used to require four phone calls and three spreadsheets. Now the entire approval and notification pipeline triggers and updates in under two seconds.',
      outcome: '82% faster approvals Â· 14 hrs/wk saved per manager',
      image: `${import.meta.env.BASE_URL}images/client-daniel-brooks.png`,
      imageAlt: 'David Chen, Director of Operations',
    },
    {
      name: 'Sarah Jenkins',
      role: 'VP of Customer Success, SaaSFlow',
      category: 'AI SUPPORT & ROUTING',
      heading: 'Instant answers and qualified demos without extra headcount',
      quote:
        'The AI assistant handles routine product questions instantly and books qualified demos directly onto our account executives’ calendars without dropping leads.',
      outcome: '<15s first response Â· 3.4x qualified demos',
      image: `${import.meta.env.BASE_URL}images/young-employee-enjoying-sunny-day.jpg`,
      imageAlt: 'Sarah Jenkins, VP of Customer Success',
    },
    {
      name: 'Marcus Thorne',
      role: 'Head of Claims Operations, Meridian',
      category: 'DOCUMENT AI',
      heading: 'Messy PDFs and forms processed accurately at scale',
      quote:
        'Legacy OCR failed us constantly on skewed scans. The new pipeline extracts complex claim forms reliably and routes edge cases straight to human review.',
      outcome: '99.2% extraction accuracy Â· 420+ hrs/mo saved',
      image: `${import.meta.env.BASE_URL}images/side-view-man-reading-book.jpg`,
      imageAlt: 'Marcus Thorne, Head of Claims Operations',
    },
  ];
  const testimonialSideCards = [
    { id: 'left-outer', side: 'left', size: 'small', offset: 1 },
    { id: 'left-inner', side: 'left', size: 'large', offset: 2 },
    { id: 'right-inner', side: 'right', size: 'large', offset: 1 },
    { id: 'right-outer', side: 'right', size: 'small', offset: 2 },
  ] as const;
  const activeTestimonialItem = testimonials[activeTestimonial];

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
  const [whyGaugeStep, setWhyGaugeStep] = useState(0);
  const [whyGaugePaused, setWhyGaugePaused] = useState(false);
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
  useEffect(() => {
    if (!whySeen || whyGaugePaused) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const id = window.setInterval(() => setWhyGaugeStep((s) => (s + 1) % 6), 2200);
    return () => window.clearInterval(id);
  }, [whySeen, whyGaugePaused]);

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
        'Workflow Audit â†’ Opportunity Mapping â†’ Prioritization â†’ Automation Roadmap',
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
      typicalFlow: 'Architecture â†’ Build â†’ Integrate â†’ Test â†’ Launch',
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
      typicalFlow: 'Monitor â†’ Optimize â†’ Expand â†’ Measure â†’ Improve',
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

  const AccentLastTwo = ({ text }: { text: string }) => {
    const words = text.trim().split(/\s+/);
    const lead = words.slice(0, -2).join(' ');
    const tail = words.slice(-2).join(' ');
    return <>{lead}{lead ? ' ' : ''}<span className="text-[#0A8F84]">{tail}</span></>;
  };

  return (
    <div className="bg-canvas text-ink">
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#06241F] text-white pt-[96px] pb-10 lg:h-[100svh] lg:min-h-[640px] lg:max-h-[820px] lg:pt-[96px] lg:pb-10">
        {/* Background gradient matching the Tech & Engineering dark emerald palette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_75%_65%_at_18%_28%,rgba(22,86,72,0.55)_0%,rgba(6,36,31,0)_70%),linear-gradient(125deg,#0C312A_0%,#082620_48%,#051A17_100%)]"
        />

        {/* Right-side robot visual blended seamlessly into dark emerald */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[58%] overflow-hidden lg:block"
          style={{
            WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.35) 18%, rgba(0,0,0,0.85) 36%, #000 54%)',
            maskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.35) 18%, rgba(0,0,0,0.85) 36%, #000 54%)',
          }}
        >
          <img
            src={`${import.meta.env.BASE_URL}images/ai-auto-banner-iamge.png`}
            alt="AI automation robot hand flow"
            className="h-full w-full object-cover object-right-bottom"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,36,31,0.35)_0%,rgba(6,36,31,0)_18%,rgba(6,36,31,0)_82%,rgba(5,26,23,0.45)_100%)]"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="max-w-[680px]">
            <p className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-sand">
              <span aria-hidden="true" className="inline-block h-[2px] w-6 rounded-full bg-sand" />
              AI AUTOMATION &amp; INTELLIGENT SOLUTIONS
            </p>

            <h1 className="mt-5 font-heading text-[34px] font-medium leading-[1.18] tracking-[-0.025em] text-white sm:text-[42px] lg:text-[46px] xl:text-[50px]">
              <span className="block lg:whitespace-nowrap">Build Intelligent Systems</span>
              <span className="block lg:whitespace-nowrap">
                That{' '}
                <span
                  className="font-normal italic tracking-[-0.01em] text-[#F7EAD2]"
                  style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                >
                  Connect
                </span>{' '}
                Your Data,
              </span>
              <span className="block lg:whitespace-nowrap">Your Tools, and Your Team</span>
            </h1>

            <p className="mt-6 max-w-[560px] text-[16px] font-normal leading-[1.75] text-[#C5DBD6] sm:text-[17px]">
              Custom assistants, predictive tools, and automated workflows that reduce errors and speed up decisions across your business.
            </p>

            <div className="mt-9">
              <button
                onClick={onBookCall}
                className="inline-flex min-h-[52px] items-center justify-center rounded-[8px] bg-sand px-8 py-3.5 text-[15px] font-semibold text-[#082523] shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand focus-visible:ring-offset-2 focus-visible:ring-offset-[#06241F]"
              >
                Start a Conversation
              </button>
            </div>
          </div>

          {/* Mobile robot image stacked cleanly below copy */}
          <div className="relative mt-10 overflow-hidden rounded-2xl border border-white/10 shadow-[0_24px_50px_rgba(0,0,0,0.4)] lg:hidden">
            <img
              src={`${import.meta.env.BASE_URL}images/ai-auto-banner-iamge.png`}
              alt="AI automation robot hand flow"
              className="aspect-[16/10] w-full object-cover object-right-bottom"
            />
          </div>
        </div>
      </section>

      {/* =========================================================
          02. WHERE THE FRICTION STARTS
         ========================================================= */}
      <section id="manual-work-friction" className="relative overflow-hidden bg-[#F4F9F9] py-16 lg:py-24 scroll-mt-20">
        <div ref={frictionRef} className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="max-w-[680px]">
            <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#0A8F84]">
              <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-[#0A8F84]" />
              WHERE THE FRICTION STARTS
            </p>
            <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.14] tracking-[-0.02em] text-[#12383A] md:text-[42px]">
              <AccentLastTwo text="Where Manual Workflows Need Automation" />
            </h2>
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
                    className="relative flex min-h-[360px] flex-col overflow-hidden rounded-[8px] p-8 transition-[transform,box-shadow] duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_18px_40px_rgba(18,56,58,0.10)]"
                    style={{ backgroundColor: point.cardBg }}
                  >
                    {point.decor && (
                      <div aria-hidden="true" className="pointer-events-none absolute -bottom-10 -right-8 h-40 w-40 rounded-full bg-[#0EA89A]/35" />
                    )}
                    <div className="relative z-[1] flex h-full flex-col">
                      <div style={{ color: point.iconColor }}>
                        <Icon name={point.icon} className="h-12 w-12" />
                      </div>
                      <div className="mt-auto pt-10">
                        <h3 className="text-[20px] font-semibold leading-[1.35] tracking-[-0.01em]" style={{ color: point.titleColor }}>
                          {point.title}
                        </h3>
                        <p className="mt-4 max-w-[340px] text-[15px] leading-[1.7]" style={{ color: point.textColor }}>
                          {point.text}
                        </p>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          03. WHAT WE AUTOMATE (BENTO GRID MATCHING TECH & ENG)
         ========================================================= */}
      <section id="automation-services" className="ai-bento scroll-mt-20">
        <style>{`
.ai-bento{--bg:#FDFBF6;--ink:#123A36;--font-body:'Manrope',system-ui,-apple-system,'Segoe UI',sans-serif;background:var(--bg);color:var(--ink);font-family:var(--font-body)}
.ai-bento *,.ai-bento *::before,.ai-bento *::after{box-sizing:border-box}
.ai-bento .wrap{max-width:1720px;margin:0 auto;padding-block:56px 72px;padding-left:max(24px,env(safe-area-inset-left,0px));padding-right:max(24px,env(safe-area-inset-right,0px))}
@media (min-width:1024px){.ai-bento .wrap{padding-left:5.7vw;padding-right:5.7vw}}
.ai-bento .grid{display:grid;gap:14px;grid-template-columns:1fr}
@media (min-width:640px){.ai-bento .grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (min-width:1024px){
  .ai-bento .grid{grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(8,minmax(124px,auto));grid-template-areas:"a b c" "a b c" "a b c" "a f c" "d f c" "d f e" "d f e" "d f e"}
  .ai-bento .c-a{grid-area:a}.ai-bento .c-b{grid-area:b}.ai-bento .c-c{grid-area:c}.ai-bento .c-d{grid-area:d}.ai-bento .c-f{grid-area:f}.ai-bento .c-e{grid-area:e}
}
.ai-bento .card{position:relative;display:flex;flex-direction:column;min-width:0;min-height:420px;padding:0;overflow:hidden;background:#071314;color:#F4FAF8;border:0;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08),inset 0 -90px 120px -70px rgba(0,0,0,.45),0 18px 40px -28px rgba(10,24,22,.45);transition:transform .4s cubic-bezier(.2,.7,.2,1),box-shadow .4s}
@media (min-width:1024px){.ai-bento .card{min-height:0}}
.ai-bento .card:hover{transform:translateY(-4px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.10),inset 0 -110px 140px -70px rgba(0,0,0,.52),0 26px 55px -30px rgba(10,24,22,.55)}
.ai-bento .card img,.ai-bento .card video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0;transition:transform .6s cubic-bezier(.2,.7,.2,1)}
.ai-bento .card:hover img,.ai-bento .card:hover video{transform:scale(1.03)}
.ai-bento .card .shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,20,18,.62) 0%,rgba(6,20,18,.22) 38%,rgba(6,20,18,.78) 100%);z-index:1}
.ai-bento .card .content{position:relative;z-index:2;display:flex;flex-direction:column;gap:12px;padding:28px;flex:1;min-height:0;justify-content:flex-start}
.ai-bento .card h3{margin:0;font:600 clamp(20px,1.5vw,24px)/1.25 var(--font-body);letter-spacing:-.015em;color:#F4FAF8}
.ai-bento .card p{margin:0;margin-top:auto;font-size:15px;line-height:24px;font-weight:400;color:rgba(244,250,248,.88);max-width:28em}
        `}</style>
        <div className="wrap">
          <div className="mb-12 max-w-[680px]">
            <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#0A8F84]">
              <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-[#0A8F84]" />
              AI AUTOMATION SERVICES
            </p>
            <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.14] tracking-[-0.02em] text-[#12383A] md:text-[42px]">
              <AccentLastTwo text="Intelligent Systems That Eliminate Manual Work" />
            </h2>
          </div>

          <div className="grid" aria-label="AI automation services">
              {[
                { area: 'c-a', title: (<>End-to-End Workflow &amp;<br />Process Automation</>), alt: 'End-to-End Workflow & Process Automation', desc: 'Connect approvals, handoffs, and routine tasks so work moves automatically across your tools.', type: 'image' as const, src: `${import.meta.env.BASE_URL}images/${encodeURIComponent('Digital workflow management using innovative technology to create processes_.jpg')}` },
                { area: 'c-b', title: (<>AI Agents, Chatbots &amp;<br />Support Assistants</>), alt: 'AI Agents, Chatbots & Support Assistants', desc: 'Deploy assistants that answer questions, qualify leads, and route requests 24/7.', type: 'video' as const, src: `${import.meta.env.BASE_URL}images/run3o0.mp4`, videoPos: 'center 18%' },
                { area: 'c-c', title: (<>CRM, Sales &amp;<br />Operations Automation</>), alt: 'CRM, Sales & Operations Automation', desc: 'Sync leads, follow-ups, and pipeline updates so your CRM stays accurate without manual entry.', type: 'image' as const, src: `${import.meta.env.BASE_URL}images/${encodeURIComponent('5 Signs Your Business Processes Are Too Manual _ Capsitech.jpg')}` },
                { area: 'c-d', title: (<>Intelligent Document &amp;<br />Data Processing</>), alt: 'Intelligent Document & Data Processing', desc: 'Extract and validate data from documents and push clean records into your systems.', type: 'image' as const, src: `${import.meta.env.BASE_URL}images/${encodeURIComponent('Upload Content_ Let AI Build Your Quiz Funnel_.jpg')}` },
                { area: 'c-f', title: (<>AI Knowledge Search &amp;<br />Internal Copilots</>), alt: 'AI Knowledge Search & Internal Copilots', desc: 'Give teams instant answers from SOPs, docs, and knowledge bases.', type: 'image' as const, src: `${import.meta.env.BASE_URL}images/automate/knowledge-search.jpg` },
                { area: 'c-e', title: (<>Automated Reporting &amp;<br />Smart Decision Alerts</>), alt: 'Automated Reporting & Smart Decision Alerts', desc: 'Get real-time reports and alerts when key metrics need attention.', type: 'image' as const, src: `${import.meta.env.BASE_URL}images/automate/smart-alerts.jpg` },
              ].map((item) => (
                <article key={item.alt} className={`card ${item.area}`}>
                  {item.type === 'video' ? (
                    <video
                      className="absolute inset-0 z-0 h-full w-full object-cover"
                      style={{ objectPosition: item.videoPos || 'center center' }}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label={item.alt}
                    >
                      <source src={item.src} type="video/mp4" />
                    </video>
                  ) : (
                    <img src={item.src} alt={item.alt} loading="lazy" />
                  )}
                  <div className="shade" aria-hidden="true" />
                  <div className="content">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </article>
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
          05 — HOW WE WORK (MATCHING TECH & ENG LAYOUT WITH 1-LINE SUMMARY)
          ========================================================================= */}
      <section
        className="how-we-work-ai relative overflow-hidden bg-[#06403f] py-16 lg:py-20 text-[#eef2ff]"
        style={{
          backgroundImage: 'radial-gradient(circle at 85% 70%, rgba(18, 148, 138, 0.4), transparent 55%)',
        }}
      >
        <style>{`
.how-we-work-ai .body{display:grid;grid-template-columns:.85fr 1.15fr;gap:40px;align-items:stretch}
.how-we-work-ai .how-list{list-style:none;display:flex;flex-direction:column;justify-content:space-between;gap:20px;padding:0;margin:0;height:100%}
.how-we-work-ai .how-item{display:flex;gap:16px;font-size:clamp(18px,1.6vw,23px);font-weight:600;line-height:1.4;color:#ffffff;opacity:0;transform:translateY(16px)}
.how-we-work-ai .art{position:relative;width:100%;height:100%;min-height:460px;justify-self:start;margin-left:-12px}
.how-we-work-ai .cut{position:absolute;overflow:hidden;border:1px solid #12e6c844}
.how-we-work-ai .cut img{position:absolute;object-fit:cover;object-position:50% 55%;max-width:none;filter:hue-rotate(-36deg) saturate(0.9) contrast(1.05)}
.how-we-work-ai .back{left:18%;top:0;width:82%;height:74%}.how-we-work-ai .back img{left:-21.95%;top:0;width:121.95%;height:135.14%;filter:hue-rotate(-36deg) saturate(0.9) contrast(1.05) brightness(.55)}
.how-we-work-ai .front{left:0;top:18%;width:84%;height:82%;box-shadow:0 0 0 8px #06403f}.how-we-work-ai .front img{left:0;top:-21.95%;width:119.05%;height:121.95%}
@keyframes howUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
.how-we-work-ai .how-item.is-visible{animation:howUp .6s var(--d) both}
@media(max-width:860px){.how-we-work-ai .body{grid-template-columns:1fr;gap:28px}.how-we-work-ai .art{width:100%;height:auto;aspect-ratio:1.3;min-height:0;margin-left:0}}
@media(prefers-reduced-motion:reduce){.how-we-work-ai .how-item{opacity:1;transform:none;animation:none !important}}
        `}</style>
        <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]" ref={howRef}>
          <div className="mb-12 max-w-[680px]">
            <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#7FE3D6]">
              <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-[#12E6C8]" />
              HOW WE WORK
            </p>
            <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.14] tracking-[-0.02em] text-white md:text-[42px]">
              From Workflow Audit to Safe, Production-Ready Automation
            </h2>
          </div>

          <div className="body">
            <ul className="how-list" aria-label="AI automation delivery stages">
              {workStages.map((stage, index) => {
                const stageIcons = ['compass', 'shield', 'code', 'check-circle'] as const;
                return (
                  <li
                    key={stage.number}
                    className={`how-item group items-start py-2 transition-opacity${howSeen ? ' is-visible' : ''}`}
                    style={{ ['--d' as string]: `${index * 0.12}s` }}
                  >
                    <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] bg-[#12e6c8]/12 text-[#7ff5e3] transition-colors group-hover:bg-[#12e6c8]/22">
                      <Icon name={stageIcons[index] || 'code'} className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-heading text-[20px] font-semibold leading-[1.3] text-white sm:text-[22px]">
                        {toTitleCase(stage.title.replace(/^\d+\s*[—–-]+\s*/, ''))}
                      </p>
                      <p className="mt-2 max-w-[560px] text-[13px] font-normal leading-6 text-[#D4E7E4] sm:text-[14px]">
                        {stage.subtitle}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="art">
              <div className="cut back">
                <img src={`${import.meta.env.BASE_URL}images/ai-how-we-work.jpg`} alt="" />
              </div>
              <div className="cut front">
                <img src={`${import.meta.env.BASE_URL}images/ai-how-we-work.jpg`} alt="Hand holding a glowing holographic automation interface" />
              </div>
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

          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
            {caseStudies.map((cs, index) => {
              const spanClass =
                index === 0
                  ? 'md:col-span-2 lg:col-span-4 min-h-[390px]'
                  : index === 1
                    ? 'md:col-span-2 lg:col-span-2 min-h-[390px]'
                    : 'md:col-span-1 lg:col-span-3 min-h-[330px]';
              const titleClass =
                index === 0
                  ? 'text-[26px] sm:text-[30px] tracking-[-0.8px]'
                  : index === 1
                    ? 'text-[23px] tracking-[-0.6px]'
                    : 'text-[22px] tracking-[-0.6px]';
              const padClass = index === 0 ? 'p-6 sm:p-8' : 'p-6 sm:p-7';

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
                  aria-label={`Open ${cs.title} case study`}
                  className={`group relative isolate flex cursor-pointer flex-col overflow-hidden rounded-[8px] border border-line bg-[#1e302d] ${spanClass} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2`}
                >
                  <img
                    src={cs.image}
                    alt={cs.title}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 z-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
                  />
                  <div aria-hidden="true" className="absolute inset-0 z-[1] bg-gradient-to-t from-[#111b1a]/95 via-[#111b1a]/40 to-[#111b1a]/10" />
                  <div className={`relative z-10 mt-auto ${padClass}`}>
                    <h3 className={`font-heading font-semibold leading-tight text-white ${titleClass}`}>
                      {cs.client} — {cs.title.replace(/^CASE STUDY\s*\d+:\s*/i, '')}
                    </h3>
                    <p className={`mt-3 line-clamp-2 text-sm leading-6 text-white/90 ${index === 0 ? 'max-w-[520px]' : 'max-w-[52ch]'}`}>
                      {cs.whatChanges}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          07. CLIENT TESTIMONIALS (EXACT HOME PAGE CARD SIZE & UI)
         ========================================================= */}
      <section className="scroll-mt-24 overflow-hidden bg-[#eaf2ed] px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
        <div className="relative z-10 mx-auto mb-8 max-w-[960px] text-center sm:mb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            CLIENT STORIES
          </p>
          <h2 className="mt-3 font-heading text-[34px] font-bold leading-[1.16] tracking-[-1.2px] text-ink md:text-[42px]">
            Real automation outcomes, built together.
          </h2>
        </div>

        <div className="relative mx-auto flex max-w-[1400px] items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute left-[6%] right-[6%] top-1/2 z-0 hidden h-5 -translate-y-1/2 rounded-full bg-white shadow-sm min-[1440px]:block"
          />
          {testimonialSideCards.map((card) => (
            <div
              key={card.id}
              aria-hidden="true"
              className={`absolute top-1/2 z-10 hidden -translate-y-1/2 overflow-hidden border-[9px] border-white bg-white shadow-[0_16px_38px_rgba(35,38,38,0.14)] min-[1440px]:block ${
                card.side === 'left'
                  ? card.size === 'small'
                    ? 'left-[1.2%] h-[40%] w-[6.1%] rounded-[8px]'
                    : 'left-[8.1%] h-[66%] w-[8.1%] rounded-[8px]'
                  : card.size === 'small'
                    ? 'right-[1.2%] h-[40%] w-[6.1%] rounded-[8px]'
                    : 'right-[8.1%] h-[66%] w-[8.1%] rounded-[8px]'
              }`}
            >
              <img
                src={testimonials[(activeTestimonial + card.offset) % testimonials.length].image}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
            </div>
          ))}

          <article className="relative z-20 grid w-full max-w-[900px] overflow-hidden rounded-[8px] bg-white p-3 shadow-[0_24px_70px_rgba(35,38,38,0.14)] sm:p-4 lg:min-h-[440px] lg:grid-cols-[0.92fr_1.08fr] lg:gap-2">
            <div className="flex flex-col px-5 py-6 sm:px-8 sm:py-8 lg:px-7 lg:py-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.17em] text-accent">
                {activeTestimonialItem.category}
              </p>
              <h3 className="mt-3 max-w-[380px] font-heading text-[27px] font-semibold leading-[1.12] tracking-[-1.2px] text-[#12243a] sm:text-[32px] lg:text-[32px]">
                {activeTestimonialItem.heading}
              </h3>
              <blockquote className="mt-5 max-w-[410px] font-sans text-[18px] leading-[1.6] text-[#172a42] sm:mt-6 sm:text-[19px] lg:text-[20px]">
                &ldquo;{activeTestimonialItem.quote}&rdquo;
              </blockquote>

              <footer className="mt-5 flex flex-wrap gap-2 sm:mt-auto sm:pt-5">
                <span className="rounded-md bg-[#f0f2f3] px-3 py-1.5 text-xs font-semibold text-[#27384b]">
                  {activeTestimonialItem.name}
                </span>
                <span className="rounded-md bg-[#f0f2f3] px-3 py-1.5 text-xs text-[#52606d]">
                  {activeTestimonialItem.role}
                </span>
              </footer>

              <div className="mt-4 flex items-center justify-between border-t border-[#edf0f2] pt-3">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                  Client story
                </span>
                <div className="flex items-center gap-2" role="group" aria-label="Client story navigation">
                  <span className="mr-1 font-mono text-xs font-medium text-muted" aria-live="polite">
                    0{activeTestimonial + 1} / 0{testimonials.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Previous client story"
                    onClick={() => setActiveTestimonial((index) => (index - 1 + testimonials.length) % testimonials.length)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#14263a] text-white transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4"
                  >
                    <Icon name="chevron-right" className="rotate-180" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next client story"
                    onClick={() => setActiveTestimonial((index) => (index + 1) % testimonials.length)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#14263a] text-white transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4"
                  >
                    <Icon name="chevron-right" />
                  </button>
                </div>
              </div>
            </div>

            <div className="relative min-h-[300px] overflow-hidden rounded-[8px] bg-sage sm:min-h-[390px] lg:min-h-[408px]">
              <img
                src={activeTestimonialItem.image}
                alt={activeTestimonialItem.imageAlt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-5 pb-5 pt-16 sm:px-7 sm:pb-7">
                <p className="font-heading text-lg font-semibold text-white sm:text-xl">
                  {activeTestimonialItem.name}
                </p>
                <p className="mt-1 text-sm text-white/85">{activeTestimonialItem.role}</p>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* =========================================================
          08. WHY CHOOSE US (BELOW TESTIMONIALS)
         ========================================================= */}
      <section id="engagement-models" className="relative isolate overflow-hidden border-t border-[#E6E5DF] bg-[#F8F7F3] py-14 text-[#0F2E2B] lg:py-16 scroll-mt-24">
        <div ref={whyRef} className="relative mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          {(() => {
            const heading = 'Why Teams Choose Our AI Automation Services';
            const headingWords = heading.split(' ');
            const gaugeStages = [
              { label: 'DISCOVERY', short: 'Discovery', angle: -75, detail: 'We find where AI will save time or money first.' },
              { label: 'DATA', short: 'Data', angle: -45, detail: 'Your data cleaned and organized so models can use it.' },
              { label: 'MODEL', short: 'Model', angle: -15, detail: 'The right approach for each task, built or selected for you.' },
              { label: 'INTEGRATION', short: 'Integration', angle: 15, detail: 'AI connected to your CRM, ERP, and daily tools.' },
              { label: 'DEPLOYMENT', short: 'Deployment', angle: 45, detail: 'Secure rollout with testing before it reaches users.' },
              { label: 'MONITORING', short: 'Monitoring', angle: 75, detail: 'Ongoing checks on accuracy, cost, and performance.' },
            ];
            const stackItems = [
              'LLM integration',
              'Chatbots & assistants',
              'Document processing',
              'Workflow automation',
              'Predictive analytics',
              'API & CRM integration',
            ];

            const polarToCartesian = (cx: number, cy: number, r: number, angleDeg: number) => {
              const rad = ((angleDeg - 90) * Math.PI) / 180;
              return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
            };
            const arcSegmentPath = (cx: number, cy: number, rIn: number, rOut: number, startDeg: number, endDeg: number) => {
              const p1 = polarToCartesian(cx, cy, rOut, startDeg);
              const p2 = polarToCartesian(cx, cy, rOut, endDeg);
              const p3 = polarToCartesian(cx, cy, rIn, endDeg);
              const p4 = polarToCartesian(cx, cy, rIn, startDeg);
              return `M ${p1.x} ${p1.y} A ${rOut} ${rOut} 0 0 1 ${p2.x} ${p2.y} L ${p3.x} ${p3.y} A ${rIn} ${rIn} 0 0 0 ${p4.x} ${p4.y} Z`;
            };
            const activeNeedleAngle = gaugeStages[whyGaugeStep].angle;

            const handleTiltMove = (e: React.MouseEvent<HTMLElement>) => {
              if (reduceMotion) return;
              const el = e.currentTarget;
              const r = el.getBoundingClientRect();
              const x = (e.clientX - r.left) / r.width;
              const y = (e.clientY - r.top) / r.height;
              const rx = (0.5 - y) * 4;
              const ry = (x - 0.5) * 5;
              el.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
              el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
              el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
            };
            const handleTiltLeave = (e: React.MouseEvent<HTMLElement>) => {
              const el = e.currentTarget;
              el.style.transform = '';
              el.style.removeProperty('--mx');
              el.style.removeProperty('--my');
            };

            const baseCard: React.CSSProperties = {
              borderRadius: 12, padding: '22px 24px', border: '1px solid transparent',
              boxShadow: '0 8px 24px rgba(15,46,43,0.05)',
              transition: reduceMotion ? 'none' : 'transform 420ms cubic-bezier(0.22,1,0.36,1), box-shadow 300ms ease, opacity 700ms cubic-bezier(0.22,1,0.36,1)',
              transformStyle: 'preserve-3d', position: 'relative', overflow: 'hidden',
              background: 'linear-gradient(#FFFFFF,#FFFFFF) padding-box, radial-gradient(220px circle at var(--mx, -20%) var(--my, -20%), rgba(0,122,120,0.75), rgba(15,46,43,0.10) 60%) border-box',
            };
            const reveal = (from: 'left' | 'right', delay: number): React.CSSProperties => ({
              opacity: whySeen || reduceMotion ? 1 : 0,
              transform: whySeen || reduceMotion ? undefined : `translate3d(${from === 'left' ? '-28px' : '28px'}, 14px, 0)`,
              transitionDelay: reduceMotion ? '0ms' : `${delay}ms`,
            });
            const lightCard: React.CSSProperties = { ...baseCard, color: '#0F2E2B' };
            const darkCard: React.CSSProperties = { ...baseCard, color: '#FFFFFF', boxShadow: '0 14px 34px rgba(15,61,57,0.20)', background: 'linear-gradient(145deg,#0F3D39 0%,#082825 100%) padding-box, radial-gradient(240px circle at var(--mx, -20%) var(--my, -20%), rgba(127,217,211,0.70), rgba(255,255,255,0.12) 60%) border-box' };

            return (
              <>
                <div className="mb-8 max-w-[760px]">
                  <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#007A78]">
                    <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-[#007A78]" />
                    WHY CHOOSE US
                  </p>
                  <h2 className="mt-3 font-heading text-[32px] font-bold leading-[1.14] tracking-[-0.02em] text-[#0F2E2B] md:text-[40px]">
                    {headingWords.map((word, wi) => (
                      <span key={`${word}-${wi}`} className="mr-[0.28em] inline-block overflow-hidden align-top">
                        <span className={`inline-block ${wi >= headingWords.length - 3 ? 'text-[#007A78]' : ''}`} style={{ opacity: whySeen || reduceMotion ? 1 : 0, transform: whySeen || reduceMotion ? 'translateY(0)' : 'translateY(110%)', transition: reduceMotion ? 'none' : `transform 700ms cubic-bezier(0.22,1,0.36,1) ${wi * 55}ms, opacity 700ms cubic-bezier(0.22,1,0.36,1) ${wi * 55}ms` }}>{word}</span>
                      </span>
                    ))}
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:items-stretch">
                  <div className="flex flex-col gap-5">
                    {/* Card 1 (dark): End-to-end AI delivery */}
                    <article onMouseMove={handleTiltMove} onMouseLeave={(e) => { handleTiltLeave(e); setWhyGaugePaused(false); }} onMouseEnter={() => setWhyGaugePaused(true)} onFocus={() => setWhyGaugePaused(true)} onBlur={() => setWhyGaugePaused(false)} style={{ ...darkCard, ...reveal('left', 0) }} className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-white/15 bg-white/10 text-[#7FD9D3]">
                            <Icon name="spark" className="h-4.5 w-4.5" />
                          </span>
                          <h3 className="font-['Manrope'] text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-white sm:text-[24px]">End-to-end AI delivery</h3>
                        </div>
                        <p className="mt-2.5 max-w-[52ch] text-[14px] leading-[1.65] text-[#D7EAE8]">Complete support from identifying the right use case to building, integrating, deploying, and monitoring AI in your business.</p>
                      </div>
                      <div className="mt-5 rounded-[10px] border border-white/10 bg-black/20 px-4 pb-3 pt-4">
                        <svg viewBox="0 0 420 168" className="mx-auto w-full max-w-[360px] overflow-visible" aria-label="End-to-end AI delivery gauge" role="img">
                          {gaugeStages.map((stage, i) => {
                            const startDeg = -88 + i * 30; const endDeg = startDeg + 26; const isCurrent = whyGaugeStep === i;
                            return (
                              <g key={stage.label} className="cursor-pointer" tabIndex={0} role="button" aria-label={`Show ${stage.short} detail`} aria-pressed={isCurrent} onClick={() => setWhyGaugeStep(i)} onMouseEnter={() => setWhyGaugeStep(i)} onFocus={() => { setWhyGaugeStep(i); setWhyGaugePaused(true); }} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setWhyGaugeStep(i); } }}>
                                <path d={arcSegmentPath(210, 152, 72, 108, startDeg, endDeg)} fill={isCurrent ? '#7FD9D3' : 'rgba(255,255,255,0.16)'} style={{ transformOrigin: '210px 152px', transform: isCurrent ? 'scale(1.05)' : 'scale(1)', opacity: isCurrent ? 1 : 0.85, transition: reduceMotion ? 'none' : 'transform 320ms cubic-bezier(0.22,1,0.36,1), opacity 320ms ease, fill 320ms ease' }} />
                              </g>
                            );
                          })}
                          <text x="86" y="140" textAnchor="end" className={`cursor-pointer text-[9.5px] font-semibold tracking-[0.06em] ${whyGaugeStep === 0 ? 'fill-[#DFF7F5]' : 'fill-[#9FC7C3]'}`} onClick={() => setWhyGaugeStep(0)}>DISCOVERY</text>
                          <text x="102" y="88" textAnchor="end" className={`cursor-pointer text-[9.5px] font-semibold tracking-[0.06em] ${whyGaugeStep === 1 ? 'fill-[#DFF7F5]' : 'fill-[#9FC7C3]'}`} onClick={() => setWhyGaugeStep(1)}>DATA</text>
                          <text x="158" y="34" textAnchor="end" className={`cursor-pointer text-[9.5px] font-semibold tracking-[0.06em] ${whyGaugeStep === 2 ? 'fill-[#DFF7F5]' : 'fill-[#9FC7C3]'}`} onClick={() => setWhyGaugeStep(2)}>MODEL</text>
                          <text x="262" y="34" textAnchor="start" className={`cursor-pointer text-[9.5px] font-semibold tracking-[0.06em] ${whyGaugeStep === 3 ? 'fill-[#DFF7F5]' : 'fill-[#9FC7C3]'}`} onClick={() => setWhyGaugeStep(3)}>INTEGRATION</text>
                          <text x="318" y="88" textAnchor="start" className={`cursor-pointer text-[9.5px] font-semibold tracking-[0.06em] ${whyGaugeStep === 4 ? 'fill-[#DFF7F5]' : 'fill-[#9FC7C3]'}`} onClick={() => setWhyGaugeStep(4)}>DEPLOYMENT</text>
                          <text x="334" y="140" textAnchor="start" className={`cursor-pointer text-[9.5px] font-semibold tracking-[0.06em] ${whyGaugeStep === 5 ? 'fill-[#DFF7F5]' : 'fill-[#9FC7C3]'}`} onClick={() => setWhyGaugeStep(5)}>MONITORING</text>
                          <g style={{ transformOrigin: '210px 152px', transform: `rotate(${activeNeedleAngle}deg)`, transition: reduceMotion ? 'none' : 'transform 650ms cubic-bezier(0.34, 1.4, 0.64, 1)' }}>
                            <line x1="210" y1="152" x2="210" y2="92" stroke="#DFF7F5" strokeWidth="2.5" strokeLinecap="round" />
                            <polygon points="210,84 205,96 215,96" fill="#DFF7F5" />
                          </g>
                          <circle cx="210" cy="152" r="7" fill="#DFF7F5" />
                          <circle cx="210" cy="152" r="13" fill="rgba(223,247,245,0.14)" />
                        </svg>
                        <p className="mt-1.5 text-center text-[13px] font-medium text-[#DFF7F5]">
                          <span className="font-bold uppercase tracking-[0.08em] text-[#7FD9D3]">{gaugeStages[whyGaugeStep].short}:</span>{' '}
                          {gaugeStages[whyGaugeStep].detail}
                        </p>
                      </div>
                    </article>

                    {/* Card 5: Secure and responsible AI */}
                    <article onMouseMove={handleTiltMove} onMouseLeave={handleTiltLeave} style={{ ...lightCard, ...reveal('left', 120) }}>
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-[#007A78]/10 text-[#007A78]">
                          <Icon name="shield" className="h-4.5 w-4.5" />
                        </span>
                        <h3 className="font-['Manrope'] text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#0F2E2B]">Secure and responsible AI</h3>
                      </div>
                      <p className="mt-2.5 max-w-[54ch] text-[14px] leading-[1.65] text-[#4A5F5C]">Role-based access, audit logs, and human review steps, so AI decisions stay controlled, explainable, and compliant with your policies.</p>
                    </article>

                    {/* Card 6: Measured business impact + progress line */}
                    <article onMouseMove={handleTiltMove} onMouseLeave={handleTiltLeave} style={{ ...lightCard, ...reveal('left', 240) }}>
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-[#007A78]/10 text-[#007A78]">
                          <Icon name="chart" className="h-4.5 w-4.5" />
                        </span>
                        <h3 className="font-['Manrope'] text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#0F2E2B]">Measured business impact</h3>
                      </div>
                      <p className="mt-2.5 max-w-[54ch] text-[14px] leading-[1.65] text-[#4A5F5C]">Clear success metrics agreed upfront, with regular reviews of accuracy, cost, and time saved.</p>
                      <div className="mt-5" aria-hidden="true">
                        <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4A5F5C]">
                          <span>PROJECT PROGRESS</span>
                          <span className="text-[#007A78]">ON TRACK</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#D9E4E2]">
                          <div className="h-full rounded-full bg-gradient-to-r from-[#007A78] to-[#12E6C8]" style={{ width: whySeen || reduceMotion ? '100%' : '0%', transition: reduceMotion ? 'none' : 'width 1400ms cubic-bezier(0.22,1,0.36,1) 450ms' }} />
                        </div>
                      </div>
                    </article>
                  </div>

                  <div className="flex flex-col gap-5">
                    {/* Card 2: 100% Data privacy and ownership */}
                    <article onMouseMove={handleTiltMove} onMouseLeave={handleTiltLeave} style={{ ...lightCard, ...reveal('right', 80) }}>
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-[#007A78]/10 text-[#007A78]">
                            <Icon name="check-circle" className="h-4.5 w-4.5" />
                          </span>
                          <h3 className="font-['Manrope'] text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#0F2E2B]">Data privacy and ownership</h3>
                        </div>
                        <span className="font-['Manrope'] text-[34px] font-bold leading-none tracking-[-0.03em] text-[#007A78]">100%</span>
                      </div>
                      <p className="mt-2.5 max-w-[54ch] text-[14px] leading-[1.65] text-[#4A5F5C]">Your data stays yours. It is never used to train outside models without your approval, and you keep ownership of every workflow and model we build.</p>
                    </article>

                    {/* Card 3: Weeks + flow diagram + bars */}
                    <article onMouseMove={handleTiltMove} onMouseLeave={handleTiltLeave} style={{ ...lightCard, ...reveal('right', 180) }}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-[#007A78]/10 text-[#007A78]">
                            <Icon name="zap" className="h-4.5 w-4.5" />
                          </span>
                          <h3 className="font-['Manrope'] text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#0F2E2B]">Automation that saves real time</h3>
                        </div>
                        <span className="font-['Manrope'] text-[26px] font-bold leading-none tracking-[-0.02em] text-[#007A78]">Weeks</span>
                      </div>
                      <p className="mt-2.5 max-w-[54ch] text-[14px] leading-[1.65] text-[#4A5F5C]">Repetitive tasks such as data entry, document handling, and support triage move to automated workflows, so your team focuses on higher-value work.</p>
                      <div className="mt-4" aria-label="Automation flow from input to action" role="img">
                        <div className="flex items-center gap-2 sm:gap-3">
                          {[{ label: 'INPUT', value: 'Capture' }, { label: 'AI MODEL', value: 'Decide' }, { label: 'ACTION', value: 'Automate' }].map((node, i) => (
                            <div key={node.label} className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
                              <div className="min-w-0 flex-1 rounded-[8px] border border-[#D7E3E1] bg-[#FBFCFA] px-2.5 py-2 text-center">
                                <p className="truncate text-[10px] font-semibold uppercase tracking-[0.08em] text-[#4A5F5C]">{node.label}</p>
                                <p className="mt-0.5 font-['Manrope'] text-[14px] font-semibold leading-none text-[#0F2E2B]">{node.value}</p>
                              </div>
                              {i < 2 && (<div className="relative h-px w-4 shrink-0 overflow-hidden bg-[#CFE1DE] sm:w-6" aria-hidden="true"><span className="absolute inset-y-0 left-0 w-4 rounded-full bg-[#007A78]" style={{ opacity: whySeen && !reduceMotion ? 1 : 0, animation: whySeen && !reduceMotion ? `whyFlow 1.8s ease-in-out ${i * 0.25}s infinite` : 'none' }} /></div>)}
                            </div>
                          ))}
                        </div>
                        <div className="mt-3 flex h-7 items-end gap-1.5" aria-hidden="true">
                          {[28, 44, 38, 58, 52, 74, 66, 90].map((h, i) => (
                            <span key={i} className="flex-1 rounded-t-[3px] bg-[#007A78]" style={{ height: whySeen || reduceMotion ? `${h}%` : '10%', opacity: 0.25 + i * 0.08, transformOrigin: 'bottom', animation: whySeen && !reduceMotion ? `whyPulse 2.2s ease-in-out ${i * 0.12}s infinite` : 'none', transition: reduceMotion ? 'none' : `height 800ms cubic-bezier(0.22,1,0.36,1) ${i * 80}ms` }} />
                          ))}
                        </div>
                      </div>
                    </article>

                    {/* Card 4: Proven AI toolkit + chips + AI CORE diagram */}
                    <article onMouseMove={handleTiltMove} onMouseLeave={handleTiltLeave} style={{ ...lightCard, ...reveal('right', 280) }} className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-[#007A78]/10 text-[#007A78]">
                            <Icon name="cpu" className="h-4.5 w-4.5" />
                          </span>
                          <h3 className="font-['Manrope'] text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#0F2E2B]">Proven AI toolkit</h3>
                        </div>
                        <p className="mt-2.5 max-w-[54ch] text-[14px] leading-[1.65] text-[#4A5F5C]">Reliable models, automation platforms, and data tools chosen for accuracy, cost, and ease of maintenance.</p>
                      </div>
                      <div className="mt-4">
                        <div className="flex flex-wrap gap-2">
                          {stackItems.map((item, i) => (
                            <span key={item} className="rounded-full border border-[#D7E3E1] bg-[#FBFCFA] px-3.5 py-1.5 text-[12px] font-semibold text-[#0F2E2B]" style={{ opacity: whySeen || reduceMotion ? 1 : 0, transform: whySeen || reduceMotion ? 'translateY(0)' : 'translateY(10px)', transition: reduceMotion ? 'none' : `opacity 450ms ease ${i * 70}ms, transform 450ms ease ${i * 70}ms` }}>{item}</span>
                          ))}
                        </div>
                        <div className="mt-5 flex items-center gap-3" aria-hidden="true">
                          <div className="flex flex-1 flex-col gap-1.5">
                            {[0, 1, 2].map((line) => (<span key={line} className="relative h-px overflow-hidden bg-[#D7E3E1]"><span className="absolute inset-y-0 left-0 w-10 rounded-full bg-[#007A78]" style={{ opacity: whySeen && !reduceMotion ? 1 : 0, animation: whySeen && !reduceMotion ? `whyFlow 2.4s ease-in-out ${line * 0.35}s infinite` : 'none' }} /></span>))}
                          </div>
                          <span className="inline-flex h-9 min-w-[96px] items-center justify-center rounded-full border border-[#BFD8D5] bg-white px-4 text-[11px] font-bold uppercase tracking-[0.1em] text-[#007A78] shadow-sm">AI CORE</span>
                          <div className="flex flex-1 flex-col gap-1.5">
                            {[0, 1, 2].map((line) => (<span key={line} className="relative h-px overflow-hidden bg-[#D7E3E1]"><span className="absolute inset-y-0 left-0 w-10 rounded-full bg-[#007A78]" style={{ opacity: whySeen && !reduceMotion ? 1 : 0, animation: whySeen && !reduceMotion ? `whyFlow 2.4s ease-in-out ${line * 0.35}s infinite` : 'none' }} /></span>))}
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                </div>
                <style>{`@keyframes whyFlow{0%{transform:translateX(-20px);opacity:0}15%{opacity:1}85%{opacity:1}100%{transform:translateX(220px);opacity:0}}@keyframes whyPulse{0%,100%{transform:scaleY(0.72);opacity:.45}50%{transform:scaleY(1);opacity:1}}`}</style>
              </>
            );
          })()}
        </div>
      </section>

      <section id="faq" className="border-b border-[#E7E7E7] bg-white py-16 lg:py-20" aria-labelledby="ai-faq-heading">
        <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start lg:gap-12 xl:gap-16">
            <div className="max-w-[680px]">
              <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#0F7B73]">
                <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-[#0F7B73]" />
                FAQ
              </p>
              <h2
                id="ai-faq-heading"
                className="mt-4 font-heading text-[34px] font-bold leading-[1.14] tracking-[-0.02em] text-[#12332F] md:text-[42px]"
              >
                Frequently asked questions
              </h2>
            </div>

            <div className="flex flex-col gap-[10px] lg:pt-[34px]" role="presentation">
              {faqList.slice(0, 5).map((item, idx) => {
                const isOpen = !!openFaq[idx];
                const panelId = `ai-faq-panel-${idx}`;
                const buttonId = `ai-faq-button-${idx}`;
                return (
                  <div
                    key={idx}
                    className="border-b border-[#DCE6E3] last:border-b-0"
                  >
                    <h3 className="m-0">
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleFaq(idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7B73] focus-visible:ring-offset-2"
                      >
                        <span className="pr-2 font-heading text-[17px] font-medium leading-[1.45] text-[#12332F]">
                          {item.q}
                        </span>
                        <svg
                          viewBox="0 0 20 20"
                          fill="none"
                          aria-hidden="true"
                          className={`h-4 w-4 shrink-0 text-[#5F6F6C] transition-transform duration-200 motion-reduce:transition-none ${
                            isOpen ? 'rotate-180' : 'rotate-0'
                          }`}
                        >
                          <path
                            d="M5 7.5 10 12.5 15 7.5"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none"
                      style={{ gridTemplateRows: isOpen ? '1fr' : '0fr', opacity: isOpen ? 1 : 0 }}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-[640px] pb-5 pr-10 text-[15px] leading-[1.7] text-[#5F6F6C]">
                          {item.a}
                        </p>
                      </div>
                    </div>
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
              <p className="text-xs text-muted">We'll reply within one business day. No spam.</p>
            </div>
              <p className="mt-4 text-center font-sans text-[12px] leading-[1.7] text-muted">By submitting, you agree to our <button type="button" onClick={() => onNavigate('terms')} className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">Terms &amp; Conditions</button> and <button type="button" onClick={() => onNavigate('privacy')} className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">Privacy Policy</button>.</p>
          </form>
        </div>
      </section>
    </div>
  );
}

