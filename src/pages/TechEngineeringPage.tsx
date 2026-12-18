import { useEffect, useRef, useState } from 'react';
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
        if (entry.target === engagementRef.current) { setEngagementSeen(true); obs.unobserve(entry.target); return; }
        const idx = Number((entry.target as HTMLElement).dataset.engIndex);
        if (!Number.isNaN(idx)) {
          setEngagementCardsSeen((prev) => { if (prev[idx]) return prev; const next = [...prev]; next[idx] = true; return next; });
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });
    if (engagementRef.current) obs.observe(engagementRef.current);
    engagementCardRefs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, [reduceMotion]);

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

  const [whySeen, setWhySeen] = useState(false);
  const whyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = whyRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setWhySeen(true); return; }
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setWhySeen(true); io.disconnect(); } }, { threshold: 0.18 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const [frictionVisible, setFrictionVisible] = useState(false);
  const frictionRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = frictionRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setFrictionVisible(true); return; }
    const io = new IntersectionObserver((entries) => { if (entries.some((e) => e.isIntersecting)) { setFrictionVisible(true); io.disconnect(); } }, { threshold: 0.18 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const howRef = useRef<HTMLDivElement | null>(null);
  const [howSeen, setHowSeen] = useState(false);
  useEffect(() => {
    const el = howRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setHowSeen(true); return; }
    const io = new IntersectionObserver((entries) => { if (entries.some((e) => e.isIntersecting)) { setHowSeen(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const bentoRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const root = bentoRef.current;
    if (!root) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const $ = <T extends Element = Element>(s: string, r: ParentNode = root) => r.querySelector(s) as T | null;
    const $$ = <T extends Element = Element>(s: string, r: ParentNode = root) => Array.from(r.querySelectorAll(s)) as T[];
    const sleep = (ms: number) => new Promise<void>((res) => { window.setTimeout(res, ms); });
    const cleanups: Array<() => void> = [];

    function watch(el: Element, on: () => void, off: () => void) {
      if (!('IntersectionObserver' in window)) { on(); return; }
      const io = new IntersectionObserver((es) => { es.forEach((e) => { if (e.isIntersecting) on(); else off(); }); }, { threshold: 0.2 });
      io.observe(el);
      cleanups.push(() => io.disconnect());
    }

    const app = $('.app');
    if (app && !reduce) {
      let orders = 1284;
      const ordersEl = $('[data-orders]', app);
      const latEl = $('[data-lat]', app);
      let tick: number | null = null;
      const bump = () => {
        orders += 1 + Math.floor(Math.random() * 4);
        if (ordersEl) ordersEl.textContent = orders.toLocaleString('en-US');
        if (latEl) latEl.textContent = (104 + Math.floor(Math.random() * 19)) + ' ms';
      };
      watch(app, () => { if (tick == null) tick = window.setInterval(bump, 1500); }, () => { if (tick != null) { clearInterval(tick); tick = null; } });
      cleanups.push(() => { if (tick != null) clearInterval(tick); });
    }

    const view = $('.browser__view') as HTMLElement | null;
    const page = $('.page') as HTMLElement | null;
    if (view && page) {
      const meas = () => { page.style.setProperty('--max', Math.max(0, page.offsetHeight - view.clientHeight) + 'px'); };
      meas();
      if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(meas);
        ro.observe(view);
        cleanups.push(() => ro.disconnect());
      } else {
        const w = window as Window;
        w.addEventListener('resize', meas);
        cleanups.push(() => w.removeEventListener('resize', meas));
      }
    }

    const shop = $('.shop') as HTMLElement | null;
    if (shop) {
      const nEl = $('[data-n]', shop);
      const delays = [900, 1100, 900, 900, 900, 900, 2600];
      let sTok = 0;
      const setStep = (n: number) => {
        shop.setAttribute('data-step', String(n));
        for (let i = 1; i <= 6; i++) shop.classList.toggle('s' + i, n >= i);
        if (nEl) nEl.textContent = n >= 1 ? '2' : '1';
      };
      const runShop = async (t: number) => {
        while (t === sTok) {
          for (let n = 0; n <= 6; n++) {
            if (t !== sTok) return;
            setStep(n);
            await sleep(delays[n]);
          }
        }
      };
      if (reduce) setStep(5);
      else { watch(shop, () => { sTok++; void runShop(sTok); }, () => { sTok++; }); }
      cleanups.push(() => { sTok++; });
    }

    const track = $('.crm__track') as HTMLElement | null;
    if (track) {
      const tabs = $$<HTMLButtonElement>('.crm__tabs button');
      const slides = $$('.slide', track);
      let cur = 0; let hold = false; let seen = true; let raf = 0;
      const mark = (i: number) => {
        if (i === cur) return;
        cur = i;
        tabs.forEach((b, k) => { b.setAttribute('aria-current', k === i ? 'true' : 'false'); });
        slides.forEach((s, k) => { s.classList.toggle('is-active', k === i); });
      };
      const go = (i: number) => { i = (i + slides.length) % slides.length; track.scrollTo({ left: i * track.clientWidth, behavior: reduce ? 'auto' : 'smooth' }); };
      const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { mark(Math.round(track.scrollLeft / (track.clientWidth || 1))); }); };
      track.addEventListener('scroll', onScroll, { passive: true });
      cleanups.push(() => { track.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); });
      tabs.forEach((b, k) => { const fn = () => go(k); b.addEventListener('click', fn); cleanups.push(() => b.removeEventListener('click', fn)); });
      const onKey = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); } };
      track.addEventListener('keydown', onKey);
      cleanups.push(() => track.removeEventListener('keydown', onKey));
      const crm = $('.crm');
      if (crm) {
        const holdOn = () => { hold = true; }; const holdOff = () => { hold = false; };
        ['pointerenter', 'focusin', 'pointerdown'].forEach((ev) => crm.addEventListener(ev, holdOn));
        ['pointerleave', 'focusout'].forEach((ev) => crm.addEventListener(ev, holdOff));
        cleanups.push(() => { ['pointerenter', 'focusin', 'pointerdown'].forEach((ev) => crm.removeEventListener(ev, holdOn)); ['pointerleave', 'focusout'].forEach((ev) => crm.removeEventListener(ev, holdOff)); });
        watch(crm, () => { seen = true; }, () => { seen = false; });
      }
      if (!reduce) { const id = window.setInterval(() => { if (!hold && seen) go(cur + 1); }, 3800); cleanups.push(() => clearInterval(id)); }
      const onResize = () => { track.scrollTo({ left: cur * track.clientWidth, behavior: 'auto' }); };
      window.addEventListener('resize', onResize); cleanups.push(() => window.removeEventListener('resize', onResize));
    }

    const chat = $('.chat') as HTMLElement | null;
    if (chat) {
      const uEl = $('[data-user]', chat); const bEl = $('[data-bot]', chat);
      let cTok = 0;
      const USER = 'Lightweight laptop for a 12-person design team, under $1,500';
      const BOT = 'Three matches, ranked by what similar teams ordered:';
      const setP = (n: number) => { for (let i = 1; i <= 4; i++) chat.classList.toggle('p' + i, n >= i); };
      const typeInto = async (el: Element, txt: string, ms: number, t: number) => {
        for (let i = 1; i <= txt.length; i++) {
          if (t !== cTok) return false;
          el.textContent = txt.slice(0, i);
          await sleep(ms);
        }
        return true;
      };
      const runChat = async (t: number) => {
        while (t === cTok) {
          if (uEl) uEl.textContent = ''; if (bEl) bEl.textContent = ''; setP(0);
          chat.classList.remove('out');
          await sleep(600); if (t !== cTok) return;
          setP(1);
          if (uEl && !(await typeInto(uEl, USER, 28, t))) return;
          await sleep(350); if (t !== cTok) return;
          setP(2); await sleep(1000); if (t !== cTok) return;
          setP(3);
          if (bEl && !(await typeInto(bEl, BOT, 18, t))) return;
          await sleep(250); if (t !== cTok) return;
          setP(4); await sleep(5600); if (t !== cTok) return;
          chat.classList.add('out'); await sleep(500);
        }
      };
      if (reduce) { if (uEl) uEl.textContent = USER; if (bEl) bEl.textContent = BOT; setP(4); }
      else { watch(chat, () => { cTok++; void runChat(cTok); }, () => { cTok++; }); }
      cleanups.push(() => { cTok++; });
    }

    return () => { cleanups.forEach((fn) => fn()); };
  }, []);

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  const toTitleCase = (value: string) =>
    value.toLowerCase().replace(/\b([a-z])/g, (match) => match.toUpperCase());

  // Section 02: Where The Friction Starts Data
  const frictionPoints = [
    {
      icon: 'code' as const,
      title: 'Your workflows have outgrown spreadsheets and manual work',
      text: 'Critical processes live in fragile sheets and ad-hoc steps that break as the business grows, causing errors, rework and lost time.',
      cardBg: '#FFFFFF',
      titleColor: '#12383A',
      textColor: '#4E6A6A',
      iconColor: '#0A8F84',
      pillBg: '#FFFFFF',
      pillText: '#12383A',
      pillBorder: '#D7E7E5',
    },
    {
      icon: 'layers' as const,
      title: 'Your data and systems are stuck in disconnected silos',
      text: 'Information is split across tools, so teams copy-paste updates by hand and older systems block the newer workflows you need.',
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
      icon: 'zap' as const,
      title: 'Slow apps and risky releases hold your team back',
      text: 'Slow pages, surprise downtime and brittle code make every change stressful, turning routine releases into something the team avoids.',
      cardBg: '#0B3B3A',
      titleColor: '#FFFFFF',
      textColor: '#BFE3DF',
      iconColor: '#12E6C8',
      pillBg: '#0B3B3A',
      pillText: '#FFFFFF',
      pillBorder: '#1A5A58',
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
        'Software features or products with AI capabilitiesâ€”such as smart assistants, search/recommendation flows, or data-driven toolsâ€”plus evaluation checks and safe fallback handling.',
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
      name: 'BUILD & LAUNCH',
      badge: 'NEW PRODUCT / SYSTEM',
      bestFor: 'New products, web applications, portals, and commerce platforms.',
      features: [
        'Scope, architecture, and milestone-driven build',
        'Full testing, launch, and production handoff',
        'Repository access and practical documentation',
      ],
      cta: 'Build With Us',
    },
    {
      id: 'modernize-integrate',
      name: 'MODERNIZE & INTEGRATE',
      badge: 'MOST COMMON',
      popular: true,
      bestFor: 'Legacy applications, disconnected systems, APIs, and technical debt.',
      features: [
        'Assess, refactor, and integrate without disruption',
        'Connect CRMs, ERPs, payments, and third-party tools',
        'Modernize fragile workflows into reliable systems',
      ],
      cta: 'Modernize Your Stack',
    },
    {
      id: 'ongoing-support',
      name: 'ONGOING ENGINEERING SUPPORT',
      badge: 'RETAINER & SLA',
      bestFor: 'Teams that need maintenance, monitoring, improvements, or SLA support.',
      features: [
        'Monitoring, fixes, and performance improvements',
        'Security hardening, backups, and safe releases',
        'Embedded capacity as your product scales',
      ],
      cta: 'Discuss Ongoing Support',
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
      <section className="relative isolate overflow-hidden bg-[#F4F9F9] text-[#12332F] min-h-[100svh] pt-[96px] pb-[96px] lg:pt-[104px] lg:pb-[104px] flex items-center">
        <div className="absolute inset-y-0 right-0 hidden w-[56%] overflow-hidden lg:block">
          <img
            src={`${import.meta.env.BASE_URL}images/tech-engineering-hero.jpg`}
            alt="Tech and engineering systems modernization"
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 lg:hidden">
          <img
            src={`${import.meta.env.BASE_URL}images/tech-engineering-hero.jpg`}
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

        <div className="relative z-30 mx-auto w-full max-w-[1720px] px-6 py-0 lg:px-[5.7vw] lg:py-0">
          <div className="max-w-[640px]">
            <p className="mb-4 flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#0A8F84]">
              <span className="inline-block h-[2px] w-6 rounded-full bg-[#0A8F84]" />
              TECH &amp; ENGINEERING
            </p>

            <h1 className="font-heading text-[40px] font-bold leading-[1.08] tracking-[-0.03em] text-[#12383A] sm:text-[50px] lg:text-[56px]">
              Modernize Legacy Systems Through Scalable Engineering
            </h1>

            <p className="mt-5 max-w-[580px] text-[16px] leading-[1.75] text-[#56706F] sm:text-[17px]">
              Replace fragile workflows and disconnected tools with secure web platforms, integrations, and systems built for reliable growth.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                onClick={onBookCall}
                className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#0B9E8E] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_8px_22px_rgba(11,158,142,0.24)] transition hover:bg-[#0D897B]"
              >
                <span>Start a Conversation</span>
              </button>
              <button
                onClick={() => scrollToSection('friction-section')}
                className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-[#12383A]/25 bg-transparent px-6 py-3.5 text-[15px] font-medium text-[#12383A] transition hover:border-[#0B9E8E]/50 hover:bg-[#0B9E8E]/[0.04]"
              >
                <span>See Where Legacy Systems Slow Teams Down</span>
                <Icon name="arrow" className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6 lg:mt-9">
              {[
                { icon: 'check-circle' as const, title: '99.99% Uptime', sub: 'Production-ready reliability' },
                { icon: 'zap' as const, title: 'Faster Releases', sub: 'Safer deployments and delivery' },
                { icon: 'chart' as const, title: 'Built to Scale', sub: 'Systems that grow with your team' },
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

      <section id="why-tech-engineering" className="relative overflow-hidden bg-[#0E2A28]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_20%_50%,rgba(18,230,200,0.10)_0%,rgba(14,42,40,0)_70%)]" />
        <div ref={whyRef} className="relative mx-auto flex min-h-0 w-full max-w-[1720px] items-center px-6 py-16 lg:min-h-[min(calc(100vh-88px),760px)] lg:px-[5.7vw] lg:py-14">
          <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[45%_55%] lg:gap-12 xl:gap-16">
            <div className="order-1" style={{ opacity: whySeen ? 1 : 0, transform: whySeen ? 'translateX(0px)' : 'translateX(-28px)', transition: 'opacity 700ms ease, transform 700ms ease' }}>
              <div className="group relative mx-auto w-full max-w-[520px] lg:max-w-none">
                <div className="relative aspect-square max-h-[70vh] overflow-hidden rounded-[8px] bg-[#dceceb] shadow-[0_20px_50px_rgba(18,56,58,0.10)]">
                  <img src={`${import.meta.env.BASE_URL}images/industrial-designers-working-office-medium-shot.jpg`} alt="Engineers and designers collaborating at a workstation in a modern office" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,22,26,0.00)_0%,rgba(4,22,26,0.06)_45%,rgba(4,22,26,0.38)_100%)]" />
                  <button type="button" onClick={() => scrollToSection('friction-section')} aria-label="Scroll to next section" className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-white/20 bg-white/10 text-white shadow-[0_8px_24px_rgba(0,0,0,0.2)] backdrop-blur-md transition-all duration-300 hover:bg-white/18 hover:border-[#12E6C8]/50 hover:text-[#12E6C8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12E6C8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E2A28]">
                    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true"><path d="M7 7h10v10M7 17 17 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </button>
                  <div className="absolute inset-x-0 bottom-0 hidden border-t border-white/10 bg-[#08181C]/52 px-5 py-4 backdrop-blur-md min-[481px]:block">
                    <div className="grid grid-cols-3 divide-x divide-white/12">
                      <div className="px-3 first:pl-0"><div className="text-[24px] font-semibold leading-none tracking-[-0.02em] text-white">99.99%</div><div className="mt-2 text-[12px] leading-[1.45] text-[#B9D0CC]">Uptime-focused delivery</div></div>
                      <div className="px-3"><div className="text-[24px] font-semibold leading-none tracking-[-0.02em] text-white">Built</div><div className="mt-2 text-[12px] leading-[1.45] text-[#B9D0CC]">For scale and maintainability</div></div>
                      <div className="px-3 last:pr-0"><div className="text-[24px] font-semibold leading-none tracking-[-0.02em] text-white">Yours</div><div className="mt-2 text-[12px] leading-[1.45] text-[#B9D0CC]">Full code and IP handoff</div></div>
                    </div>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3 rounded-[8px] border border-white/10 bg-[#08181C]/60 p-4 backdrop-blur-md min-[481px]:hidden">
                  <div className="border-b border-white/10 pb-3"><div className="text-[24px] font-semibold leading-none tracking-[-0.02em] text-white">99.99%</div><div className="mt-2 text-[13px] leading-[1.45] text-[#B9D0CC]">Uptime-focused delivery</div></div>
                  <div className="border-b border-white/10 pb-3"><div className="text-[24px] font-semibold leading-none tracking-[-0.02em] text-white">Built</div><div className="mt-2 text-[13px] leading-[1.45] text-[#B9D0CC]">For scale and maintainability</div></div>
                  <div><div className="text-[24px] font-semibold leading-none tracking-[-0.02em] text-white">Yours</div><div className="mt-2 text-[13px] leading-[1.45] text-[#B9D0CC]">Full code and IP handoff</div></div>
                </div>
              </div>
            </div>
            <div className="order-2 max-w-[560px] lg:pl-2" style={{ opacity: whySeen ? 1 : 0, transform: whySeen ? 'translateX(0px)' : 'translateX(28px)', transition: 'opacity 700ms ease, transform 700ms ease', transitionDelay: whySeen ? '120ms' : '0ms' }}>
              <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#7FE3D6]">WHY TECH &amp; ENGINEERING</p>
              <h2 className="mt-5 max-w-[520px] font-heading text-[36px] font-semibold leading-[1.18] tracking-[-0.02em] text-white sm:text-[44px]">Build software that keeps up with your business.</h2>
              <p className="mt-6 max-w-[540px] text-[17px] leading-[1.8] text-[#C9D8D5]">Fragile apps, manual handoffs and risky releases slow teams down and make every change feel expensive. Growth shouldnâ€™t depend on workarounds.</p>
              <p className="mt-5 max-w-[540px] text-[17px] leading-[1.8] text-[#C9D8D5]">We engineer reliable web platforms, integrations and cloud foundations that fit your workflowsâ€”so your team can ship faster with confidence and own what we build.</p>
              <div className="mt-8">
                <button onClick={() => onNavigate('contact')} className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-[8px] bg-[#12E6C8] px-7 py-3.5 text-[15px] font-semibold text-[#042522] shadow-[0_12px_30px_rgba(18,230,200,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#44F0D8] hover:shadow-[0_16px_36px_rgba(18,230,200,0.30)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12E6C8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E2A28]">
                  Talk to Us
                  <Icon name="arrow" className="h-4 w-4 -rotate-45" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          02. WHERE THE FRICTION STARTS
         ========================================================= */}
      <section id="friction-section" className="relative overflow-hidden bg-[#F4F9F9] py-16 lg:py-24 scroll-mt-20">
        <div ref={frictionRef} className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,560px)_minmax(0,1fr)] lg:items-end lg:gap-12">
            <div className="max-w-[520px]">
              <p className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.18em] text-[#0A8F84]">
                <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-[#12E6C8]" />
                WHERE THE FRICTION STARTS
              </p>
              <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.12] tracking-[-0.02em] text-[#12383A] md:text-[44px]">
                Where Legacy Code Slows Teams Down
              </h2>
            </div>
            <p className="max-w-[560px] text-[15px] leading-[1.75] text-[#56706F] md:text-[16px] lg:pb-2">
              Spreadsheets, workarounds, and aging software slow down daily work, make every release risky, and create constant friction for the team.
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
                    <div aria-hidden="true" className="absolute bottom-0 left-0 h-[64px] w-[168px] rounded-tr-[28px] bg-[#F4F9F9]" />
                    <div aria-hidden="true" className="absolute bottom-[64px] left-0 h-6 w-6 rounded-bl-[20px] shadow-[-10px_10px_0_0_#F4F9F9]" />
                    <div aria-hidden="true" className="absolute bottom-0 left-[168px] h-6 w-6 rounded-bl-[20px] shadow-[-10px_10px_0_0_#F4F9F9]" />
                  </article>

                  <button
                    type="button"
                    onClick={() => scrollToSection('core-services-section')}
                    className="absolute bottom-2 left-2 z-10 inline-flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-semibold shadow-[0_2px_10px_rgba(18,56,58,0.06)] transition-all duration-300 hover:brightness-[0.98]"
                    style={{ backgroundColor: point.pillBg, color: point.pillText, border: `1px solid ${point.pillBorder}` }}
                  >
                    <span>Explore More</span>
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">â†’</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          03. WHAT WE BUILD (from engineering-solutions (1).html)
         ========================================================= */}
      <section id="core-services-section" className="eng-bento scroll-mt-20">
        <style>{`
.eng-bento{--bg:#FDFBF6;--ink:#123A36;--muted:#56685F;--rule:#E3DFD3;--teal:#0A6E64;--paper-bg:#FFFFFF;--paper-fg:#123A36;--paper-accent:#0E8478;--paper-panel:#F5F2E8;--paper-link:#0B6E64;--mint-bg:#D7ECE7;--mint-fg:#123A36;--mint-accent:#0E8478;--mint-panel:#EEF7F4;--mint-link:#0A5F57;--sand-bg:#F2ECDD;--sand-fg:#123A36;--sand-accent:#0E8478;--sand-panel:#FBF8EF;--sand-link:#0B6E64;--amber:#F0B44C;--ok:#2FB67C;--font-body:'Manrope',system-ui,-apple-system,'Segoe UI',sans-serif;--font-mono:'JetBrains Mono',ui-monospace,'SF Mono',Menlo,monospace;background:var(--bg);color:var(--ink);font-family:var(--font-body);font-size:14px;line-height:1.5;-webkit-font-smoothing:antialiased}
.eng-bento *,.eng-bento *::before,.eng-bento *::after{box-sizing:border-box}
.eng-bento a{color:inherit}
.eng-bento .wrap{max-width:1720px;margin:0 auto;padding-block:56px 72px;padding-left:max(24px,env(safe-area-inset-left,0px));padding-right:max(24px,env(safe-area-inset-right,0px))}
@media (min-width:1024px){.eng-bento .wrap{padding-left:5.7vw;padding-right:5.7vw}}
.eng-bento .head{display:grid;gap:18px;margin-bottom:44px}
.eng-bento .eyebrow{margin:0;display:flex;align-items:center;gap:10px;font:800 12px/1 var(--font-body);letter-spacing:.14em;text-transform:uppercase;color:var(--teal)}
.eng-bento .eyebrow span{width:14px;height:9px;border-radius:2px;background:var(--teal)}
.eng-bento .head h2{margin:0;max-width:15em;font:700 clamp(32px,5.2vw,54px)/1.04 var(--font-body);letter-spacing:-.035em;text-wrap:balance;color:var(--ink)}
.eng-bento .lede{margin:0;max-width:40em;font-size:clamp(15px,1.4vw,17px);line-height:1.6;color:var(--muted);padding-bottom:26px;border-bottom:1px solid var(--rule)}
.eng-bento .grid{display:grid;gap:14px;grid-template-columns:1fr}
@media (min-width:640px){.eng-bento .grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (min-width:1024px){.eng-bento .grid{grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(8,minmax(124px,auto));grid-template-areas:"a b c" "a b c" "a b c" "a f c" "d f c" "d f e" "d f e" "d f e"}.eng-bento .c-web{grid-area:a}.eng-bento .c-sites{grid-area:b}.eng-bento .c-shop{grid-area:c}.eng-bento .c-crm{grid-area:d}.eng-bento .c-ai{grid-area:f}.eng-bento .c-api{grid-area:e}}
.eng-bento .c-sites{min-height:420px;justify-content:flex-start;padding:0;overflow:hidden;border-color:transparent}
.eng-bento .c-sites .site-bg{position:absolute;inset:0;background-image:url('/images/e-commerce-iamge.jpg');background-size:cover;background-position:center;z-index:0}
.eng-bento .c-sites .site-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,24,22,.10) 0%,rgba(10,24,22,.18) 35%,rgba(10,24,22,.68) 100%);z-index:0}
.eng-bento .c-sites-content{position:relative;z-index:2;display:flex;flex-direction:column;gap:12px;padding:24px;flex:1;min-height:0;justify-content:flex-start}
.eng-bento .c-sites h3{max-width:10em;color:#F4FAF8;margin:0}
.eng-bento .c-sites p{color:rgba(244,250,248,.86);margin-top:auto}
.eng-bento .c-sites .foot{margin-top:0;padding-top:0;border-top:0}
.eng-bento .c-sites .link{color:#EAF8F5}
.eng-bento .c-sites .link svg{color:#EAF8F5}
.eng-bento .c-api{min-height:420px;justify-content:flex-start;padding:0;overflow:hidden;border-color:transparent}
.eng-bento .c-api .site-bg{position:absolute;inset:0;background-size:cover;background-position:center;z-index:0}
.eng-bento .c-api .site-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,24,22,.10) 0%,rgba(10,24,22,.18) 35%,rgba(10,24,22,.72) 100%);z-index:0}
.eng-bento .c-api-content{position:relative;z-index:2;display:flex;flex-direction:column;gap:12px;padding:24px;flex:1;min-height:0;justify-content:flex-start}
.eng-bento .c-api h3{max-width:10em;color:#F4FAF8;margin:0}
.eng-bento .c-api p{color:rgba(244,250,248,.86);margin-top:auto}
.eng-bento .c-api .foot{margin-top:0;padding-top:0;border-top:0}
.eng-bento .c-api .link{color:#EAF8F5}
.eng-bento .c-api .link svg{color:#EAF8F5}
.eng-bento .c-ai{min-height:420px;justify-content:flex-start;padding:0;overflow:hidden;border-color:transparent}
.eng-bento .c-ai .site-bg{position:absolute;inset:0;background-size:cover;background-position:center;z-index:0}
.eng-bento .c-ai .site-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,18,20,.10) 0%,rgba(8,18,20,.20) 35%,rgba(8,18,20,.74) 100%);z-index:0}
.eng-bento .c-ai-content{position:relative;z-index:2;display:flex;flex-direction:column;gap:12px;padding:16px 24px 24px;flex:1;min-height:0;justify-content:flex-start}
.eng-bento .c-ai h3{max-width:10em;color:#F4FAF8;margin:0}
.eng-bento .c-ai p{color:rgba(244,250,248,.86);margin-top:auto}
.eng-bento .c-ai .foot{margin-top:0;padding-top:0;border-top:0}
.eng-bento .c-ai .link{color:#EAF8F5}
.eng-bento .c-ai .link svg{color:#EAF8F5}
.eng-bento .tone-ink{--c-bg:#0F2F2B;--c-fg:#EAF5F2;--c-accent:#3FD1BC;--c-panel:#17433D;--c-link:#6FE6D4;--c-border:#1B4A44}
.eng-bento .tone-night{--c-bg:#08191A;--c-fg:#E8F4F1;--c-accent:#5ADBC6;--c-panel:#10292B;--c-link:#6FE6D4;--c-border:#15363A}
.eng-bento .tone-teal{--c-bg:#0C7A6E;--c-bg-image:linear-gradient(160deg,#0F9183 0%,#0A6359 100%);--c-fg:#F3FCFA;--c-accent:#FFE08A;--c-panel:rgba(255,255,255,.13);--c-link:#FFFFFF;--c-border:transparent;--muted-pct:90%}
.eng-bento .tone-paper{--c-bg:var(--paper-bg);--c-fg:var(--paper-fg);--c-accent:var(--paper-accent);--c-panel:var(--paper-panel);--c-link:var(--paper-link);--c-border:var(--rule)}
.eng-bento .tone-mint{--c-bg:var(--mint-bg);--c-fg:var(--mint-fg);--c-accent:var(--mint-accent);--c-panel:var(--mint-panel);--c-link:var(--mint-link);--c-border:transparent;--muted-pct:80%}
.eng-bento .tone-sand{--c-bg:var(--sand-bg);--c-fg:var(--sand-fg);--c-accent:var(--sand-accent);--c-panel:var(--sand-panel);--c-link:var(--sand-link);--c-border:var(--rule)}
.eng-bento .card{--c-muted:color-mix(in srgb,var(--c-fg) var(--muted-pct,76%),var(--c-bg));--c-line:color-mix(in srgb,var(--c-fg) 14%,transparent);position:relative;display:flex;flex-direction:column;gap:14px;min-width:0;padding:20px;border-radius:0;background:var(--c-bg-image,var(--c-bg));color:var(--c-fg);border:0;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08),inset 0 -90px 120px -70px rgba(0,0,0,.45),0 18px 40px -28px rgba(10,24,22,.45);transition:transform .4s cubic-bezier(.2,.7,.2,1),box-shadow .4s}
.eng-bento .card:hover{transform:translateY(-4px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.10),inset 0 -110px 140px -70px rgba(0,0,0,.52),0 26px 55px -30px rgba(10,24,22,.55)}
.eng-bento .card::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:1;box-shadow:inset 0 0 90px rgba(0,0,0,.28), inset 24px 24px 60px -28px rgba(0,0,0,.28), inset -24px 24px 60px -28px rgba(0,0,0,.28), inset 24px -24px 60px -28px rgba(0,0,0,.28), inset -24px -24px 60px -28px rgba(0,0,0,.28)}
.eng-bento .card__head{display:flex;align-items:center;justify-content:space-between;gap:10px}
.eng-bento .chip{font:700 11px/1 var(--font-body);padding:6px 11px;border-radius:999px;background:color-mix(in srgb,var(--c-accent) 20%,transparent);color:var(--c-link)}
.eng-bento .num{font:600 11px/1 var(--font-mono);color:var(--c-muted)}
.eng-bento .card h3{margin:0;font:500 24px/1.35 var(--font-body);letter-spacing:-.015em;text-wrap:balance;max-width:11em}
.eng-bento .card p{margin:0;margin-top:auto;font-size:16px;line-height:26px;font-weight:400;color:rgba(244,250,248,.86);max-width:28em}
.eng-bento .foot{border-top:1px solid var(--c-line);padding-top:12px}
.eng-bento .link{display:inline-flex;align-items:center;gap:8px;font:700 13px/1.2 var(--font-body);color:var(--c-link);text-decoration:none;background:none;border:0;padding:0;cursor:pointer}
.eng-bento .link svg{width:16px;height:16px;transition:transform .25s}
.eng-bento .link:hover svg{transform:translateX(4px)}
.eng-bento .vis{position:relative;flex:1;min-height:240px;min-width:0;border-radius:14px;overflow:hidden}
.eng-bento .c-shop .vis{min-height:400px}.eng-bento .c-ai .vis{min-height:380px}.eng-bento .c-api .vis{min-height:150px}
@media (min-width:1024px){.eng-bento .vis,.eng-bento .c-shop .vis,.eng-bento .c-ai .vis,.eng-bento .c-api .vis{min-height:0}}
.eng-bento .c-web{isolation:isolate;min-height:420px;justify-content:flex-start;padding:0;overflow:hidden;border-color:transparent}
.eng-bento .c-web .photo{position:absolute;inset:0;z-index:0;background:url("${import.meta.env.BASE_URL}images/industrial-designers-working-office-medium-shot.jpg") center 45%/cover no-repeat;filter:saturate(.85) contrast(1.05)}
.eng-bento .c-web .site-shade{position:absolute;inset:0;z-index:0;background:linear-gradient(180deg,rgba(10,24,22,.06) 0%,rgba(10,24,22,.14) 35%,rgba(10,24,22,.58) 100%)}
.eng-bento .c-web-content{position:relative;z-index:2;display:flex;flex-direction:column;gap:12px;padding:24px;flex:1;min-height:0;justify-content:flex-start}
.eng-bento .c-web h3{max-width:10em;margin:0;color:#F4FAF8}
.eng-bento .c-web p{color:rgba(244,250,248,.86);margin-top:auto}
.eng-bento .app{background:var(--c-panel);border:1px solid var(--c-line);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:10px;font-size:11px}
.eng-bento .app__bar{display:flex;align-items:center;gap:8px}.eng-bento .app__title{font-weight:800;font-size:12px}
.eng-bento .live{display:inline-flex;align-items:center;gap:5px;font:600 10px/1 var(--font-mono);color:var(--c-accent);margin-right:auto}
.eng-bento .live i{width:6px;height:6px;border-radius:50%;background:var(--c-accent);animation:eng-pulse 1.6s ease-in-out infinite}
.eng-bento .app__export{font:800 10px/1 var(--font-body);padding:6px 10px;border-radius:7px;background:var(--c-accent);color:#06241f;animation:eng-press 9s ease-in-out infinite}
.eng-bento .app__kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.eng-bento .app__kpis div{min-width:0;padding:8px;border-radius:9px;background:color-mix(in srgb,var(--c-fg) 6%,transparent)}
.eng-bento .app__kpis small{display:block;font-size:9.5px;color:var(--c-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.eng-bento .app__kpis b{display:block;font:700 14px/1.3 var(--font-mono);font-variant-numeric:tabular-nums}
.eng-bento .app__chart{position:relative;flex:1;min-height:70px;border-radius:9px;background:repeating-linear-gradient(to bottom,transparent 0 23px,color-mix(in srgb,var(--c-fg) 7%,transparent) 23px 24px),color-mix(in srgb,var(--c-fg) 4%,transparent);overflow:hidden}
.eng-bento .app__bars{position:absolute;inset:8px 8px 0;display:flex;align-items:flex-end;gap:5px}
.eng-bento .app__bars i{flex:1;height:var(--h);border-radius:4px 4px 0 0;background:color-mix(in srgb,var(--c-accent) 36%,transparent);transform-origin:bottom;animation:eng-bar 3.4s ease-in-out var(--d) infinite}
.eng-bento .app__bars i:last-child{background:var(--c-accent)}
.eng-bento .app__line{position:absolute;inset:10px 8px 8px;width:calc(100% - 16px);height:calc(100% - 18px);animation:eng-reveal 7s ease-in-out infinite}
.eng-bento .app__line .stroke{fill:none;stroke:var(--c-fg);stroke-width:2;stroke-linecap:round;vector-effect:non-scaling-stroke}
.eng-bento .app__dot{position:absolute;right:5px;top:6px;width:9px;height:9px;border-radius:50%;background:var(--c-fg);box-shadow:0 0 0 4px color-mix(in srgb,var(--c-fg) 22%,transparent);animation:eng-dotpulse 7s ease-in-out infinite}
.eng-bento .app__cursor{position:absolute;left:30%;top:80%;width:18px;height:22px;z-index:3;opacity:0;filter:drop-shadow(0 3px 3px rgba(0,0,0,.35));animation:eng-cursor 9s ease-in-out infinite}
.eng-bento .app__toast{position:absolute;left:50%;bottom:14px;z-index:2;padding:7px 12px;border-radius:999px;background:var(--c-accent);color:#06241f;font:800 11px/1 var(--font-body);white-space:nowrap;box-shadow:0 10px 20px -8px rgba(0,0,0,.5);opacity:0;transform:translate(-50%,10px);animation:eng-toast 9s ease-in-out infinite}
.eng-bento .site{display:flex;padding:12px 12px 0;background:radial-gradient(120% 90% at 85% 0%,color-mix(in srgb,var(--c-accent) 24%,transparent),transparent 62%),var(--c-panel)}
.eng-bento .browser{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column;background:var(--c-bg);border:1px solid var(--c-line);border-bottom:0;border-radius:11px 11px 0 0;overflow:hidden;box-shadow:0 14px 30px -18px rgba(8,40,36,.5)}
.eng-bento .browser__bar{display:flex;align-items:center;gap:5px;padding:7px 9px;background:var(--c-panel);border-bottom:1px solid var(--c-line)}
.eng-bento .browser__bar i{width:7px;height:7px;border-radius:50%;background:color-mix(in srgb,var(--c-fg) 22%,transparent)}
.eng-bento .url{margin-left:8px;flex:1;max-width:170px;font:500 9.5px/1 var(--font-mono);color:var(--c-muted);background:var(--c-bg);border:1px solid var(--c-line);border-radius:999px;padding:4px 9px}
.eng-bento .browser__view{position:relative;flex:1;min-height:0;overflow:hidden}
.eng-bento .page{position:absolute;left:0;right:0;top:0;padding:10px 12px 14px;display:flex;flex-direction:column;gap:10px;animation:eng-pagescroll 13s ease-in-out infinite}
.eng-bento .p-nav{display:flex;align-items:center;gap:10px;font:600 9px/1 var(--font-body);color:var(--c-muted)}
.eng-bento .p-logo{width:14px;height:14px;border-radius:5px;background:var(--c-accent);margin-right:auto}
.eng-bento .p-cta{font-style:normal;background:var(--c-fg);color:var(--c-bg);padding:5px 8px;border-radius:6px}
.eng-bento .p-hero h4{margin:0;font:800 17px/1.1 var(--font-body);letter-spacing:-.02em}
.eng-bento .p-hero p{margin:5px 0 0;font:500 9.5px/1.4 var(--font-body);color:var(--c-muted)}
.eng-bento .p-actions{display:flex;gap:6px;margin:9px 0 10px}
.eng-bento .p-actions span{font:700 9px/1 var(--font-body);padding:6px 9px;border-radius:6px}
.eng-bento .b1{background:var(--c-accent);color:var(--c-bg)}.eng-bento .b2{border:1px solid var(--c-line);color:var(--c-fg)}
.eng-bento .p-media{height:72px;border-radius:9px;background:linear-gradient(115deg,var(--c-accent),color-mix(in srgb,var(--c-accent) 30%,#fff) 40%,var(--c-accent) 72%);background-size:220% 100%;animation:eng-shine 6s linear infinite;display:flex;align-items:flex-end;gap:6px;padding:8px}
.eng-bento .p-media i{flex:1;height:22px;border-radius:6px;background:rgba(255,255,255,.55)}.eng-bento .p-media i:nth-child(2){height:34px}.eng-bento .p-media i:nth-child(3){height:28px}
.eng-bento .p-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.eng-bento .p-cards div{padding:7px;border:1px solid var(--c-line);border-radius:8px;display:grid;gap:4px}
.eng-bento .p-cards b{width:12px;height:12px;border-radius:4px;background:color-mix(in srgb,var(--c-accent) 55%,transparent)}
.eng-bento .p-cards span{height:4px;border-radius:2px;background:color-mix(in srgb,var(--c-fg) 18%,transparent)}.eng-bento .p-cards span+span{width:60%}
.eng-bento .p-quote{padding:9px 10px;border-radius:9px;background:var(--c-panel);font:600 10px/1.4 var(--font-body)}.eng-bento .p-quote small{display:block;margin-top:3px;font-weight:500;color:var(--c-muted)}
.eng-bento .p-form{display:grid;grid-template-columns:1fr 1fr auto;gap:6px;align-items:center}.eng-bento .p-form span{height:20px;border:1px solid var(--c-line);border-radius:6px}.eng-bento .p-form em{font:700 9px/1 var(--font-body);font-style:normal;background:var(--c-accent);color:var(--c-bg);padding:7px 9px;border-radius:6px}
.eng-bento .badge{position:absolute;z-index:3;display:flex;align-items:center;gap:7px;padding:6px 11px 6px 6px;border-radius:999px;background:var(--c-fg);color:var(--c-bg);font:700 10px/1 var(--font-body);box-shadow:0 10px 20px -8px rgba(0,0,0,.45);animation:eng-bob 4s ease-in-out infinite}
.eng-bento .badge i{width:18px;height:18px;border-radius:50%;background:var(--ok);position:relative}
.eng-bento .badge i::after{content:"";position:absolute;left:6px;top:3.5px;width:4px;height:8px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg)}
.eng-bento .badge--seo{top:20px;right:20px}.eng-bento .badge--speed{bottom:12px;left:22px;animation-delay:-2s}
.eng-bento .shop{display:flex;flex-direction:column;gap:10px;padding:14px;background:var(--c-panel);font-size:11.5px}
.eng-bento .cartbar{display:flex;align-items:center;justify-content:space-between;font-weight:800;font-size:13px}
.eng-bento .cartbadge b{display:inline-grid;place-items:center;min-width:24px;height:24px;padding:0 7px;border-radius:12px;background:var(--amber);color:#2a1a00;font:700 11px/1 var(--font-mono)}
.eng-bento .shop.s1 .cartbadge b{animation:eng-bump .5s}
.eng-bento .item{display:grid;grid-template-columns:38px 1fr auto;gap:10px;align-items:center;padding:8px;border-radius:10px;background:color-mix(in srgb,var(--c-fg) 11%,transparent)}
.eng-bento .thumb{width:38px;height:38px;border-radius:9px}.eng-bento .t1{background:radial-gradient(circle at 30% 25%,rgba(255,255,255,.55),transparent 38%),linear-gradient(140deg,#3b4a52,#10191d)}.eng-bento .t2{background:radial-gradient(circle at 70% 25%,rgba(255,255,255,.5),transparent 40%),linear-gradient(140deg,#f6c25b,#c9761c)}
.eng-bento .item b{display:block;font-weight:700;font-size:12px}.eng-bento .item small{font-size:10px;color:var(--c-muted)}.eng-bento .item em{font:700 12px/1 var(--font-mono);font-style:normal}
.eng-bento .add-wrap{display:grid;grid-template-rows:0fr;transition:grid-template-rows .55s cubic-bezier(.2,.7,.2,1)}.eng-bento .add-wrap>div{min-height:0;overflow:hidden}.eng-bento .shop.s1 .add-wrap{grid-template-rows:1fr}
.eng-bento .total{display:flex;align-items:baseline;justify-content:space-between;font-weight:700}.eng-bento .total b{display:grid;justify-items:end;font:800 18px/1.2 var(--font-mono);font-variant-numeric:tabular-nums}.eng-bento .total b span{grid-area:1/1;transition:opacity .35s}.eng-bento .tot-b{opacity:0}.eng-bento .shop.s1 .tot-b{opacity:1}.eng-bento .shop.s1 .tot-a{opacity:0}
.eng-bento .pay{text-align:center;padding:11px;border-radius:10px;background:var(--c-accent);color:#3a2a00;font-weight:800;transition:transform .15s,filter .15s}.eng-bento .shop[data-step="2"] .pay{transform:scale(.96);filter:brightness(.92)}
.eng-bento .sync{list-style:none;margin:2px 0 0;padding:0;display:grid;gap:8px}.eng-bento .sync li{display:flex;align-items:center;gap:9px;font-weight:600;opacity:.5;transition:opacity .4s}.eng-bento .sync small{margin-left:auto;font:500 10px/1 var(--font-mono);color:var(--c-muted)}
.eng-bento .tick{position:relative;width:17px;height:17px;border-radius:50%;border:1.5px solid color-mix(in srgb,var(--c-fg) 50%,transparent);transition:background .3s,border-color .3s}
.eng-bento .tick::after{content:"";position:absolute;left:5px;top:2px;width:4px;height:8px;border:solid #3a2a00;border-width:0 2px 2px 0;transform:rotate(45deg) scale(0);transition:transform .25s .1s}
.eng-bento .s3 .sy-pay,.eng-bento .s4 .sy-inv,.eng-bento .s5 .sy-ship{opacity:1}
.eng-bento .s3 .sy-pay .tick,.eng-bento .s4 .sy-inv .tick,.eng-bento .s5 .sy-ship .tick{background:var(--c-accent);border-color:var(--c-accent)}
.eng-bento .s3 .sy-pay .tick::after,.eng-bento .s4 .sy-inv .tick::after,.eng-bento .s5 .sy-ship .tick::after{transform:rotate(45deg) scale(1)}
.eng-bento .confirm{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:10px;text-align:center;background:var(--c-bg);opacity:0;pointer-events:none;transition:opacity .45s}
.eng-bento .confirm b{font:800 16px/1.2 var(--font-body)}.eng-bento .confirm small{font-size:11px;color:var(--c-muted)}
.eng-bento .confirm i{position:relative;width:56px;height:56px;border-radius:50%;background:var(--c-accent);transform:scale(.6);transition:transform .5s cubic-bezier(.3,1.6,.5,1) .1s}
.eng-bento .confirm i::after{content:"";position:absolute;left:21px;top:13px;width:12px;height:22px;border:solid #3a2a00;border-width:0 4px 4px 0;transform:rotate(45deg)}
.eng-bento .shop.s6 .confirm{opacity:1}.eng-bento .shop.s6 .confirm i{transform:scale(1)}
.eng-bento .shop-video-card{padding:0;min-height:420px;height:100%;overflow:hidden;background:#071314;border-color:transparent;color:#F4FAF8}
.eng-bento .shop-video-card .shop-video{position:absolute;inset:0;padding:0;margin:0;border:0;border-radius:0;background:#000;min-height:100%;aspect-ratio:auto;z-index:0}
.eng-bento .shop-video__media{width:100%;height:100%;display:block;object-fit:cover;background:#000}
.eng-bento .shop-video-overlay{position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,16,18,.04) 0%,rgba(5,16,18,.10) 35%,rgba(5,16,18,.62) 100%);z-index:1}
.eng-bento .shop-video-content{position:relative;z-index:2;padding:16px 24px 88px;display:flex;flex-direction:column;gap:12px;flex:1;min-height:0;justify-content:flex-start}
.eng-bento .shop-video-card h3{max-width:10em;margin:0;color:#F4FAF8}
.eng-bento .shop-video-card p{color:rgba(244,250,248,.86);margin-top:auto;max-width:24em}
.eng-bento .crm-video-card{padding:0;min-height:420px;overflow:hidden;background:#071314;border-color:transparent}
.eng-bento .crm-video-card .crm-video{position:absolute;inset:0;padding:0;margin:0;border:0;border-radius:0;background:#000;min-height:100%;aspect-ratio:auto;z-index:0}
.eng-bento .crm-video__media{width:100%;height:100%;display:block;object-fit:cover;background:#000}
.eng-bento .crm-video-overlay{position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,16,18,.10) 0%,rgba(5,16,18,.18) 35%,rgba(5,16,18,.72) 100%);z-index:1}
.eng-bento .crm-video-content{position:relative;z-index:2;padding:24px;display:flex;flex-direction:column;gap:12px;flex:1;min-height:0;justify-content:flex-start}
.eng-bento .crm-video-card h3{max-width:10em;margin:0;color:#F3FAF8}
.eng-bento .crm-video-card p{color:rgba(243,250,248,.86);margin-top:auto}
.eng-bento .crm-video-card .link{color:#EAF8F5}
.eng-bento .crm-video-card .link svg{color:#EAF8F5}
.eng-bento .crm-video-card .foot{margin-top:0;padding-top:0;border-top:0}
.eng-bento .crm{display:flex;flex-direction:column;gap:10px}
.eng-bento .crm__tabs{display:flex;gap:6px;flex-wrap:wrap}
.eng-bento .crm__tabs button{font:700 11px/1 var(--font-body);padding:7px 11px;border-radius:999px;border:1px solid var(--c-line);background:transparent;color:var(--c-muted);cursor:pointer;transition:background .25s,color .25s,border-color .25s}
.eng-bento .crm__tabs button[aria-current="true"]{background:var(--c-fg);color:var(--c-bg);border-color:var(--c-fg)}
.eng-bento .crm__track{flex:1;min-height:0;margin:0 -4px;display:flex;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scrollbar-width:none}
.eng-bento .crm__track::-webkit-scrollbar{display:none}
.eng-bento .slide{flex:0 0 100%;min-width:0;padding:0 4px;scroll-snap-align:start;display:flex}.eng-bento .slide>div{flex:1;min-width:0;padding:10px;border-radius:12px;background:var(--c-panel);border:1px solid var(--c-line)}
.eng-bento .kan{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;height:100%}
.eng-bento .kan__col{display:flex;flex-direction:column;gap:6px;min-width:0;padding:8px;border-radius:9px;background:color-mix(in srgb,var(--c-fg) 5%,transparent)}
.eng-bento .kan__col h5{margin:0 0 2px;display:flex;justify-content:space-between;font:800 9.5px/1 var(--font-body);letter-spacing:.06em;text-transform:uppercase;color:var(--c-muted)}
.eng-bento .deal{min-width:0;padding:7px 8px;border-radius:8px;background:var(--c-bg);border:1px solid var(--c-line);font-size:10.5px;line-height:1.3}
.eng-bento .deal b{display:block;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.eng-bento .deal span{font:600 10px/1.2 var(--font-mono);color:var(--c-muted)}
.eng-bento .deal--won{border-color:var(--c-accent)}
.eng-bento .is-active .deal--move{position:relative;z-index:2;animation:eng-hop 7s cubic-bezier(.4,0,.2,1) infinite}
.eng-bento .c360{display:flex;flex-direction:column;gap:10px}.eng-bento .c360__head{display:flex;align-items:center;gap:10px}
.eng-bento .avatar{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:linear-gradient(140deg,var(--c-accent),#F0B44C);color:#06241f;font:800 12px/1 var(--font-body)}
.eng-bento .c360__head b{display:block;font-size:12.5px}.eng-bento .c360__head small{font-size:10.5px;color:var(--c-muted)}
.eng-bento .tag{margin-left:auto;padding:5px 9px;border-radius:999px;font:800 9.5px/1 var(--font-body);background:color-mix(in srgb,var(--amber) 35%,transparent);color:var(--c-fg)}
.eng-bento .tl{list-style:none;margin:0;padding:0 0 0 14px;display:grid;gap:8px;border-left:2px solid var(--c-line)}
.eng-bento .tl li{position:relative;font-size:11px;line-height:1.3}.eng-bento .tl li::before{content:"";position:absolute;left:-20px;top:3px;width:8px;height:8px;border-radius:50%;background:var(--c-accent);box-shadow:0 0 0 3px var(--c-panel)}.eng-bento .tl small{display:block;color:var(--c-muted);font-size:10px}
.eng-bento .is-active .tl li{animation:eng-slidein .5s cubic-bezier(.2,.7,.2,1) both}.eng-bento .is-active .tl li:nth-child(2){animation-delay:.18s}.eng-bento .is-active .tl li:nth-child(3){animation-delay:.36s}
.eng-bento .fc{display:flex;flex-direction:column;gap:8px;height:100%}.eng-bento .fc__top{display:flex;align-items:baseline;gap:8px}
.eng-bento .fc__top b{font:800 22px/1 var(--font-mono);letter-spacing:-.02em}.eng-bento .fc__top small{color:var(--c-muted);font-size:10.5px}.eng-bento .fc__top em{margin-left:auto;font:800 10px/1 var(--font-body);font-style:normal;padding:5px 8px;border-radius:999px;background:color-mix(in srgb,var(--ok) 28%,transparent)}
.eng-bento .fc__bars{flex:1;min-height:54px;display:flex;align-items:flex-end;gap:7px;padding-top:6px}
.eng-bento .fc__bars div{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:stretch;gap:4px;font:500 9px/1 var(--font-mono);color:var(--c-muted);text-align:center}
.eng-bento .fc__bars i{display:block;height:var(--h);border-radius:5px 5px 0 0;background:color-mix(in srgb,var(--c-accent) 45%,transparent);transform-origin:bottom}
.eng-bento .fc__bars div:last-child i{background:var(--c-accent)}
.eng-bento .is-active .fc__bars i{animation:eng-grow .8s cubic-bezier(.2,.7,.2,1) both}.eng-bento .is-active .fc__bars div:nth-child(2) i{animation-delay:.08s}.eng-bento .is-active .fc__bars div:nth-child(3) i{animation-delay:.16s}.eng-bento .is-active .fc__bars div:nth-child(4) i{animation-delay:.24s}.eng-bento .is-active .fc__bars div:nth-child(5) i{animation-delay:.32s}.eng-bento .is-active .fc__bars div:nth-child(6) i{animation-delay:.4s}
.eng-bento .chat{display:flex;flex-direction:column;gap:10px;padding:12px;background:var(--c-panel);border:1px solid var(--c-line);border-radius:14px;font-size:12px}
.eng-bento .chat__head{display:flex;align-items:center;gap:8px;font-weight:800}
.eng-bento .spark{position:relative;width:22px;height:22px;border-radius:7px;background:conic-gradient(from 200deg,var(--c-accent),#9AF0E2,var(--amber),var(--c-accent))}.eng-bento .spark::after{content:"";position:absolute;inset:5px;background:#08191A;clip-path:polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%)}
.eng-bento .chat__head small{margin-left:auto;display:flex;align-items:center;gap:5px;font:600 10px/1 var(--font-body);color:var(--c-muted)}.eng-bento .chat__head small i{width:6px;height:6px;border-radius:50%;background:var(--ok)}
.eng-bento .chat__body{flex:1;min-height:0;display:flex;flex-direction:column;gap:8px;overflow:hidden;transition:opacity .4s}.eng-bento .chat.out .chat__body{opacity:0}
.eng-bento .msg{max-width:90%;padding:8px 11px;border-radius:12px;line-height:1.4;opacity:0;transform:translateY(6px);transition:opacity .3s,transform .3s}
.eng-bento .msg--user{align-self:flex-end;background:var(--c-accent);color:#06241f;font-weight:600;border-bottom-right-radius:4px}.eng-bento .msg--bot{align-self:flex-start;background:color-mix(in srgb,var(--c-fg) 10%,transparent);border-bottom-left-radius:4px}
.eng-bento .chat.p1 .msg--user,.eng-bento .chat.p2 .msg--bot{opacity:1;transform:none}
.eng-bento .typing{display:none;gap:4px;padding:3px 0}.eng-bento .typing i{width:6px;height:6px;border-radius:50%;background:var(--c-muted);animation:eng-typing 1s ease-in-out infinite}.eng-bento .typing i:nth-child(2){animation-delay:.15s}.eng-bento .typing i:nth-child(3){animation-delay:.3s}
.eng-bento .chat.p2 .typing{display:flex}.eng-bento .chat.p3 .typing{display:none}
.eng-bento [data-bot]{display:none}.eng-bento .chat.p3 [data-bot]{display:inline}
.eng-bento .chat.p1:not(.p2) [data-user]::after,.eng-bento .chat.p3:not(.p4) [data-bot]::after{content:"";display:inline-block;width:1.5px;height:1em;margin-left:2px;vertical-align:-2px;background:currentColor;animation:eng-blink 1s steps(2) infinite}
.eng-bento .recs{display:grid;gap:6px}
.eng-bento .rec{display:grid;grid-template-columns:1fr auto;gap:2px 8px;padding:7px 10px;border-radius:10px;background:color-mix(in srgb,var(--c-fg) 7%,transparent);border:1px solid var(--c-line);opacity:0;transform:translateY(10px);transition:opacity .4s,transform .4s;transition-delay:calc(var(--i)*.15s)}
.eng-bento .rec b{font-size:11.5px}.eng-bento .rec small{grid-column:1;font-size:10px;color:var(--c-muted)}.eng-bento .rec em{grid-column:2;grid-row:1/3;align-self:center;font:700 12px/1 var(--font-mono);font-style:normal;color:var(--c-accent)}
.eng-bento .rec .bar{grid-column:1/-1;position:relative;height:3px;margin-top:4px;border-radius:3px;background:color-mix(in srgb,var(--c-fg) 12%,transparent);overflow:hidden}
.eng-bento .rec .bar::after{content:"";position:absolute;inset:0;width:0;background:var(--c-accent);transition:width .9s cubic-bezier(.2,.7,.2,1) .35s}
.eng-bento .chat.p4 .rec{opacity:1;transform:none}.eng-bento .chat.p4 .rec .bar::after{width:var(--w)}
.eng-bento .srcs{display:flex;gap:6px;flex-wrap:wrap;opacity:0;transition:opacity .5s .6s}.eng-bento .srcs span{font:600 9.5px/1 var(--font-body);padding:5px 8px;border-radius:999px;border:1px solid var(--c-line);color:var(--c-muted)}.eng-bento .chat.p4 .srcs{opacity:1}
.eng-bento .chat__input{display:flex;align-items:center;gap:8px;padding:7px 7px 7px 12px;border-radius:12px;border:1px solid var(--c-line);background:color-mix(in srgb,var(--c-fg) 5%,transparent);color:var(--c-muted);font-size:11.5px}
.eng-bento .send{margin-left:auto;display:grid;place-items:center;width:24px;height:24px;border-radius:8px;background:var(--c-accent);color:#06241f;font-weight:800}
.eng-bento .api{display:grid;place-items:center;padding:8px;background:var(--c-panel);border:1px solid var(--c-line);border-radius:14px}.eng-bento .api svg{display:block;width:100%;height:100%;max-height:160px}
.eng-bento .api .ln{fill:none;stroke:color-mix(in srgb,var(--c-fg) 40%,transparent);stroke-width:1.5;stroke-dasharray:3 4;animation:eng-flow 1s linear infinite}
.eng-bento .api .node{fill:var(--c-bg);stroke:color-mix(in srgb,var(--c-fg) 24%,transparent);stroke-width:1}.eng-bento .api text{font-family:var(--font-body);font-weight:700;font-size:10px;fill:var(--c-fg)}.eng-bento .api .sub{font-size:8px;font-weight:500;fill:var(--c-muted)}
.eng-bento .api .hub{fill:var(--c-accent)}.eng-bento .api .hubt{fill:var(--c-bg)}.eng-bento .api .hubring{fill:none;stroke:var(--c-accent);stroke-width:1.5;transform-box:fill-box;transform-origin:center;animation:eng-ring 2.6s ease-out infinite}
.eng-bento .api .pulse{fill:var(--amber)}.eng-bento .api .ok{fill:var(--ok);transform-box:fill-box;transform-origin:center;animation:eng-pulse 2s ease-in-out infinite}
@keyframes eng-pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(.7)}}
@keyframes eng-kenburns{from{transform:scale(1.04) translate3d(0,0,0)}to{transform:scale(1.15) translate3d(-2.5%,-2%,0)}}
@keyframes eng-bar{0%,100%{transform:scaleY(.5)}50%{transform:scaleY(1)}}
@keyframes eng-reveal{0%{clip-path:inset(0 100% 0 0);opacity:1}30%{clip-path:inset(0 0 0 0)}90%{clip-path:inset(0 0 0 0);opacity:1}99%{clip-path:inset(0 0 0 0);opacity:0}100%{clip-path:inset(0 100% 0 0);opacity:0}}
@keyframes eng-dotpulse{0%,28%{opacity:0;transform:scale(.4)}34%,90%{opacity:1;transform:scale(1)}99%,100%{opacity:0;transform:scale(1)}}
@keyframes eng-cursor{0%{left:28%;top:84%;opacity:0}8%{opacity:1}34%{left:84%;top:5%;transform:scale(1)}38%{left:84%;top:5%;transform:scale(.8)}42%{left:84%;top:5%;transform:scale(1)}70%{left:55%;top:56%;opacity:1}88%{left:40%;top:70%;opacity:0}100%{left:28%;top:84%;opacity:0}}
@keyframes eng-press{0%,36%,46%,100%{transform:scale(1);filter:none}40%{transform:scale(.9);filter:brightness(.9)}}
@keyframes eng-toast{0%,42%{opacity:0;transform:translate(-50%,10px)}48%,80%{opacity:1;transform:translate(-50%,0)}88%,100%{opacity:0;transform:translate(-50%,10px)}}
@keyframes eng-pagescroll{0%,10%{transform:translateY(0)}38%,50%{transform:translateY(calc(var(--max,200px) * -.5))}78%,90%{transform:translateY(calc(var(--max,200px) * -1))}100%{transform:translateY(0)}}
@keyframes eng-shine{to{background-position:220% 0}}
@keyframes eng-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes eng-bump{0%{transform:scale(1)}40%{transform:scale(1.4)}100%{transform:scale(1)}}
@keyframes eng-hop{0%,16%{transform:none;box-shadow:none;opacity:1}26%{transform:translateY(-3px) scale(1.06) rotate(-1.5deg);box-shadow:0 12px 18px -8px rgba(0,0,0,.4)}46%{transform:translate(calc(100% + 24px),-3px) scale(1.06) rotate(1.5deg);box-shadow:0 12px 18px -8px rgba(0,0,0,.4)}54%,88%{transform:translateX(calc(100% + 24px));box-shadow:0 0 0 2px var(--c-accent);opacity:1}94%{transform:translateX(calc(100% + 24px));opacity:0}95%{transform:none;box-shadow:none;opacity:0}100%{transform:none;box-shadow:none;opacity:1}}
@keyframes eng-slidein{from{opacity:0;transform:translateX(16px)}}@keyframes eng-grow{from{transform:scaleY(0)}}
@keyframes eng-typing{0%,100%{transform:translateY(0);opacity:.5}50%{transform:translateY(-4px);opacity:1}}@keyframes eng-blink{50%{opacity:0}}
@keyframes eng-flow{to{stroke-dashoffset:-14}}@keyframes eng-ring{0%{transform:scale(.95);opacity:.7}100%{transform:scale(1.5);opacity:0}}
@media (prefers-reduced-motion: reduce){.eng-bento *,.eng-bento *::before,.eng-bento *::after{animation:none!important;transition:none!important}.eng-bento .api .pulse{display:none}.eng-bento .app__cursor{display:none}}
        `}</style>
        <div className="wrap" ref={bentoRef}>
          <header className="head">
            <p className="eyebrow"><span></span>What we build</p>
            <h2>Engineering Solutions Built Around Your Business</h2>
            <p className="lede">From new digital products to legacy modernization, we build software, integrations, and technical systems around how your business actually works.</p>
          </header>
          <div className="grid" aria-label="Engineering solutions">
            <article className="card tone-ink c-web">
              <div className="photo" aria-hidden="true"></div>
              <div className="site-shade" aria-hidden="true"></div>
              <div className="c-web-content">
                <h3>Web Applications &amp;<br />Custom Software</h3>
                <p>Build scalable web apps and internal tools tailored to your workflows and operations.</p>
              </div>
            </article>

            <article className="card tone-paper c-sites">
              <div className="site-bg" aria-hidden="true" style={{ backgroundImage: `url('${import.meta.env.BASE_URL}images/e-commerce-iamge.jpg')` }}></div>
              <div className="site-shade" aria-hidden="true"></div>
              <div className="c-sites-content">
                <h3>eCommerce &amp;<br />Marketplace Solutions</h3>
                <p>Build conversion-focused storefronts with smooth buying flows and connected operations.</p>
              </div>
            </article>

            <article className="card c-shop shop-video-card">
              <div className="vis shop-video">
                <video
                  className="shop-video__media"
                  src={`${import.meta.env.BASE_URL}images/2072e941c9e055b17fd31f443fcd863b_720w.mp4`}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />
              </div>
              <div className="shop-video-overlay" aria-hidden="true"></div>
              <div className="shop-video-content">
                <h3>Corporate Websites &amp;<br />Digital Platforms</h3>
                <p>Create fast, credible digital platforms that present your brand clearly and generate leads.</p>
              </div>
            </article>

            <article className="card tone-mint c-crm crm-video-card">
              <div className="vis crm-video">
                <video
                  className="crm-video__media"
                  src={`${import.meta.env.BASE_URL}images/crm-video.mp4`}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />
              </div>
              <div className="crm-video-overlay" aria-hidden="true"></div>
              <div className="crm-video-content">
                <h3>CRM &amp; Business<br />System Engineering</h3>
                <p>Centralize customer data, pipelines, and team workflows in one reliable business system.</p>
              </div>
            </article>

            <article className="card tone-night c-ai">
              <div className="site-bg" aria-hidden="true" style={{ backgroundImage: `url('${import.meta.env.BASE_URL}images/genex-marketing-ai.jpg')` }}></div>
              <div className="site-shade" aria-hidden="true"></div>
              <div className="c-ai-content">
                <h3>AI-Led Engineering<br />Products</h3>
                <p>Build intelligent product experiences with AI features that help users act faster and smarter.</p>
              </div>
            </article>

            <article className="card tone-sand c-api">
              <div className="site-bg" aria-hidden="true" style={{ backgroundImage: `url('${import.meta.env.BASE_URL}images/${encodeURIComponent('api-interface 2.jpg')}')` }}></div>
              <div className="site-shade" aria-hidden="true"></div>
              <div className="c-api-content">
                <h3>API Integrations &amp;<br />Modernization</h3>
                <p>Connect platforms and modernize legacy systems so data flows securely and reliably.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =========================================================
          04. HOW WE WORK
         ========================================================= */}
      <section className="how-we-work-ai">
        <style>{`
.how-we-work-ai{min-height:100vh;display:flex;align-items:center;padding:4vh 0;background:radial-gradient(circle at 85% 70%,#12948a66,transparent 55%),#06403f;color:#eef2ff;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;overflow:hidden}
.how-we-work-ai *{box-sizing:border-box}
.how-we-work-ai .wrap{width:100%;max-width:1720px;margin-inline:auto;padding-left:24px;padding-right:40px}
.how-we-work-ai .top{display:grid;grid-template-columns:1.05fr .95fr;gap:56px;align-items:start;margin-bottom:4vh}
.how-we-work-ai .top .label{color:#12e6c8;font-size:13px;font-weight:700;letter-spacing:.2em;margin-bottom:14px}
.how-we-work-ai h2{font-size:clamp(28px,min(3.4vw,6vh),46px);line-height:1.18;margin:0;font-weight:700}
.how-we-work-ai .top>p{color:#d3eeea;line-height:1.75;font-size:17px;padding-top:34px;margin:0}
@media(max-width:860px){.how-we-work-ai .top>p{padding-top:0}}
.how-we-work-ai .body{display:grid;grid-template-columns:.9fr 1.1fr;gap:56px;align-items:center}
.how-we-work-ai ul{list-style:none;display:grid;gap:min(34px,4vh);padding:0;margin:0;padding-left:24px}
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
@media(min-width:1024px){.how-we-work-ai .wrap{padding-left:5.7vw;padding-right:8vw;}}
@media(max-width:860px){.how-we-work-ai{min-height:auto;display:block;padding:56px 0}.how-we-work-ai .top,.how-we-work-ai .body{grid-template-columns:1fr;gap:28px}.how-we-work-ai .top{margin-bottom:36px}.how-we-work-ai .wrap{padding-left:24px;padding-right:32px}}
@media(prefers-reduced-motion:reduce){.how-we-work-ai .how-item{opacity:1;transform:none;animation:none !important}}
        `}</style>
        <div className="wrap" ref={howRef}>
          <div className="top">
            <div>
              <p className="label">HOW WE WORK</p>
              <h2>A Clear Workflow From Scope to Support</h2>
            </div>
            <p>Every engagement follows a structured delivery flow so you always know what is being built, what is next, and what success looks like.</p>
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
                    {toTitleCase(stage.title.replace(/^\d+\s*[–-]\s*/, ''))}
                  </div>
                </li>
              ))}
            </ul>
            <div className="art">
              <div className="cut back">
                <img src={`${import.meta.env.BASE_URL}images/futuristic-technology-concept.jpg`} alt="" />
              </div>
              <div className="cut front">
                <img src={`${import.meta.env.BASE_URL}images/futuristic-technology-concept.jpg`} alt="Futuristic technology concept representing modern engineering systems" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          06. FEATURED ENGINEERING WORK
         ========================================================= */}
      <section id="work" className="scroll-mt-20 bg-white py-20 lg:py-25">
        <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="max-w-[760px]">
            <p className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.13em] text-accent">
              <span className="h-1.5 w-5 rounded-full bg-accent" />
              SELECTED ENGINEERING WORK
            </p>
            <h2 className="mt-4 max-w-[720px] font-heading text-[34px] font-bold leading-[1.16] tracking-[-1.2px] text-ink md:text-[42px]">
              From Technical Friction to Working Systems
            </h2>
            <p className="mt-5 max-w-[590px] text-sm leading-7 text-muted">
              See how engineering can turn fragile workflows, disconnected systems, and outdated technology into dependable platforms built for growth.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
            {[
              {
                title: 'Legacy Workflow Modernization',
                description: 'Replaced spreadsheet-driven operations with a scalable internal platform built around the teamâ€™s real workflow.',
                image: `${import.meta.env.BASE_URL}images/capability-engineering.jpg`,
                imageAlt: 'Engineers planning a modern software system',
                className: 'md:col-span-2 lg:col-span-4 min-h-[390px]',
                titleClass: 'text-[26px] sm:text-[30px] tracking-[-0.8px]',
              },
              {
                title: 'Commerce & System Integration',
                description: 'Connected storefront, payments, inventory, and operations so data moved reliably without manual sync work.',
                image: `${import.meta.env.BASE_URL}images/case-study-mobile-commerce.png`,
                imageAlt: 'Mobile commerce experience on a smartphone',
                className: 'md:col-span-2 lg:col-span-2 min-h-[390px]',
                titleClass: 'text-[23px] tracking-[-0.6px]',
              },
              {
                title: 'Business System Engineering',
                description: 'Centralized customer, operations, and team workflows into one connected system with a single source of truth.',
                image: `${import.meta.env.BASE_URL}images/capability-strategy.jpg`,
                imageAlt: 'Team reviewing business systems and workflows',
                className: 'md:col-span-1 lg:col-span-3 min-h-[330px]',
                titleClass: 'text-[22px] tracking-[-0.6px]',
              },
              {
                title: 'Cloud Modernization & Release Reliability',
                description: 'Modernized infrastructure and delivery pipelines to make releases safer, performance steadier, and scaling predictable.',
                image: `${import.meta.env.BASE_URL}images/futuristic-technology-concept.jpg`,
                imageAlt: 'Futuristic technology concept representing cloud systems',
                className: 'md:col-span-1 lg:col-span-3 min-h-[330px]',
                titleClass: 'text-[22px] tracking-[-0.6px]',
              },
            ].map((item) => (
              <article
                key={item.title}
                onClick={() => onNavigate('case-studies')}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onNavigate('case-studies');
                  }
                }}
                role="link"
                aria-label={`Open ${item.title} case study`}
                tabIndex={0}
                className={`group relative isolate flex cursor-pointer flex-col overflow-hidden rounded-[8px] border border-line bg-[#1e302d] ${item.className} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2`}
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="absolute inset-0 z-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
                />
                <div aria-hidden="true" className="absolute inset-0 z-[1] bg-gradient-to-t from-[#111b1a]/95 via-[#111b1a]/40 to-[#111b1a]/10" />
                <div className="relative z-10 mt-auto p-6 sm:p-7">
                  <h3 className={`font-heading font-semibold leading-tight text-white ${item.titleClass}`}>
                    {item.title}
                  </h3>
                  <p className="mt-3 line-clamp-2 max-w-[52ch] text-sm leading-6 text-white/90">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          07. ENGAGEMENT MODELS
         ========================================================= */}
      <section id="engagement-models" className="scroll-mt-24 border-b border-line bg-[#F4F9F9] py-16 lg:py-24">
        <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div ref={engagementRef} className="max-w-3xl" style={{ opacity: engagementSeen ? 1 : 0, transition: reduceMotion ? 'none' : 'opacity 700ms ease-out' }}>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0A8F84]">FLEXIBLE WAYS TO WORK WITH US</p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#12383A] md:text-4xl lg:text-5xl">Choose the Engineering Approach That Fits Your Stage</h2>
            <p className="mt-4 text-base leading-relaxed text-[#56706F] md:text-lg">Whether you're launching something new, modernizing an existing system, or need continuous engineering support, choose the model that fits the work ahead.</p>
          </div>

          <div className="relative mt-12">
            <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {engagementModels.map((model, idx) => {
                const seen = engagementCardsSeen[idx];
                return (
                  <article key={model.id} ref={(el) => { engagementCardRefs.current[idx] = el; }} data-eng-index={idx} onClick={() => setSelectedEngagement(idx)} className="group/card relative flex h-full min-w-0 cursor-pointer flex-col rounded-[8px] bg-white p-[14px] transition-[background-color,transform,box-shadow] duration-300 ease-[ease] hover:-translate-y-[6px] hover:shadow-[0_20px_50px_rgba(0,0,0,0.18)] sm:p-5" style={{ opacity: reduceMotion ? 1 : seen ? 1 : 0, transform: reduceMotion ? 'none' : seen ? 'translateY(0)' : 'translateY(30px)', transitionProperty: reduceMotion ? 'background-color, transform, box-shadow, border-color' : 'background-color, opacity, transform, box-shadow, border-color', transitionDuration: reduceMotion ? '300ms' : '300ms, 700ms, 700ms, 300ms, 300ms', transitionTimingFunction: 'ease, ease, ease-out, ease, ease', transitionDelay: reduceMotion ? '0ms' : seen ? `${idx * 120}ms` : '0ms' }}>
                    {model.popular && <div className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2 rounded-full bg-[#0F8277] px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md">{model.badge}</div>}
                    <div className="relative h-[210px] overflow-hidden rounded-[12px] bg-[#132b2a]" style={{ backgroundImage: 'radial-gradient(circle at 50% 40%, rgba(45,212,191,0.16), transparent 65%)' }}>
                      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-60" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)', backgroundSize: '18px 18px' }} />
                      <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-[58px] h-px bg-gradient-to-r from-transparent via-[rgba(94,234,212,0.28)] to-transparent" />
                      <div aria-hidden="true" className="pointer-events-none absolute inset-x-10 bottom-[44px] h-px bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.10)] to-transparent" />
                      <div aria-hidden="true" className="pointer-events-none absolute inset-0 transition-shadow duration-300 group-hover/card:shadow-[inset_0_0_80px_rgba(0,128,128,0.08)]" />
                      {idx === 0 && (
                        <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                          <div className="relative flex items-center justify-center">
                            <span className="absolute h-[168px] w-[168px] rounded-full border border-[rgba(0,128,128,0.10)]" style={{ animation: (!reduceMotion && seen) ? 'engRingPulse 3s ease-in-out infinite' : 'none' }} />
                            <span className="absolute h-[168px] w-[168px] rounded-full" style={{ animation: (!reduceMotion && seen) ? 'engOrbit 6s linear infinite' : 'none' }}><span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-[#70f0dc] shadow-[0_0_12px_rgba(112,240,220,0.8)]" /></span>
                            <span className="absolute h-[128px] w-[128px] rounded-full border border-[rgba(0,128,128,0.16)]" style={{ animation: (!reduceMotion && seen) ? 'engRingPulse 3s ease-in-out infinite 0.2s' : 'none' }} />
                            <span className="absolute h-[94px] w-[94px] rounded-full border border-[rgba(0,128,128,0.24)]" style={{ animation: (!reduceMotion && seen) ? 'engRingPulse 3s ease-in-out infinite 0.4s' : 'none' }} />
                            <span className="absolute h-[72px] w-[72px] rounded-[20px] bg-[rgba(0,128,128,0.12)] blur-xl transition-all duration-300 group-hover/card:bg-[rgba(0,128,128,0.20)] group-hover/card:blur-2xl" />
                            <div className="relative flex h-[72px] w-[72px] items-center justify-center rounded-[20px] text-white shadow-[0_10px_30px_rgba(0,128,128,0.28)] transition-shadow duration-300 group-hover/card:shadow-[0_14px_36px_rgba(0,128,128,0.34)]" style={{ background: 'linear-gradient(135deg, #2AA7A0 0%, #0F7F78 100%)' }}>
                              <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></svg>
                            </div>
                          </div>
                        </div>
                      )}
                      {idx === 1 && (
                        <div aria-hidden="true" className="absolute inset-0">
                          <svg viewBox="0 0 320 200" className="absolute inset-0 h-full w-full">
                            <defs><radialGradient id="globeFadeTe" cx="50%" cy="45%" r="50%"><stop offset="0%" stopColor="#0F8277" stopOpacity="0.9" /><stop offset="100%" stopColor="#0F8277" stopOpacity="0.15" /></radialGradient></defs>
                            <g style={{ transformOrigin: '160px 105px', animation: (!reduceMotion && seen) ? 'engGlobeSpin 28s linear infinite' : 'none' }}>
                              <ellipse cx="160" cy="105" rx="72" ry="72" fill="none" stroke="rgba(0,128,128,0.16)" /><ellipse cx="160" cy="105" rx="72" ry="28" fill="none" stroke="rgba(0,128,128,0.20)" /><ellipse cx="160" cy="105" rx="72" ry="52" fill="none" stroke="rgba(0,128,128,0.12)" /><ellipse cx="160" cy="105" rx="28" ry="72" fill="none" stroke="rgba(0,128,128,0.16)" /><line x1="88" y1="105" x2="232" y2="105" stroke="rgba(0,128,128,0.12)" />
                              {[[130,70],[160,58],[190,72],[210,100],[196,138],[160,152],[124,136],[108,100],[145,92],[178,92],[160,118],[145,126],[176,126]].map(([cx,cy],p) => (<circle key={p} cx={cx} cy={cy} r={p % 3 === 0 ? 2.2 : 1.5} fill="url(#globeFadeTe)" opacity={0.8 - (p % 4) * 0.08} />))}
                            </g>
                            <path d="M86 66 C 110 72, 128 84, 145 96" fill="none" stroke="rgba(0,128,128,0.35)" strokeDasharray="3 4" /><path d="M246 78 C 225 84, 205 92, 190 100" fill="none" stroke="rgba(0,128,128,0.35)" strokeDasharray="3 4" /><path d="M232 150 C 210 145, 190 136, 176 126" fill="none" stroke="rgba(0,128,128,0.35)" strokeDasharray="3 4" />
                            <circle cx="145" cy="96" r="3" fill="#0F8277" /><circle cx="190" cy="100" r="3" fill="#0F8277" /><circle cx="176" cy="126" r="3" fill="#0F8277" />
                          </svg>
                          {[{ label: 'Design', style: { left: '18px', top: '44px' } as React.CSSProperties, delay: '0s' }, { label: 'Engineering', style: { right: '14px', top: '56px' } as React.CSSProperties, delay: '0.6s' }, { label: 'Growth', style: { right: '28px', bottom: '26px' } as React.CSSProperties, delay: '1.2s' }].map((pin) => (
                            <span key={pin.label} className="absolute inline-flex items-center gap-1.5 rounded-full border border-[#cfe0dc] bg-white/95 px-2.5 py-1 text-[11px] text-ink shadow-sm" style={{ ...pin.style, animation: (!reduceMotion && seen) ? `engPinFloat 4s ease-in-out infinite ${pin.delay}` : 'none' }}><span className="h-1.5 w-1.5 rounded-full bg-accent" />{pin.label}</span>
                          ))}
                        </div>
                      )}
                      {idx === 2 && (
                        <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                          <svg viewBox="0 0 240 150" className="h-[170px] w-[240px]">
                            {Array.from({ length: 25 }).map((_, tick) => { const angle = -180 + (tick * 180) / 24; const rad = (angle * Math.PI) / 180; const cx = 120; const cy = 110; const inner = 58; const outer = tick % 2 === 0 ? 78 : 70; const x1 = cx + inner * Math.cos(rad); const y1 = cy + inner * Math.sin(rad); const x2 = cx + outer * Math.cos(rad); const y2 = cy + outer * Math.sin(rad); const active = tick >= 14; return <line key={tick} x1={x1} y1={y1} x2={x2} y2={y2} stroke={active ? '#0F8277' : 'rgba(23,59,56,0.22)'} strokeWidth={active ? 2.2 : 1.4} strokeLinecap="round" />; })}
                            <path d="M44 110 A 76 76 0 0 1 196 110" fill="none" stroke="rgba(23,59,56,0.10)" strokeWidth="8" strokeLinecap="round" /><path d="M44 110 A 76 76 0 0 1 196 110" fill="none" stroke="rgba(0,128,128,0.35)" strokeWidth="8" strokeLinecap="round" strokeDasharray="170 240" />
                            <g style={{ transformOrigin: '120px 110px', transform: (!reduceMotion && seen) ? undefined : 'rotate(-18deg)', animation: (!reduceMotion && seen) ? 'engNeedleSweep 6s ease-in-out infinite alternate' : 'none' }}><line x1="120" y1="110" x2="178" y2="110" stroke="#0F8277" strokeWidth="2.5" strokeLinecap="round" /><circle cx="120" cy="110" r="5" fill="#0F8277" /></g>
                            <circle cx="176" cy="82" r="5" fill="#0F8277" /><circle cx="176" cy="82" r="9" fill="rgba(0,128,128,0.12)" />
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
                          <li key={feat} className="flex items-start gap-[10px] text-[14px] leading-6 text-[#445552]"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg><span>{feat}</span></li>
                        ))}
                      </ul>
                      <div className="mt-auto pt-5">
                        <button onClick={(e) => { e.stopPropagation(); onBookCall(); }} className="group/btn inline-flex w-full items-center justify-between px-1 py-[13px] text-[14px] font-semibold text-accent transition-colors duration-200 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2">
                          <span>{model.cta}</span>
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

      {/* =========================================================
          08. PRACTICAL ANSWERS BEFORE YOU START (FAQ)
         ========================================================= */}
      <section id="faq" className="border-b border-line bg-ivory py-16 lg:py-24">
        <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div className="max-w-[520px]">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">FAQ</p>
              <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.12] tracking-[-1.2px] text-ink md:text-[42px]">
                Practical Answers Before You Start
              </h2>
              <p className="mt-4 max-w-[440px] text-[15px] leading-7 text-muted md:text-[16px]">
                Straightforward answers about working with existing systems, new builds, integrations, timelines, ownership, and ongoing support.
              </p>
              <button onClick={onBookCall} className="mt-8 inline-flex items-center gap-2 rounded-[8px] bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#006969]">
                Talk to Us
                <Icon name="arrow" className="h-4 w-4 -rotate-45" />
              </button>
            </div>

            <div className="divide-y divide-[#e7e3dc] border-y border-[#e7e3dc]">
              {faqs.map((faq, idx) => {
                const isOpen = !!openFaq[idx];
                return (
                  <div key={faq.question} className="bg-transparent">
                    <button
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left"
                    >
                      <span className="font-heading text-[18px] font-semibold leading-[1.35] tracking-[-0.3px] text-[#1f3a37] md:text-[20px]">
                        {faq.question}
                      </span>
                      <span className={`shrink-0 text-accent transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
                        <Icon name="chevron-down" className="h-5 w-5" />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="pb-6 pr-10 text-[15px] leading-7 text-muted">
                        {faq.answer}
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
          09. FINAL CTA
         ========================================================= */}
      <section className="relative isolate overflow-hidden border-t border-[#dec6a1] bg-[#112c29] py-20 lg:py-26 text-ivory">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-72 -left-60 -z-10 h-[700px] w-[700px] rounded-full border-[70px] border-[#224d47]/50 before:absolute before:inset-10 before:rounded-full before:border before:border-[#224d47]/50"
        />

        <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw] text-center">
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
              No obligation Â· 30-minute discovery call with our principal engineers.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
