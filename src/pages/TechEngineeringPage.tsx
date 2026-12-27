import { useEffect, useRef, useState } from 'react';
import { Icon } from '../components/icons';
import { PageId } from '../types';

interface PageProps {
  onNavigate: (page: PageId) => void;
  onBookCall: () => void;
}

function AccentLastTwo({ text, className = 'text-accent' }: { text: string; className?: string }) {
  const words = text.trim().split(/\s+/);
  const cut = Math.max(0, words.length - 2);
  return (
    <>
      {cut > 0 ? `${words.slice(0, cut).join(' ')} ` : ''}
      <span className={className}>{words.slice(cut).join(' ')}</span>
    </>
  );
}

export function TechEngineeringPage({ onNavigate, onBookCall }: PageProps) {
  // Section 02 Friction Selection State
  const [activeFrictionIndex, setActiveFrictionIndex] = useState(0);

  // Section 04 What You Get Active Deliverable State
  const [activeDeliverableIndex, setActiveDeliverableIndex] = useState(0);

  // Section 05 How We Work Stepper State
  const [activeWorkStage, setActiveWorkStage] = useState(0);

  // Section 09 Home-Style CTA Form State
  const [ctaScope, setCtaScope] = useState('Web Applications & Custom Software');
  const [ctaSubmitted, setCtaSubmitted] = useState(false);
  const [ctaSaveError, setCtaSaveError] = useState(false);

  const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Section 08 FAQ Accordion State (5 focused questions)
  const [openFaq, setOpenFaq] = useState<Record<number, boolean>>({
    0: true,
    1: false,
    2: false,
    3: false,
    4: false,
  });

  const [whySeen, setWhySeen] = useState(false);
  const [whyGaugeStep, setWhyGaugeStep] = useState(0);
  const [whyGaugePaused, setWhyGaugePaused] = useState(false);
  const whyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = whyRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setWhySeen(true); return; }
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setWhySeen(true); io.disconnect(); } }, { threshold: 0.14 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!whySeen || whyGaugePaused || reduceMotion) return;
    const timer = window.setInterval(() => {
      setWhyGaugeStep((prev) => (prev + 1) % 6);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [whySeen, whyGaugePaused, reduceMotion]);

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
      decor: true,
      decorClass: 'bg-[#0B9E8E]/10',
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
      decorClass: 'bg-[#0EA89A]/35',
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
      description:
        'We audit your goals, workflows, and systems to define the right build. Then we lock scope, architecture, and milestones before development starts.',
    },
    {
      number: '02',
      title: 'Milestone-Driven Build & Integration',
      description:
        'We build in staged releases with working demos you can review early. This keeps feedback fast and progress visible at every step.',
    },
    {
      number: '03',
      title: 'Testing, Hardening & Launch Readiness',
      description:
        'We test core journeys, performance, and security before release. Edge cases are resolved so launch day stays smooth and predictable.',
    },
    {
      number: '04',
      title: 'Deployment, Handoff & Ongoing Support',
      description:
        'We launch cleanly with documentation, access, and team handoff. After launch, we monitor and support the system as you scale.',
    },
  ];

  const testimonials = [
    {
      category: 'PLATFORM MODERNIZATION',
      heading: 'A system our team can actually trust',
      quote:
        'Nexora turned a fragile internal process into software our team relies on every day. Delivery was clear, milestones were visible, and the launch was production-ready.',
      name: 'Operations Director',
      role: 'B2B Services Company',
      outcome: 'Faster daily operations',
      image: `${import.meta.env.BASE_URL}images/annie-spratt-QckxruozjRg-unsplash.jpg`,
      imageAlt: 'Team collaborating on a software planning session',
    },
    {
      category: 'ENGINEERING DELIVERY',
      heading: 'Built with clarity from scope to handoff',
      quote:
        'Their engineers thought beyond the build. The integrations, documentation, and handoff made adoption smooth from day one, and we always knew what was shipping next.',
      name: 'Head of Product',
      role: 'Growth-Stage Platform',
      outcome: 'Clean launch & handoff',
      image: `${import.meta.env.BASE_URL}images/industrial-designers-working-office-medium-shot.jpg`,
      imageAlt: 'Engineers working together in a modern office',
    },
    {
      category: 'SCALABLE SYSTEMS',
      heading: 'A stable foundation we can grow on',
      quote:
        'We finally have a reliable foundation we can scale on. Communication was structured, decisions were practical, and every milestone delivered a real business outcome.',
      name: 'Founder & CEO',
      role: 'Digital Commerce Brand',
      outcome: 'Reliable, scalable systems',
      image: `${import.meta.env.BASE_URL}images/insight-server-operations.png`,
      imageAlt: 'Engineers reviewing reliable server operations',
    },
  ];
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const activeTestimonialItem = testimonials[activeTestimonial];
  const testimonialSideCards = [
    { id: 'left-outer', side: 'left' as const, size: 'small' as const, offset: 1 },
    { id: 'left-inner', side: 'left' as const, size: 'large' as const, offset: 2 },
    { id: 'right-inner', side: 'right' as const, size: 'large' as const, offset: 1 },
    { id: 'right-outer', side: 'right' as const, size: 'small' as const, offset: 2 },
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

  // Section 08: FAQ Data (5 focused Tech & Engineering questions)
  const faqs = [
    {
      question: 'How do you modernize a legacy system without disrupting daily operations?',
      answer:
        'We audit your current architecture, data flows, and bottlenecks first, then roll out changes incrementally behind staging checks and phased cutovers so your team keeps working without risky big-bang downtime.',
    },
    {
      question: 'What does our team own when the engagement wraps up?',
      answer:
        'You receive full source-code and repository access, infrastructure configurations, architecture notes, and practical handoff documentation so your internal engineers can maintain and extend the system freely.',
    },
    {
      question: 'Can you integrate with our existing ERP, CRM, or payment stack?',
      answer:
        'We connect third-party tools, payment gateways, ERP/CRM platforms, and legacy databases via clean APIs and webhooksâ€”complete with retry logic, error logging, and sync monitoring so records stay reliable.',
    },
    {
      question: 'How do you handle testing, security, and launch readiness?',
      answer:
        'Every milestone runs through automated and manual QA covering core user journeys, edge cases, API data syncs, performance under load, and role-based access controls before anything reaches production.',
    },
    {
      question: 'What support is available after launch?',
      answer:
        'Post-launch options range from a clean handoff to ongoing engineering retainers covering uptime monitoring, dependency updates, security hardening, performance tuning, and priority SLA response times.',
    },
  ];

  return (
    <div className="bg-ivory text-ink">
      {/* =========================================================
          01. HERO
         ========================================================= */}
      <section className="relative isolate flex min-h-[min(100svh,840px)] items-center overflow-hidden bg-[#06241F] text-white pt-[112px] pb-12 lg:pt-[118px] lg:pb-14">
        {/* Background gradient matching the hero visual palette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_75%_65%_at_18%_28%,rgba(22,86,72,0.55)_0%,rgba(6,36,31,0)_70%),linear-gradient(125deg,#0C312A_0%,#082620_48%,#051A17_100%)]"
        />

        {/* Desktop right-aligned full-bleed hero laptop visual (clean image only, no video) */}
        <div className="pointer-events-none absolute inset-0 -z-10 hidden lg:block">
          <img
            src={`${import.meta.env.BASE_URL}images/tech-engineering-hero-laptop.jpg`}
            alt="Modern B2B engineering platform dashboard on a laptop"
            className="h-full w-full object-cover object-[72%_bottom]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(90deg,#082822_0%,rgba(8,40,34,0.92)_32%,rgba(8,40,34,0.45)_54%,rgba(8,40,34,0)_72%)]"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw] lg:py-20">
          <div className="max-w-[600px]">
            <p className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-sand">
              <span aria-hidden="true" className="inline-block h-[2px] w-6 rounded-full bg-sand" />
              TECH &amp; ENGINEERING SERVICES
            </p>

            <h1 className="mt-5 font-heading text-[42px] font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-[54px] lg:text-[66px]">
              Scalable software{' '}
              <span
                className="font-normal italic tracking-[-0.01em] text-[#F7EAD2]"
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
              >
                built to grow
              </span>{' '}
              with your business
            </h1>

            <p className="mt-6 max-w-[500px] text-[16px] leading-[1.7] text-[#C5DBD6] sm:text-[17px]">
              Modernize legacy systems, connect your tools, and ship reliable web platforms engineered to scale across every stage of growth.
            </p>

            <div className="mt-9">
              <button
                onClick={onBookCall}
                className="inline-flex min-h-[52px] items-center justify-center rounded-[8px] bg-sand px-8 py-3.5 text-[15px] font-semibold text-[#082523] shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand focus-visible:ring-offset-2 focus-visible:ring-offset-[#082822]"
              >
                Start a Conversation
              </button>
            </div>
          </div>

          {/* Mobile hero laptop image stacked cleanly below copy */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 shadow-[0_24px_50px_rgba(0,0,0,0.4)] lg:hidden">
            <img
              src={`${import.meta.env.BASE_URL}images/tech-engineering-hero-laptop.jpg`}
              alt="Modern B2B engineering platform dashboard on a laptop"
              className="aspect-[16/10] w-full object-cover object-[78%_bottom]"
            />
          </div>
        </div>
      </section>

      {/* =========================================================
          02. WHERE THE FRICTION STARTS
         ========================================================= */}
      <section id="friction-section" className="relative overflow-hidden bg-[#F4F9F9] py-16 lg:py-24 scroll-mt-20">
        <div ref={frictionRef} className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="max-w-[680px]">
            <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#0A8F84]">
              <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-[#0A8F84]" />
              WHERE THE FRICTION STARTS
            </p>
            <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.14] tracking-[-0.02em] text-[#12383A] md:text-[42px]">
              <AccentLastTwo text="Where Legacy Code Slows Teams Down" />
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
                      <div aria-hidden="true" className={`pointer-events-none absolute -bottom-10 -right-8 h-40 w-40 rounded-full ${point.decorClass || 'bg-[#0EA89A]/35'}`} />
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
.eng-bento .c-sites-content{position:relative;z-index:2;display:flex;flex-direction:column;gap:12px;padding:28px;flex:1;min-height:0;justify-content:flex-start}
.eng-bento .c-sites h3{max-width:none;color:#F4FAF8;margin:0}
.eng-bento .c-sites p{color:rgba(244,250,248,.86);margin-top:auto}
.eng-bento .c-sites .foot{margin-top:0;padding-top:0;border-top:0}
.eng-bento .c-sites .link{color:#EAF8F5}
.eng-bento .c-sites .link svg{color:#EAF8F5}
.eng-bento .c-api{min-height:420px;justify-content:flex-start;padding:0;overflow:hidden;border-color:transparent}
.eng-bento .c-api .site-bg{position:absolute;inset:0;background-size:cover;background-position:center;z-index:0}
.eng-bento .c-api .site-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,24,22,.10) 0%,rgba(10,24,22,.18) 35%,rgba(10,24,22,.72) 100%);z-index:0}
.eng-bento .c-api-content{position:relative;z-index:2;display:flex;flex-direction:column;gap:12px;padding:28px;flex:1;min-height:0;justify-content:flex-start}
.eng-bento .c-api h3{max-width:none;color:#F4FAF8;margin:0}
.eng-bento .c-api p{color:rgba(244,250,248,.86);margin-top:auto}
.eng-bento .c-api .foot{margin-top:0;padding-top:0;border-top:0}
.eng-bento .c-api .link{color:#EAF8F5}
.eng-bento .c-api .link svg{color:#EAF8F5}
.eng-bento .c-ai{min-height:420px;justify-content:flex-start;padding:0;overflow:hidden;border-color:transparent}
.eng-bento .c-ai .site-bg{position:absolute;inset:0;background-size:cover;background-position:center;z-index:0}
.eng-bento .c-ai .site-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,18,20,.10) 0%,rgba(8,18,20,.20) 35%,rgba(8,18,20,.74) 100%);z-index:0}
.eng-bento .c-ai-content{position:relative;z-index:2;display:flex;flex-direction:column;gap:12px;padding:28px;flex:1;min-height:0;justify-content:flex-start}
.eng-bento .c-ai h3{max-width:none;color:#F4FAF8;margin:0}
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
.eng-bento .card{--c-muted:color-mix(in srgb,var(--c-fg) var(--muted-pct,76%),var(--c-bg));--c-line:color-mix(in srgb,var(--c-fg) 14%,transparent);position:relative;display:flex;flex-direction:column;gap:0;min-width:0;padding:0;border-radius:0;background:var(--c-bg-image,var(--c-bg));color:var(--c-fg);border:0;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08),inset 0 -90px 120px -70px rgba(0,0,0,.45),0 18px 40px -28px rgba(10,24,22,.45);transition:transform .4s cubic-bezier(.2,.7,.2,1),box-shadow .4s}
.eng-bento .card:hover{transform:translateY(-4px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.10),inset 0 -110px 140px -70px rgba(0,0,0,.52),0 26px 55px -30px rgba(10,24,22,.55)}
.eng-bento .card::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:1;box-shadow:inset 0 0 90px rgba(0,0,0,.28), inset 24px 24px 60px -28px rgba(0,0,0,.28), inset -24px 24px 60px -28px rgba(0,0,0,.28), inset 24px -24px 60px -28px rgba(0,0,0,.28), inset -24px -24px 60px -28px rgba(0,0,0,.28)}
.eng-bento .card__head{display:flex;align-items:center;justify-content:space-between;gap:10px}
.eng-bento .chip{font:700 11px/1 var(--font-body);padding:6px 11px;border-radius:999px;background:color-mix(in srgb,var(--c-accent) 20%,transparent);color:var(--c-link)}
.eng-bento .num{font:600 11px/1 var(--font-mono);color:var(--c-muted)}
.eng-bento .card h3{margin:0;font:600 clamp(20px,1.5vw,24px)/1.25 var(--font-body);letter-spacing:-.015em;max-width:none;text-wrap:initial}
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
.eng-bento .c-web-content{position:relative;z-index:2;display:flex;flex-direction:column;gap:12px;padding:28px;flex:1;min-height:0;justify-content:flex-start}
.eng-bento .c-web h3{max-width:none;margin:0;color:#F4FAF8}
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
.eng-bento .shop-video-content{position:relative;z-index:2;padding:28px;display:flex;flex-direction:column;gap:12px;flex:1;min-height:0;justify-content:flex-start}
.eng-bento .shop-video-card h3{max-width:none;margin:0;color:#F4FAF8}
.eng-bento .shop-video-card p{color:rgba(244,250,248,.86);margin-top:auto;max-width:24em}
.eng-bento .crm-video-card{padding:0;min-height:420px;overflow:hidden;background:#071314;border-color:transparent}
.eng-bento .crm-video-card .crm-video{position:absolute;inset:0;padding:0;margin:0;border:0;border-radius:0;background:#000;min-height:100%;aspect-ratio:auto;z-index:0}
.eng-bento .crm-video__media{width:100%;height:100%;display:block;object-fit:cover;background:#000}
.eng-bento .crm-video-overlay{position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,16,18,.10) 0%,rgba(5,16,18,.18) 35%,rgba(5,16,18,.72) 100%);z-index:1}
.eng-bento .crm-video-content{position:relative;z-index:2;padding:28px;display:flex;flex-direction:column;gap:12px;flex:1;min-height:0;justify-content:flex-start}
.eng-bento .crm-video-card h3{max-width:none;margin:0;color:#F3FAF8}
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
          <header className="mb-12 max-w-[680px]">
            <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#0A8F84]">
              <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-[#0A8F84]" />
              WHAT WE BUILD
            </p>
            <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.14] tracking-[-0.02em] text-[#12383A] md:text-[42px]">
              <AccentLastTwo text="Engineering Solutions Built Around Your Business" />
            </h2>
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
.how-we-work-ai .cut img{position:absolute;object-fit:cover;object-position:50% 45%;max-width:none}
.how-we-work-ai .back{left:18%;top:0;width:82%;height:74%}.how-we-work-ai .back img{left:-21.95%;top:0;width:121.95%;height:135.14%;filter:brightness(.55)}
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
              <AccentLastTwo text="A Clear Workflow From Scope to Support" />
            </h2>
          </div>

          <div className="body">
            <ul className="how-list" aria-label="Engineering delivery stages">
              {workStages.map((stage, index) => {
                const stageIcons = ['compass', 'code', 'shield', 'check-circle'] as const;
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
                        {toTitleCase(stage.title.replace(/^\d+\s*[ï¿½?"-]\s*/, ''))}
                      </p>
                      <p className="mt-2 max-w-[560px] text-[13px] font-normal leading-6 text-[#D4E7E4] sm:text-[14px]">
                        {stage.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="art">
              <div className="cut back">
                <img src={`${import.meta.env.BASE_URL}images/futuristic-technology-concept.jpg`} alt="" />
              </div>
              <div className="cut front">
                <img
                  src={`${import.meta.env.BASE_URL}images/futuristic-technology-concept.jpg`}
                  alt="Futuristic technology concept representing modern engineering systems"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          05. FEATURED ENGINEERING WORK
         ========================================================= */}
      <section id="work" className="scroll-mt-20 bg-white py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="max-w-[680px]">
            <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-accent">
              <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-accent" />
              SELECTED ENGINEERING CASE STUDIES
            </p>
            <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.14] tracking-[-0.02em] text-ink md:text-[42px]">
              <AccentLastTwo text="From Technical Friction to Working Systems" />
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
            {[
              {
                title: 'Replacing Manual ERP Workflows with a Custom Web Platform',
                image: `${import.meta.env.BASE_URL}images/capability-engineering.jpg`,
                imageAlt: 'Engineers reviewing a custom software architecture',
                className: 'md:col-span-2 lg:col-span-4 min-h-[400px]',
                titleClass: 'text-[24px] sm:text-[28px] tracking-[-0.6px]',
              },
              {
                title: 'Multi-Channel Storefront & Inventory Sync',
                image: `${import.meta.env.BASE_URL}images/case-study-mobile-commerce.png`,
                imageAlt: 'Mobile commerce storefront connected via APIs',
                className: 'md:col-span-2 lg:col-span-2 min-h-[400px]',
                titleClass: 'text-[22px] tracking-[-0.4px]',
              },
              {
                title: 'Zero-Downtime CI/CD & Infrastructure Hardening',
                image: `${import.meta.env.BASE_URL}images/insight-server-operations.png`,
                imageAlt: 'Engineers inspecting cloud server operations',
                className: 'md:col-span-1 lg:col-span-3 min-h-[350px]',
                titleClass: 'text-[22px] tracking-[-0.4px]',
              },
              {
                title: 'Unified Customer & Operations CRM Hub',
                image: `${import.meta.env.BASE_URL}images/annie-spratt-QckxruozjRg-unsplash.jpg`,
                imageAlt: 'Product engineering team building an internal CRM platform',
                className: 'md:col-span-1 lg:col-span-3 min-h-[350px]',
                titleClass: 'text-[22px] tracking-[-0.4px]',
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
                className={`group relative isolate flex cursor-pointer flex-col overflow-hidden rounded-[8px] border border-line bg-[#112624] ${item.className} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2`}
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="absolute inset-0 z-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.04]"
                />
                <div aria-hidden="true" className="absolute inset-0 z-[1] bg-gradient-to-t from-[#091918]/92 via-[#091918]/45 to-[#091918]/10" />
                <div className="relative z-10 mt-auto p-6 sm:p-7">
                  <h3 className={`font-heading font-semibold leading-tight text-white ${item.titleClass}`}>
                    {item.title}
                  </h3>
                  <span className="mt-4 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#CFEDEA]">
                    View case study
                    <Icon name="arrow" className="h-4 w-4 -rotate-45" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          06. CLIENT TESTIMONIALS
         ========================================================= */}
      <section className="scroll-mt-24 overflow-hidden border-t border-line bg-[#EAF2ED] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="mx-auto mb-8 max-w-[960px] text-center sm:mb-10">
            <p className="flex items-center justify-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-accent" />
              CLIENT STORIES
              <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-accent" />
            </p>
            <h2 className="mt-3 font-heading text-[34px] font-bold leading-[1.16] tracking-[-1.2px] text-ink md:text-[42px]">
              <AccentLastTwo text="Real engineering outcomes, built together." />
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
                <p className="text-[11px] font-bold uppercase tracking-[0.17em] text-accent">{activeTestimonialItem.category}</p>
                <h3 className="mt-3 max-w-[380px] font-heading text-[27px] font-semibold leading-[1.12] tracking-[-1.2px] text-[#12243a] sm:text-[32px]">
                  {activeTestimonialItem.heading}
                </h3>
                <blockquote className="mt-5 max-w-[410px] font-sans text-[18px] leading-[1.6] text-[#172a42] sm:mt-6 sm:text-[19px] lg:text-[20px]">
                  &ldquo;{activeTestimonialItem.quote}&rdquo;
                </blockquote>
                <p className="mt-5 inline-flex w-fit rounded-full border border-accent/15 bg-accent/[0.06] px-3 py-1 text-[11px] font-semibold tracking-[0.04em] text-accent">
                  {activeTestimonialItem.outcome}
                </p>

                <footer className="mt-5 flex flex-wrap gap-2 sm:mt-auto sm:pt-5">
                  <span className="rounded-md bg-[#f0f2f3] px-3 py-1.5 text-xs font-semibold text-[#27384b]">
                    {activeTestimonialItem.name}
                  </span>
                  <span className="rounded-md bg-[#f0f2f3] px-3 py-1.5 text-xs text-[#52606d]">
                    {activeTestimonialItem.role}
                  </span>
                </footer>

                <div className="mt-4 flex items-center justify-between border-t border-[#edf0f2] pt-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Client story</span>
                  <div className="flex items-center gap-2" role="group" aria-label="Client story navigation">
                    <span className="mr-1 font-mono text-xs font-medium text-muted" aria-live="polite">
                      0{activeTestimonial + 1} / 0{testimonials.length}
                    </span>
                    <button
                      type="button"
                      aria-label="Previous client story"
                      onClick={() => setActiveTestimonial((index) => (index - 1 + testimonials.length) % testimonials.length)}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#14263a] text-white transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                    >
                      <Icon name="chevron-right" className="h-4 w-4 rotate-180" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next client story"
                      onClick={() => setActiveTestimonial((index) => (index + 1) % testimonials.length)}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#14263a] text-white transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                    >
                      <Icon name="chevron-right" className="h-4 w-4" />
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
                  <p className="font-heading text-lg font-semibold text-white sm:text-xl">{activeTestimonialItem.name}</p>
                  <p className="mt-1 text-sm text-white/85">{activeTestimonialItem.role}</p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =========================================================
          07. WHY CHOOSE US
         ========================================================= */}
      <section
        id="why-tech-engineering"
        className="relative isolate overflow-hidden border-t border-[#E6E5DF] bg-[#F8F7F3] py-20 text-[#0F2E2B] lg:py-24"
      >
        <div ref={whyRef} className="relative mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          {(() => {
            const heading = 'Why Teams Choose Our Engineering Services';
            const headingWords = heading.split(' ');
            const gaugeStages = [
              { label: 'CONSULTING', short: 'Consulting', angle: -75, detail: 'Technical audits, scope alignment & architecture blueprints.' },
              { label: 'CUSTOM APPS', short: 'Custom apps', angle: -45, detail: 'Scalable web applications & internal portals built to fit.' },
              { label: 'UX/UI SYSTEMS', short: 'UX/UI systems', angle: -15, detail: 'Accessible, responsive interfaces engineered for speed.' },
              { label: 'API & SYNC', short: 'API & sync', angle: 15, detail: 'Clean ERP, CRM & payment integrations with retry logging.' },
              { label: 'MODERNIZATION', short: 'Modernization', angle: 45, detail: 'Zero-disruption refactoring of fragile legacy workflows.' },
              { label: '24/7 SLA', short: '24/7 SLA', angle: 75, detail: 'Proactive monitoring, backups & ongoing engineering SLA.' },
            ];
            const stackItems = ['React & Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'AWS & Docker'];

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
              const rx = (0.5 - y) * 5;
              const ry = (x - 0.5) * 6;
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
              borderRadius: 14,
              padding: '28px',
              border: '1px solid transparent',
              boxShadow: '0 10px 28px rgba(15,46,43,0.06)',
              transition: reduceMotion
                ? 'none'
                : 'transform 420ms cubic-bezier(0.22,1,0.36,1), box-shadow 300ms ease, opacity 700ms cubic-bezier(0.22,1,0.36,1)',
              transformStyle: 'preserve-3d',
              position: 'relative',
              overflow: 'hidden',
              background:
                'linear-gradient(#FFFFFF,#FFFFFF) padding-box, radial-gradient(220px circle at var(--mx, -20%) var(--my, -20%), rgba(0,122,120,0.75), rgba(15,46,43,0.10) 60%) border-box',
            };
            const reveal = (from: 'left' | 'right', delay: number): React.CSSProperties => ({
              opacity: whySeen || reduceMotion ? 1 : 0,
              transform:
                whySeen || reduceMotion
                  ? undefined
                  : `translate3d(${from === 'left' ? '-34px' : '34px'}, 18px, 0)`,
              transitionDelay: reduceMotion ? '0ms' : `${delay}ms`,
            });
            const lightCard: React.CSSProperties = { ...baseCard, color: '#0F2E2B' };
            const darkCard: React.CSSProperties = {
              ...baseCard,
              color: '#FFFFFF',
              boxShadow: '0 16px 38px rgba(15,61,57,0.22)',
              background:
                'linear-gradient(#0F3D39,#0F3D39) padding-box, radial-gradient(240px circle at var(--mx, -20%) var(--my, -20%), rgba(127,217,211,0.70), rgba(255,255,255,0.12) 60%) border-box',
            };

            return (
              <>
                <div className="mb-12 max-w-[680px]">
                  <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#007A78]">
                    <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-[#007A78]" />
                    WHY CHOOSE US
                  </p>
                  <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.14] tracking-[-0.02em] text-[#0F2E2B] md:text-[42px]">
                    {headingWords.map((word, i) => (
                      <span key={`${word}-${i}`} className="mr-[0.28em] inline-block overflow-hidden align-top">
                        <span
                          className={`inline-block ${i >= headingWords.length - 2 ? 'text-[#007A78]' : ''}`}
                          style={{
                            opacity: whySeen || reduceMotion ? 1 : 0,
                            transform: whySeen || reduceMotion ? 'translateY(0)' : 'translateY(110%)',
                            transition: reduceMotion
                              ? 'none'
                              : `transform 700ms cubic-bezier(0.22,1,0.36,1) ${i * 55}ms, opacity 700ms cubic-bezier(0.22,1,0.36,1) ${i * 55}ms`,
                          }}
                        >
                          {word}
                        </span>
                      </span>
                    ))}
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-[28px] lg:grid-cols-2 lg:items-stretch">
                  {/* LEFT COLUMN */}
                  <div className="flex flex-col gap-[28px]">
                    <article
                      onMouseMove={handleTiltMove}
                      onMouseLeave={(e) => { handleTiltLeave(e); setWhyGaugePaused(false); }}
                      onMouseEnter={() => setWhyGaugePaused(true)}
                      onFocus={() => setWhyGaugePaused(true)}
                      onBlur={() => setWhyGaugePaused(false)}
                      style={{ ...darkCard, ...reveal('left', 0) }}
                      className="flex flex-1 flex-col"
                    >
                      <h3 className="font-['Manrope'] text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-white">Full-cycle expertise</h3>
                      <p className="mt-4 max-w-[48ch] text-[16px] leading-[1.75] text-[#D7EAE8]">
                        Complete software lifecycle coverage from architecture consulting and custom web apps to API integrations, modernization, and 24/7 SLA support.
                      </p>

                      <div className="mt-8 rounded-[12px] border border-white/10 bg-white/[0.04] px-4 pb-4 pt-5">
                        <svg viewBox="0 0 420 182" className="w-full max-w-[420px] overflow-visible" aria-label="Full-cycle engineering expertise gauge" role="img">
                          {gaugeStages.map((stage, i) => {
                            const startDeg = -88 + i * 30;
                            const endDeg = startDeg + 26;
                            const isCurrent = whyGaugeStep === i;
                            return (
                              <g
                                key={stage.label}
                                className="cursor-pointer"
                                tabIndex={0}
                                role="button"
                                aria-label={`Show ${stage.short} detail`}
                                aria-pressed={isCurrent}
                                onClick={() => setWhyGaugeStep(i)}
                                onMouseEnter={() => setWhyGaugeStep(i)}
                                onFocus={() => { setWhyGaugeStep(i); setWhyGaugePaused(true); }}
                                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setWhyGaugeStep(i); } }}
                              >
                                <path
                                  d={arcSegmentPath(210, 162, 76, 114, startDeg, endDeg)}
                                  fill={isCurrent ? '#7FD9D3' : 'rgba(255,255,255,0.16)'}
                                  style={{
                                    transformOrigin: '210px 162px',
                                    transform: isCurrent ? 'scale(1.05)' : 'scale(1)',
                                    opacity: isCurrent ? 1 : 0.85,
                                    transition: reduceMotion ? 'none' : 'transform 320ms cubic-bezier(0.22,1,0.36,1), opacity 320ms ease, fill 320ms ease',
                                  }}
                                />
                              </g>
                            );
                          })}
                          <text x="82" y="150" textAnchor="end" className={`text-[9.5px] font-semibold tracking-[0.06em] ${whyGaugeStep === 0 ? 'fill-[#DFF7F5]' : 'fill-[#9FC7C3]'}`}>CONSULTING</text>
                          <text x="98" y="96" textAnchor="end" className={`text-[9.5px] font-semibold tracking-[0.06em] ${whyGaugeStep === 1 ? 'fill-[#DFF7F5]' : 'fill-[#9FC7C3]'}`}>CUSTOM APPS</text>
                          <text x="155" y="40" textAnchor="end" className={`text-[9.5px] font-semibold tracking-[0.06em] ${whyGaugeStep === 2 ? 'fill-[#DFF7F5]' : 'fill-[#9FC7C3]'}`}>UX/UI SYSTEMS</text>
                          <text x="265" y="40" textAnchor="start" className={`text-[9.5px] font-semibold tracking-[0.06em] ${whyGaugeStep === 3 ? 'fill-[#DFF7F5]' : 'fill-[#9FC7C3]'}`}>API &amp; SYNC</text>
                          <text x="322" y="96" textAnchor="start" className={`text-[9.5px] font-semibold tracking-[0.06em] ${whyGaugeStep === 4 ? 'fill-[#DFF7F5]' : 'fill-[#9FC7C3]'}`}>MODERNIZATION</text>
                          <text x="338" y="150" textAnchor="start" className={`text-[9.5px] font-semibold tracking-[0.06em] ${whyGaugeStep === 5 ? 'fill-[#DFF7F5]' : 'fill-[#9FC7C3]'}`}>24/7 SLA</text>
                          <g style={{ transformOrigin: '210px 162px', transform: `rotate(${activeNeedleAngle}deg)`, transition: reduceMotion ? 'none' : 'transform 650ms cubic-bezier(0.34, 1.4, 0.64, 1)' }}>
                            <line x1="210" y1="162" x2="210" y2="98" stroke="#DFF7F5" strokeWidth="2.5" strokeLinecap="round" />
                            <polygon points="210,90 205,102 215,102" fill="#DFF7F5" />
                          </g>
                          <circle cx="210" cy="162" r="8" fill="#DFF7F5" />
                          <circle cx="210" cy="162" r="14" fill="rgba(223,247,245,0.14)" />
                        </svg>
                        <p className="mt-2 text-center text-[12px] font-semibold uppercase tracking-[0.12em] text-[#A9D7D4]">{gaugeStages[whyGaugeStep].short}</p>
                        <p className="mx-auto mt-2 max-w-[44ch] text-center text-[14px] leading-[1.7] text-[#D7EAE8]">{gaugeStages[whyGaugeStep].detail}</p>
                      </div>
                    </article>

                    <article onMouseMove={handleTiltMove} onMouseLeave={handleTiltLeave} style={{ ...lightCard, ...reveal('left', 150) }}>
                      <h3 className="font-['Manrope'] text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0F2E2B]">Security you can trust</h3>
                      <p className="mt-4 max-w-[50ch] text-[16px] leading-[1.75] text-[#4A5F5C]">
                        Role-based access controls, encrypted APIs, automated audit logs, and hardened cloud deployments across every build. We protect your data like our own business.
                      </p>
                    </article>

                    <article onMouseMove={handleTiltMove} onMouseLeave={handleTiltLeave} style={{ ...lightCard, ...reveal('left', 300) }}>
                      <h3 className="font-['Manrope'] text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0F2E2B]">On-time delivery</h3>
                      <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.75] text-[#4A5F5C]">
                        Milestone-driven sprints, regular staging demos, and predictable release schedules for every projectâ€”no delays, no black-box surprises.
                      </p>
                      <div className="mt-7" aria-hidden="true">
                        <div className="mb-2 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4A5F5C]">
                          <span>Project progress</span>
                          <span className="text-[#007A78]">On schedule</span>
                        </div>
                        <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#D9E4E2]">
                          <div
                            className="h-full rounded-full bg-[#007A78]"
                            style={{
                              width: whySeen || reduceMotion ? '100%' : '0%',
                              transition: reduceMotion ? 'none' : 'width 1400ms cubic-bezier(0.22,1,0.36,1) 450ms',
                            }}
                          />
                        </div>
                      </div>
                    </article>
                  </div>

                  {/* RIGHT COLUMN */}
                  <div className="flex flex-col gap-[28px]">
                    <article onMouseMove={handleTiltMove} onMouseLeave={handleTiltLeave} style={{ ...lightCard, ...reveal('right', 80) }}>
                      <p className="font-['Manrope'] text-[52px] font-semibold leading-none tracking-[-0.04em] text-[#0F2E2B] sm:text-[60px]">100%</p>
                      <h3 className="mt-4 font-['Manrope'] text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0F2E2B]">Full code &amp; IP ownership</h3>
                      <p className="mt-4 max-w-[50ch] text-[16px] leading-[1.75] text-[#4A5F5C]">
                        100% source-code repository access, clean architecture documentation, and practical handoff guides included at deliveryâ€”zero vendor lock-in.
                      </p>
                    </article>

                    <article onMouseMove={handleTiltMove} onMouseLeave={handleTiltLeave} style={{ ...lightCard, ...reveal('right', 230) }}>
                      <p className="font-['Manrope'] text-[52px] font-semibold leading-none tracking-[-0.04em] text-[#0F2E2B] sm:text-[60px]">99.99%</p>
                      <h3 className="mt-4 font-['Manrope'] text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0F2E2B]">Proven scalability</h3>
                      <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.75] text-[#4A5F5C]">
                        Modular cloud and web architecture built for 99.99% uptime, zero-downtime releases, and high-traffic performance as your operations grow.
                      </p>
                      <div className="mt-7" aria-label="Scalability flow from architecture to uptime" role="img">
                        <div className="flex items-center gap-2 sm:gap-3">
                          {[
                            { label: 'Modular build', value: 'Scale' },
                            { label: 'Cloud deploys', value: 'Release' },
                            { label: 'Live traffic', value: '99.99%' },
                          ].map((node, i) => (
                            <div key={node.label} className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
                              <div className="min-w-0 flex-1 rounded-[10px] border border-[#D7E3E1] bg-[#FBFCFA] px-2.5 py-2.5 text-center">
                                <p className="truncate text-[10px] font-semibold uppercase tracking-[0.08em] text-[#4A5F5C]">{node.label}</p>
                                <p className="mt-1 font-['Manrope'] text-[15px] font-semibold leading-none tracking-[-0.01em] text-[#0F2E2B]">{node.value}</p>
                              </div>
                              {i < 2 && (
                                <div className="relative h-px w-5 shrink-0 overflow-hidden bg-[#CFE1DE] sm:w-8" aria-hidden="true">
                                  <span
                                    className="absolute inset-y-0 left-0 w-4 rounded-full bg-[#007A78]"
                                    style={{
                                      opacity: whySeen && !reduceMotion ? 1 : 0,
                                      animation: whySeen && !reduceMotion ? `whyFlow 1.8s ease-in-out ${i * 0.25}s infinite` : 'none',
                                    }}
                                  />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                        <div className="mt-4 flex h-10 items-end gap-1.5" aria-hidden="true">
                          {[28, 44, 38, 58, 52, 74, 66, 90].map((h, i) => (
                            <span
                              key={i}
                              className="flex-1 rounded-t-[3px] bg-[#007A78]"
                              style={{
                                height: whySeen || reduceMotion ? `${h}%` : '10%',
                                opacity: 0.25 + i * 0.08,
                                transformOrigin: 'bottom',
                                animation: whySeen && !reduceMotion ? `whyPulse 2.2s ease-in-out ${i * 0.12}s infinite` : 'none',
                                transition: reduceMotion ? 'none' : `height 800ms cubic-bezier(0.22,1,0.36,1) ${320 + i * 60}ms`,
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    </article>

                    <article onMouseMove={handleTiltMove} onMouseLeave={handleTiltLeave} style={{ ...lightCard, ...reveal('right', 380) }} className="flex flex-1 flex-col">
                      <h3 className="font-['Manrope'] text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0F2E2B]">Modern tech stack</h3>
                      <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.75] text-[#4A5F5C]">
                        Battle-tested frontend, backend, and cloud foundations chosen for speed, maintainability, and long-term scale.
                      </p>

                      <div className="mt-7">
                        <div className="flex flex-wrap gap-2.5">
                          {stackItems.map((item, i) => (
                            <span
                              key={item}
                              className="rounded-full border border-[#D7E3E1] bg-[#FBFCFA] px-4 py-2 text-[13px] font-semibold text-[#0F2E2B]"
                              style={{
                                opacity: whySeen || reduceMotion ? 1 : 0,
                                transform: whySeen || reduceMotion ? 'translateY(0)' : 'translateY(10px)',
                                transition: reduceMotion ? 'none' : `opacity 450ms ease ${500 + i * 90}ms, transform 450ms ease ${500 + i * 90}ms`,
                              }}
                            >
                              {item}
                            </span>
                          ))}
                        </div>

                        <div className="mt-8 flex items-center gap-3" aria-hidden="true">
                          <div className="flex flex-1 flex-col gap-2">
                            {[0, 1, 2].map((line) => (
                              <span key={line} className="relative h-px overflow-hidden bg-[#D7E3E1]">
                                <span
                                  className="absolute inset-y-0 left-0 w-10 rounded-full bg-[#007A78]"
                                  style={{
                                    opacity: whySeen && !reduceMotion ? 1 : 0,
                                    animation: whySeen && !reduceMotion ? `whyFlow 2.4s ease-in-out ${line * 0.35}s infinite` : 'none',
                                  }}
                                />
                              </span>
                            ))}
                          </div>
                          <span className="inline-flex h-11 min-w-[96px] items-center justify-center rounded-full border border-[#BFD8D5] bg-white px-4 text-[12px] font-bold uppercase tracking-[0.1em] text-[#007A78] shadow-sm">
                            Core
                          </span>
                          <div className="flex flex-1 flex-col gap-2">
                            {[0, 1, 2].map((line) => (
                              <span key={line} className="relative h-px overflow-hidden bg-[#D7E3E1]">
                                <span
                                  className="absolute inset-y-0 left-0 w-10 rounded-full bg-[#007A78]"
                                  style={{
                                    opacity: whySeen && !reduceMotion ? 1 : 0,
                                    animation: whySeen && !reduceMotion ? `whyFlow 2.4s ease-in-out ${0.2 + line * 0.35}s infinite` : 'none',
                                  }}
                                />
                              </span>
                            ))}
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

      {/* =========================================================
          08. FAQ (MATCHING SOLUTIONS PAGE LAYOUT â€” NO BUTTON, NO TOP LINE)
         ========================================================= */}
      <section id="faq" className="border-b border-[#E7E7E7] bg-white py-16 lg:py-20" aria-labelledby="tech-faq-heading">
        <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start lg:gap-12 xl:gap-16">
            <div className="max-w-[680px]">
              <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#0F7B73]">
                <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-[#0F7B73]" />
                FAQ
              </p>
              <h2
                id="tech-faq-heading"
                className="mt-4 font-heading text-[34px] font-bold leading-[1.14] tracking-[-0.02em] text-[#12332F] md:text-[42px]"
              >
                <AccentLastTwo text="Frequently asked questions" />
              </h2>
            </div>

            <div className="flex flex-col gap-[10px] lg:pt-[34px]" role="presentation">
              {faqs.map((faq, idx) => {
                const isOpen = !!openFaq[idx];
                const panelId = `tech-faq-panel-${idx}`;
                const buttonId = `tech-faq-button-${idx}`;
                return (
                  <div
                    key={faq.question}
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
                          {faq.question}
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
                          {faq.answer}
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

      {/* =========================================================
          09. FINAL CTA (HOME PAGE STYLE WITH TECH & ENGINEERING COPY)
         ========================================================= */}
      <section
        id="tech-contact"
        className="relative isolate scroll-mt-20 overflow-hidden border-t border-white/10 bg-[#303635] py-20 text-white lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-72 -left-60 -z-10 h-[700px] w-[700px] rounded-full border-[70px] border-white/5 before:absolute before:inset-10 before:rounded-full before:border before:border-white/10"
        />
        <div className="mx-auto grid w-full max-w-[1720px] items-center gap-12 px-6 lg:grid-cols-[1fr_0.85fr] lg:gap-24 lg:px-[5.7vw]">
          <div>
            <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.13em] text-sand">
              <span className="h-1.5 w-5 rounded-full bg-sand" />
              READY TO MODERNIZE?
            </p>

            <h2 className="mt-5 max-w-[600px] font-heading text-[34px] font-bold leading-[1.16] tracking-[-1.2px] text-white md:text-[42px]">
              Turn Technical Roadblocks Into Systems{' '}
              <span className="text-[#7ed9cb]">That Scale</span>
            </h2>

            <p className="mt-6 max-w-[460px] text-sm leading-7 text-white/75">
              Connect directly with our principal engineers for clear architecture guidance on legacy modernization, custom platforms, and API integrations without pressure.
            </p>

            <a
              href="#tech-conversation"
              onClick={() => document.getElementById('tech-contact-name')?.focus({ preventScroll: true })}
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-4 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#006969] hover:shadow-[0_6px_16px_#173b3812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4"
            >
              Start a Conversation
              <Icon name="arrow" className="h-4 w-4 -rotate-45" />
            </a>

            <div className="mt-10 flex items-center gap-3 border-t border-[#c9b99e] pt-6">
              <Icon name="code" className="h-5 w-5 text-[#7ed9cb]" />
              <p className="text-xs leading-5 text-white/70">
                Built for teams that outgrow brittle tools and manual workarounds.
                <br />
                <span className="font-medium text-white">
                  Full code ownership. Production-grade reliability.
                </span>
              </p>
            </div>
          </div>

          <form
            id="tech-conversation"
            className="min-w-0 scroll-mt-28 rounded-[10px] border border-[#e2cfb1] bg-ivory p-6 text-ink shadow-[0_16px_40px_-20px_#61482530] md:p-8"
            onSubmit={(event) => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              try {
                localStorage.setItem(
                  'nexora-call-request',
                  JSON.stringify({
                    name: data.get('name'),
                    email: data.get('email'),
                    priority: ctaScope,
                    source: 'tech-engineering',
                    createdAt: new Date().toISOString(),
                  })
                );
                setCtaSaveError(false);
                setCtaSubmitted(true);
              } catch {
                setCtaSaveError(true);
              }
            }}
          >
            <p className="text-xs font-semibold tracking-widest text-accent">
              PLAN YOUR ENGINEERING BUILD
            </p>
            <h3 className="mt-3 font-heading text-2xl font-semibold tracking-[-0.7px] text-ink">
              Book an Engineering Discovery Call
            </h3>
            <p className="mt-3 text-sm text-muted">
              30-minute technical call with our principal engineers. No obligation.
            </p>

            <div className="mt-7 grid gap-4">
              <label className="block text-sm font-medium text-ink">
                Your name
                <input
                  id="tech-contact-name"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Alex Morgan"
                  className="mt-2 min-h-12 w-full rounded-xl border border-[#d4dace] bg-ivory px-3.5 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/15"
                />
              </label>

              <label className="block text-sm font-medium text-ink">
                Work email
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="alex@company.com"
                  className="mt-2 min-h-12 w-full rounded-xl border border-[#d4dace] bg-ivory px-3.5 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/15"
                />
              </label>

              <label className="block text-sm font-medium text-ink">
                Primary engineering focus
                <select
                  name="scope"
                  value={ctaScope}
                  onChange={(event) => {
                    setCtaScope(event.target.value);
                    setCtaSubmitted(false);
                  }}
                  className="contact-form-select mt-2 min-h-12 w-full rounded-xl border border-[#d4dace] bg-ivory px-3.5 text-sm text-ink outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/15"
                >
                  <option>Web Applications &amp; Custom Software</option>
                  <option>Legacy System Modernization</option>
                  <option>API Integrations &amp; Data Sync</option>
                  <option>eCommerce &amp; Marketplace Solutions</option>
                  <option>Cloud, DevOps &amp; SLA Support</option>
                </select>
              </label>
            </div>

            {ctaSaveError && (
              <p role="alert" className="mt-4 text-xs text-red-700">
                Could not save your request locally. Please email us directly or try again.
              </p>
            )}

            {ctaSubmitted ? (
              <div className="mt-6 rounded-xl border border-accent/30 bg-[#e7f5f3] p-4 text-sm text-ink">
                <p className="font-semibold text-accent">Request received</p>
                <p className="mt-1 text-xs text-muted">
                  Our engineering lead will follow up with available discovery call times.
                </p>
              </div>
            ) : (
              <button
                type="submit"
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#006969] hover:shadow-[0_6px_16px_#173b3812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                Request Discovery Call
                <Icon name="arrow" className="h-4 w-4 -rotate-45" />
              </button>
            )}
              <p className="mt-4 text-center font-sans text-[12px] leading-[1.7] text-muted">By submitting, you agree to our <button type="button" onClick={() => onNavigate('terms')} className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">Terms &amp; Conditions</button> and <button type="button" onClick={() => onNavigate('privacy')} className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">Privacy Policy</button>.</p>
          </form>
        </div>
      </section>
    </div>
  );
}

