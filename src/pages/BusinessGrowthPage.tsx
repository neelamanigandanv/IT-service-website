import React, { useEffect, useRef, useState } from 'react';
import { Icon } from '../components/icons';
import { PageId } from '../types';
import { businessGrowthCaseStudies } from '../data/businessGrowthCaseStudies';

interface PageProps {
  onNavigate: (page: PageId, slug?: string) => void;
  onBookCall: () => void;
}

function AccentLastTwo({ text, light = false }: { text: string; light?: boolean }) {
  const words = text.trim().split(/\s+/);
  const cut = Math.max(0, words.length - 2);
  return (
    <>
      {cut > 0 ? `${words.slice(0, cut).join(' ')} ` : ''}
      <span className={light ? 'text-[#7ed9cb]' : 'text-accent'}>{words.slice(cut).join(' ')}</span>
    </>
  );
}

export function BusinessGrowthPage({ onNavigate, onBookCall }: PageProps) {
  const [reduceMotion, setReduceMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [ctaScope, setCtaScope] = useState('Strategy & Roadmap');
  const [ctaSubmitted, setCtaSubmitted] = useState(false);
  const [ctaSaveError, setCtaSaveError] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // Section 02 Friction Reveal State
  const frictionRef = useRef<HTMLDivElement | null>(null);
  const [frictionVisible, setFrictionVisible] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const el = frictionRef.current;
    if (!el || frictionVisible) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setFrictionVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [frictionVisible]);

  // Section 04 How We Work Reveal State
  const howRef = useRef<HTMLDivElement | null>(null);
  const [howSeen, setHowSeen] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const el = howRef.current;
    if (!el || howSeen) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setHowSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [howSeen]);


  // Section 08: FAQ Accordion State (5 items)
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

  // Section 02: Friction Points Data (3-card layout matching Tech & Engineering)
  const frictionPoints = [
    {
      icon: 'compass' as const,
      title: 'Growth has plateaued or feels reactive',
      text: 'Plans change week to week, priorities stay unclear, and leadership has to react to problems instead of staying ahead of them.',
      cardBg: '#FFFFFF',
      iconColor: '#0E9F91',
      titleColor: '#12383A',
      textColor: '#5B6E70',
      decor: true,
      decorClass: 'bg-[#E6F4F3]',
    },
    {
      icon: 'zap' as const,
      title: 'Leads stall between teams, delivery slows, or margins tighten',
      text: 'Handoffs break down as volume grows, bottlenecks slow delivery, and rising costs squeeze profits.',
      cardBg: '#12E6C8',
      iconColor: '#083D3B',
      titleColor: '#083D3B',
      textColor: '#0B4A48',
      decor: true,
      decorClass: 'bg-[#0DC9AF]',
    },
    {
      icon: 'chart' as const,
      title: 'Offers, pricing, or expansion lack clear unit economics',
      text: 'Packaging, pricing, or market entry moves forward without tested assumptions or clear revenue modeling.',
      cardBg: '#0B3B3A',
      iconColor: '#2EE5CE',
      titleColor: '#FFFFFF',
      textColor: '#D6ECE9',
      decor: false,
      decorClass: '',
    },
  ];

  // Section 03: Core Services Data (6-card Bento)
  const coreServices = [
    {
      id: 'growth-strategy',
      areaClass: 'c-strategy',
      title: 'Growth Strategy & Scaling Roadmaps',
      description:
        'Defining 90-day, 6-month, or annual growth priorities, target customer segments (ICPs), and revenue milestones tied to realistic execution capacity.',
      image: `${import.meta.env.BASE_URL}images/${encodeURIComponent('New Branding Design Creation Ideas Collection_.jpg')}`,
    },
    {
      id: 'analytics-kpi',
      areaClass: 'c-analytics',
      title: 'Analytics, Funnel & KPI Advisory',
      description:
        'Evaluating performance data across web, CRM, marketing, and operations—turning metrics into clear decisions on what to optimize next.',
      image: `${import.meta.env.BASE_URL}images/${encodeURIComponent('642044490665806398.jpg')}`,
    },
    {
      id: 'gtm-pricing',
      areaClass: 'c-gtm',
      title: 'Go-To-Market (GTM) & Pricing Strategy',
      description:
        'Structuring service or product packaging, pricing tiers, positioning, and rollout steps for new launches or new markets.',
      image: `${import.meta.env.BASE_URL}images/${encodeURIComponent('Homepage2.png')}`,
    },
    {
      id: 'build-vs-buy',
      areaClass: 'c-scoping',
      title: 'Product & MVP Scoping Advisory',
      description:
        'Helping decide what to custom-build, what to configure, and how to scope an MVP or upgrade so budget and timelines stay protected.',
      image: `${import.meta.env.BASE_URL}images/${encodeURIComponent('Idea to MVP in 2 weeks _ AstroMVP.png')}`,
    },
    {
      id: 'tech-stack-audit',
      areaClass: 'c-stack',
      title: 'Digital Maturity & Tech Stack Audit',
      description:
        'Assessing current tools, software licenses, integrations, and manual workarounds to eliminate wasted spend, gaps, and friction.',
      image: `${import.meta.env.BASE_URL}images/${encodeURIComponent('Power BI Erfolg beginnt unter der Oberfläche.jpg')}`,
    },
    {
      id: 'unit-economics',
      areaClass: 'c-economics',
      title: 'Unit Economics & Market Readiness',
      description:
        'Reviewing customer acquisition cost (CAC), retention health, and ongoing leadership check-ins as growth plans roll out.',
      image: `${import.meta.env.BASE_URL}images/goals-target-aspiration-perforated-paper-graph.jpg`,
    },
  ];

  // Section 04: How We Work Steps Data
  const workSteps = [
    {
      number: '01',
      title: 'Align on Goals, Numbers & Bottlenecks',
      description:
        'We start with a focused working session to review your revenue goals, operational numbers, active tools, and team capacity on the ground.',
    },
    {
      number: '02',
      title: 'Audit & Pinpoint High-Impact Priorities',
      description:
        'We examine your sales funnel, delivery workflows, unit economics, and GTM gaps to isolate the bottlenecks that move revenue first.',
    },
    {
      number: '03',
      title: 'Build Your Roadmap & Action Plan',
      description:
        'Together, we shape a practical 90-day or 6-month roadmap covering ICP focus, pricing structure, stack decisions, and clear milestone ownership.',
    },
    {
      number: '04',
      title: 'Execute, Review & Refine',
      description:
        'As your team rolls out the plan, we hold structured advisory check-ins to track KPIs, clear roadblocks, and refine priorities with real market feedback.',
    },
  ];

  // Section 05: 4 Case Studies (Home page Featured Work card layout)
  const caseStudies = businessGrowthCaseStudies;

  // Section 06: Client Testimonials
  const featuredStory = {
    heading:
      'Working with them gave every department one clear priority and a 90-day roadmap.',
    quote:
      'Before our diagnostic, every department had a different top priority. Within two weeks we had clear owners and pricing tiers our sales team could actually close.',
    outcome: '90-Day Clear Roadmap',
    name: 'Daniel Brooks',
    role: 'VP of Operations, Northstar Logistics',
    image: `${import.meta.env.BASE_URL}images/bg-testimonial-person.png`,
    imageAlt: 'Daniel Brooks, VP of Operations at Northstar Logistics',
  };

  // Section 08: 5 Questions and Answers
  const faqs = [
    {
      question: 'Do we need polished reports or clean data beforehand?',
      answer:
        'No. We begin with what is happening in your daily operations across your active numbers, software tools, and team capacity.',
    },
    {
      question: 'Will we receive a generic strategic deck?',
      answer:
        'No. Every roadmap connects directly to realistic execution capacity, clear milestone ownership, and practical metrics so your team can run with it right away.',
    },
    {
      question: 'What happens after the audit or roadmap is complete?',
      answer:
        'You can execute the action plan internally with our recurring advisory check-ins, or seamlessly bring in our engineering, growth, or automation teams for build execution.',
    },
    {
      question: 'How much bandwidth is required from our internal leadership team?',
      answer:
        'Typically just 3 to 4 focused hours per week during the initial diagnostic. We conduct lightweight stakeholder interviews and async telemetry reviews so your team stays focused on daily operations.',
    },
    {
      question: 'How are consulting engagements and milestones structured?',
      answer:
        'Diagnostics and scoping roadmaps are structured as milestone-driven deliverables with clear timelines and upfront KPIs—no open-ended billing or surprise overages.',
    },
  ];

  return (
    <div className="bg-ivory text-ink">
      {/* =========================================================
          01. SERVICE HERO
         ========================================================= */}
      <section className="relative isolate flex min-h-[100svh] items-stretch overflow-hidden bg-[#06241F] text-white pt-[96px] pb-8 lg:min-h-[min(100svh,780px)] lg:items-center lg:pt-[96px] lg:pb-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_75%_65%_at_18%_28%,rgba(22,86,72,0.55)_0%,rgba(6,36,31,0)_70%),linear-gradient(125deg,#0C312A_0%,#082620_48%,#051A17_100%)]"
        />

        {/* Hero background visual (mobile & desktop) */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <img
            src={`${import.meta.env.BASE_URL}images/${encodeURIComponent('Neon Green Digital Wave Grid.png')}`}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#06241F]/60 lg:hidden"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(90deg,#082822_0%,rgba(8,40,34,0.92)_38%,rgba(8,40,34,0.55)_62%,rgba(8,40,34,0.22)_100%)]"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw] lg:py-20">
          <div className="flex min-h-[calc(100svh-128px)] flex-col justify-between max-w-[660px] lg:block lg:min-h-0">
            <div>
            <p className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-sand">
              <span aria-hidden="true" className="inline-block h-[2px] w-6 rounded-full bg-sand" />
              BUSINESS GROWTH &amp; CONSULTING
            </p>

            <h1 className="mt-5 font-heading text-[42px] font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-[54px] lg:text-[64px]">
              Turning Business Challenges Into{' '}
              <span
                className="font-normal italic tracking-[-0.01em] text-[#F7EAD2]"
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
              >
                Growth Opportunities.
              </span>
            </h1>

            <p className="mt-6 max-w-[580px] text-[16px] leading-[1.7] text-[#C5DBD6] sm:text-[17px]">
              Identify new possibilities, navigate complex business challenges, and discover smarter ways to grow. Build stronger strategies, improve performance, and create a clear path toward long-term business success.
            </p>
            </div>

            <div className="mt-auto pt-8 lg:mt-9 lg:pt-0">
              <button
                onClick={onBookCall}
                className="inline-flex min-h-[52px] w-full items-center justify-center rounded-[8px] bg-sand px-8 py-3.5 text-[15px] font-semibold text-[#082523] shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand focus-visible:ring-offset-2 focus-visible:ring-offset-[#082822] sm:w-auto"
              >
                Start a Conversation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          02. WHERE THE FRICTION STARTS (matching Tech & Engineering)
         ========================================================= */}
      <section id="friction-section" className="relative overflow-hidden bg-[#F4F9F9] py-16 lg:py-24 scroll-mt-20">
        <div ref={frictionRef} className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="max-w-[680px]">
            <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#0A8F84]">
              <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-[#0A8F84]" />
              WHERE THE FRICTION STARTS
            </p>
            <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.14] tracking-[-0.02em] text-[#12383A] md:text-[42px]">
              <AccentLastTwo text="Where Growth Stalls Without Clear Direction" />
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
          03. CORE SERVICES (6-card Bento matching Tech & Engineering)
         ========================================================= */}
      <section id="core-services-section" className="bg-bento scroll-mt-20">
        <style>{`
.bg-bento{--bg:#FDFBF6;--ink:#123A36;--teal:#0A6E64;--font-body:'Manrope',system-ui,-apple-system,'Segoe UI',sans-serif;background:var(--bg);color:var(--ink);font-family:var(--font-body);font-size:14px;line-height:1.5;-webkit-font-smoothing:antialiased}
.bg-bento *,.bg-bento *::before,.bg-bento *::after{box-sizing:border-box}
.bg-bento .wrap{max-width:1720px;margin:0 auto;padding-block:56px 72px;padding-left:max(24px,env(safe-area-inset-left,0px));padding-right:max(24px,env(safe-area-inset-right,0px))}
@media (min-width:1024px){.bg-bento .wrap{padding-left:5.7vw;padding-right:5.7vw}}
.bg-bento .head{margin-bottom:44px}
.bg-bento .grid{display:grid;gap:14px;grid-template-columns:1fr}
@media (min-width:640px){.bg-bento .grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (min-width:1024px){
  .bg-bento .grid{
    grid-template-columns:repeat(3,minmax(0,1fr));
    grid-template-rows:repeat(8,minmax(124px,auto));
    grid-template-areas:"a b c" "a b c" "a b c" "a f c" "d f c" "d f e" "d f e" "d f e";
  }
  .bg-bento .c-strategy{grid-area:a}
  .bg-bento .c-analytics{grid-area:b}
  .bg-bento .c-gtm{grid-area:c}
  .bg-bento .c-scoping{grid-area:d}
  .bg-bento .c-stack{grid-area:f}
  .bg-bento .c-economics{grid-area:e}
}
.bg-bento .card{position:relative;display:flex;flex-direction:column;min-width:0;min-height:420px;padding:0;overflow:hidden;background:#071314;color:#F4FAF8;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08),inset 0 -90px 120px -70px rgba(0,0,0,.45),0 18px 40px -28px rgba(10,24,22,.45);transition:transform .4s cubic-bezier(.2,.7,.2,1),box-shadow .4s}
.bg-bento .card:hover{transform:translateY(-4px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.10),inset 0 -110px 140px -70px rgba(0,0,0,.52),0 26px 55px -30px rgba(10,24,22,.55)}
.bg-bento .media-layer{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0}
.bg-bento .shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,20,18,.68) 0%,rgba(6,20,18,.28) 40%,rgba(6,20,18,.82) 100%);z-index:1}
.bg-bento .card-content{position:relative;z-index:2;display:flex;flex-direction:column;gap:12px;padding:28px;flex:1;min-height:0;justify-content:flex-end}
.bg-bento .card h3{margin:0;font:600 clamp(20px,1.5vw,24px)/1.25 var(--font-body);letter-spacing:-.015em;color:#F4FAF8}
.bg-bento .card p{margin:0;font-size:15px;line-height:24px;font-weight:400;color:rgba(244,250,248,.88);max-width:28em}
`}</style>
        <div className="wrap">
          <header className="head max-w-[680px]">
            <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#0A8F84]">
              <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-[#0A8F84]" />
              CONSULTING CAPABILITIES
            </p>
            <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.14] tracking-[-0.02em] text-[#12383A] md:text-[42px]">
              <AccentLastTwo text="Advisory Built Around Strategy, Operations, and GTM" />
            </h2>
          </header>

          <div className="grid">
            {coreServices.map((service) => (
              <article key={service.id} className={`card ${service.areaClass}`}>
                <img
                  src={service.image}
                  alt=""
                  loading="lazy"
                  aria-hidden="true"
                  className="media-layer"
                />
                <div className="shade" aria-hidden="true" />
                <div className="card-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          04. HOW WE WORK
         ========================================================= */}
      <section className="how-we-work-ai relative isolate overflow-hidden bg-[#01272C] py-16 text-white lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-end">
          <img
            src={`${import.meta.env.BASE_URL}images/${encodeURIComponent('Circular Tech Process Flow with Central Code Gear.png')}`}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-[84%] w-auto max-w-none translate-y-2 object-contain object-right lg:h-[88%]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#01272C_0%,#01272C_36%,rgba(1,39,44,0)_64%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#01272C_0%,transparent_12%,transparent_88%,#01272C_100%)]" />
        </div>

        <style>{`
.how-we-work-ai .timeline{list-style:none;margin:0;padding:0 0 0 34px;position:relative;display:flex;flex-direction:column;gap:34px}
.how-we-work-ai .timeline::before{content:'';position:absolute;left:5px;top:10px;bottom:10px;width:2px;background:#F4E1C1;border-radius:2px}
.how-we-work-ai .timeline-item{position:relative;opacity:0;transform:translateY(16px)}
.how-we-work-ai .timeline-item.is-visible{animation:howUp .6s var(--d) both}
.how-we-work-ai .dot{position:absolute;left:-34px;top:8px;width:12px;height:12px;border-radius:999px;background:#F4E1C1;transform:translateX(0)}
@keyframes howUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
@media(max-width:1024px){.how-we-work-ai .timeline{gap:28px}}
@media(prefers-reduced-motion:reduce){.how-we-work-ai .timeline-item{opacity:1;transform:none;animation:none !important}}
        `}</style>
        <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]" ref={howRef}>
          <div className="max-w-[720px]">
            <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#F4E1C1]">
              <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-[#F4E1C1]" />
              HOW WE WORK
            </p>
            <h2 className="mt-4 mb-10 font-heading text-[34px] font-bold leading-[1.14] tracking-[-0.02em] text-white md:text-[42px] md:mb-12">
              From First Diagnostic to <span style={{ color: '#F4E1C1' }}>Measurable Execution</span>
            </h2>
          </div>

          <div className="max-w-[600px]">
            <ul className="timeline" aria-label="Consulting delivery stages">
              {workSteps.map((stage, index) => (
                <li
                  key={stage.number}
                  className={`timeline-item${howSeen ? ' is-visible' : ''}`}
                  style={{ ['--d' as string]: `${index * 0.12}s` }}
                >
                  <span className="dot" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-heading text-[20px] font-semibold leading-[1.3] text-white sm:text-[22px]">
                      {stage.title}
                    </p>
                    <p className="mt-2 max-w-[560px] text-[14px] font-normal leading-7 text-[#E7EFEE] sm:text-[15px]">
                      {stage.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* =========================================================
          05. PROVEN OUTCOMES (4 Case Studies, Home page card layout)
         ========================================================= */}
      <section className="scroll-mt-20 bg-white py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="max-w-[720px]">
            <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-accent">
              <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-accent" />
              Case Studies
            </p>
            <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.14] tracking-[-0.02em] text-ink md:text-[42px]">
              Real Growth Challenges. <span className="text-accent">Measurable Results.</span>
            </h2>
            <p className="mt-4 max-w-[640px] text-[16px] leading-[1.75] text-muted">
              See how focused strategy, clearer operations, and hands-on execution helped businesses unlock sustainable growth.
            </p>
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
                  key={cs.slug}
                  onClick={() => onNavigate('business-growth-case-study', cs.slug)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      onNavigate('business-growth-case-study', cs.slug);
                    }
                  }}
                  role="link"
                  aria-label={`Open case study: ${cs.title}`}
                  tabIndex={0}
                  className={`group relative isolate flex cursor-pointer flex-col overflow-hidden rounded-[8px] border border-line bg-[#1e302d] ${spanClass} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2`}
                >
                  <img
                    src={cs.image}
                    alt={cs.imageAlt}
                    loading="lazy"
                    className="absolute inset-0 z-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-[1] bg-gradient-to-t from-[#111b1a]/95 via-[#111b1a]/40 to-[#111b1a]/10"
                  />
                  <div className={`relative z-10 mt-auto ${padClass}`}>
                    <h3 className={`font-heading font-semibold leading-tight text-white ${titleClass}`}>
                      {cs.title}
                    </h3>
                    <p className={`mt-3 line-clamp-2 text-sm leading-6 text-white/90 ${index === 0 ? 'max-w-[520px]' : 'max-w-[52ch]'}`}>
                      {cs.intro}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          06. CLIENT TESTIMONIALS
         ========================================================= */}
      <section className="scroll-mt-24 overflow-hidden bg-[#f8f5ed] px-6 py-20 lg:px-[5.7vw] lg:py-28">
        <div className="mx-auto grid max-w-[1720px] items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-x-20 lg:gap-y-6">
          <div className="min-w-0 lg:col-start-2 lg:row-start-1 lg:self-end">
            <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#00807a]">
              <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-[#00807a]" />
              CLIENT STORIES
            </p>
            <h2 className="mt-4 max-w-[600px] font-heading text-[36px] font-bold leading-[1.12] tracking-[-0.02em] text-[#173b38] md:text-[46px]">
              Real strategic outcomes, <span className="text-[#00807a]">built together.</span>
            </h2>
          </div>

          {/* Left column: Cutout portrait + floating metric & star badges */}
          <div className="relative mx-auto flex w-full max-w-[500px] items-center justify-center lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:self-center">
            <img
              src={featuredStory.image}
              alt={featuredStory.imageAlt}
              loading="lazy"
              decoding="async"
              className="relative z-10 h-auto w-[96%] max-w-[460px] object-contain"
            />

            {/* Left floating metric card */}
            <div className="absolute left-0 bottom-16 z-20 flex items-center gap-3 rounded-[12px] bg-white px-4 py-3 shadow-[0_14px_32px_rgba(18,56,58,0.14)] sm:-left-2">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#00807a] text-white">
                <Icon name="chart" className="h-5 w-5" />
              </span>
              <div>
                <p className="font-heading text-[16px] font-bold leading-none text-[#173b38]">
                  {featuredStory.outcome.split(' ')[0]}
                </p>
                <p className="mt-1 text-[11.5px] font-medium text-[#5c6a61]">
                  {featuredStory.outcome.split(' ').slice(1).join(' ')}
                </p>
              </div>
            </div>

            {/* Right floating 5-star badge */}
            <div className="absolute right-0 bottom-24 z-20 rounded-[10px] bg-white px-3.5 py-2.5 shadow-[0_14px_32px_rgba(18,56,58,0.14)] sm:-right-2">
              <div className="flex items-center gap-1 text-[#f5b938]" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((star) => (
                  <svg key={star} className="h-4 w-4 fill-current" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: Borderless editorial typography */}
          <div className="min-w-0 lg:col-start-2 lg:row-start-2 lg:self-start">
            <p className="max-w-[580px] font-heading text-[21px] font-semibold leading-[1.35] text-[#173b38] sm:text-[23px] lg:mt-1">
              {featuredStory.heading}
            </p>

            <blockquote className="mt-4 max-w-[580px] text-[16.5px] leading-[1.75] text-[#445754] sm:text-[17.5px]">
              <span className="font-heading text-[24px] font-extrabold leading-none text-[#00807a]">&ldquo;</span>
              {featuredStory.quote}
              <span className="font-heading text-[24px] font-extrabold leading-none text-[#00807a]">&rdquo;</span>
            </blockquote>

            <div className="mt-8 pt-2">
              <p className="font-heading text-[16px] font-bold text-[#173b38]">
                {featuredStory.name}
              </p>
              <p className="mt-0.5 text-[13.5px] text-[#5c6a61]">
                {featuredStory.role}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          07. WHY CHOOSE US
         ========================================================= */}
      <section id="why-business-growth" className="why-choose-us">
        <style>{`
.why-choose-us{background:#fcfcfa;padding:72px 0;font-family:'Inter',sans-serif}
.why-choose-us *{box-sizing:border-box}
.why-choose-us .wcu-shell{max-width:1720px;margin:0 auto;padding:0 max(24px,5.7vw)}
.why-choose-us .wcu-head{text-align:center;display:flex;flex-direction:column;align-items:center;gap:0;max-width:860px;margin:0 auto}
.why-choose-us .wcu-label{display:flex;align-items:center;gap:10px;margin:0 0 16px;font-family:'Manrope',sans-serif;font-size:12px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#008080}
.why-choose-us .wcu-label::before{content:"";width:20px;height:6px;border-radius:999px;background:#008080;flex:none}
.why-choose-us h2{margin:0;font-family:'Manrope',sans-serif;font-weight:700;font-size:42px;line-height:1.14;letter-spacing:-0.02em;color:#173b38}
.why-choose-us h2 span{color:#008080}
.why-choose-us .wcu-sub{margin:18px 0 0;max-width:720px;font-size:17px;line-height:1.75;color:#5c6a61}
.why-choose-us .wcu-grid{margin-top:48px;display:grid;grid-template-columns:1fr 1.6fr 1fr;gap:28px;align-items:stretch}
.why-choose-us .wcu-stack{display:flex;flex-direction:column;gap:24px;min-width:0;height:100%}
.why-choose-us .wcu-card{background:#fff;border:1px solid #e6e9ee;border-radius:8px;padding:32px;box-shadow:0 10px 24px rgba(16,40,50,0.08),0 2px 6px rgba(16,40,50,0.04);text-align:left;display:flex;flex-direction:column;gap:16px;min-width:0;flex:1;transition:transform .28s ease,box-shadow .28s ease,border-color .28s ease}
.why-choose-us .wcu-card:hover{transform:translateY(-6px);box-shadow:0 24px 56px rgba(16,40,50,0.16),0 8px 18px rgba(16,40,50,0.08);border-color:#cfe3df}
.why-choose-us .wcu-card h3{margin:0;font-family:'Manrope',sans-serif;font-weight:700;font-size:28px;line-height:1.2;letter-spacing:-0.01em;color:#173b38}
.why-choose-us .wcu-bar{width:72px;height:4px;background:#00807a;flex:none;border-radius:2px}
.why-choose-us .wcu-card p{margin:0;font-size:16px;line-height:1.75;color:#5c6a61}
.why-choose-us .wcu-photo-wrap{display:flex;align-items:center;justify-content:center;min-width:0}
.why-choose-us .wcu-photo{width:100%;height:auto;display:block;mix-blend-mode:multiply}
@media (min-width:768px) and (max-width:1199px){
 .why-choose-us .wcu-grid{grid-template-columns:1fr 1fr;gap:24px}
 .why-choose-us .wcu-photo-wrap{grid-column:1 / -1;order:-1;max-width:520px;margin:0 auto}
 .why-choose-us .wcu-stack{display:contents}
 .why-choose-us .wcu-card:nth-of-type(1){order:1}
 .why-choose-us .wcu-card:nth-of-type(2){order:2}
 .why-choose-us .wcu-card:nth-of-type(3){order:3}
 .why-choose-us .wcu-card:nth-of-type(4){order:4}
}
@media (max-width:767px){
 .why-choose-us{padding:56px 16px}
 .why-choose-us .wcu-shell{padding:0}
 .why-choose-us .wcu-grid{grid-template-columns:1fr;gap:24px;margin-top:36px}
 .why-choose-us .wcu-photo-wrap{order:-1}
 .why-choose-us .wcu-stack{gap:24px}
 .why-choose-us .wcu-card{padding:24px}
 .why-choose-us .wcu-card h3{font-size:24px}
 .why-choose-us .wcu-sub{font-size:16px}
}
        `}</style>
        <div className="wcu-shell">
          <div className="wcu-head">
            <p className="wcu-label">Why Choose Us</p>
            <h2>
              Why Leaders Choose Our
              <span> Growth &amp; Consulting Services</span>
            </h2>
          </div>

          <div className="wcu-grid">
            <div className="wcu-stack">
              <article className="wcu-card">
                <h3>Strategic Growth Roadmap</h3>
                <div className="wcu-bar" aria-hidden="true" />
                <p>Turn your vision into a clear and actionable strategy for sustainable growth.</p>
              </article>
              <article className="wcu-card">
                <h3>Proven Frameworks</h3>
                <div className="wcu-bar" aria-hidden="true" />
                <p>Apply structured methods that simplify decisions and help you operate efficiently.</p>
              </article>
            </div>

            <div className="wcu-photo-wrap">
              <img
                className="wcu-photo"
                src={`${import.meta.env.BASE_URL}images/why-choose-us.png`}
                alt="Consultant explaining ideas to two colleagues across a meeting table"
              />
            </div>

            <div className="wcu-stack">
              <article className="wcu-card">
                <h3>Measurable Impact</h3>
                <div className="wcu-bar" aria-hidden="true" />
                <p>Track progress with clear milestones and KPIs to see the real impact of our work.</p>
              </article>
              <article className="wcu-card">
                <h3>Hands-on Support</h3>
                <div className="wcu-bar" aria-hidden="true" />
                <p>Work side by side with our team to put plans into action and achieve lasting success.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          08. FAQ (MATCHING TECH & ENGINEERING LAYOUT)
         ========================================================= */}
      <section className="border-b border-[#E7E7E7] bg-white py-16 lg:py-20" aria-labelledby="bg-faq-heading">
        <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start lg:gap-12 xl:gap-16">
            <div className="max-w-[680px]">
              <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#0F7B73]">
                <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-[#0F7B73]" />
                FAQ
              </p>
              <h2
                id="bg-faq-heading"
                className="mt-4 font-heading text-[34px] font-bold leading-[1.14] tracking-[-0.02em] text-[#12332F] md:text-[42px]"
              >
                <AccentLastTwo text="Common Questions About Working Together" />
              </h2>
            </div>

            <div className="flex flex-col gap-[10px] lg:pt-[34px]" role="presentation">
              {faqs.map((faq, idx) => {
                const isOpen = !!openFaq[idx];
                const panelId = `bg-faq-panel-${idx}`;
                const buttonId = `bg-faq-button-${idx}`;
                return (
                  <div key={faq.question} className="border-b border-[#DCE6E3] last:border-b-0">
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
                          className={`h-4 w-4 shrink-0 text-[#5F6F6C] transition-transform duration-200 motion-reduce:transition-none ${isOpen ? 'rotate-180' : 'rotate-0'}`}
                        >
                          <path d="M5 7.5 10 12.5 15 7.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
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
                        <p className="max-w-[640px] pb-5 pr-10 text-[15px] leading-[1.7] text-[#5F6F6C]">{faq.answer}</p>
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
          09. FINAL CTA (HOME PAGE STYLE)
         ========================================================= */}
      <section
        id="strategy-contact"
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
              BUILD YOUR ROADMAP
            </p>

            <h2 className="mt-5 max-w-[600px] font-heading text-[34px] font-bold leading-[1.16] tracking-[-1.2px] text-white md:text-[42px]">
              Turn Strategy Into a Clear{' '}
              <span className="text-[#7ed9cb]">Execution Plan</span>
            </h2>

            <p className="mt-6 max-w-[460px] text-sm leading-7 text-white/75">
              Connect directly with our strategy team for clear guidance on your roadmap, priorities, and next moves without pressure.
            </p>

            <a
              href="#strategy-conversation"
              onClick={() => document.getElementById('strategy-contact-name')?.focus({ preventScroll: true })}
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-4 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#006969] hover:shadow-[0_6px_16px_#173b3812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4"
            >
              Start a Conversation
              <Icon name="arrow" className="h-4 w-4 -rotate-45" />
            </a>

            <div className="mt-10 grid grid-cols-1 gap-3 border-t border-[#c9b99e] pt-6 sm:grid-cols-3 sm:gap-4">
              <div className="flex items-start gap-2 text-xs leading-5 text-white/75">
                <Icon name="check-circle" className="mt-0.5 h-4 w-4 shrink-0 text-[#7ed9cb]" />
                <span>Clear, actionable roadmap</span>
              </div>
              <div className="flex items-start gap-2 text-xs leading-5 text-white/75">
                <Icon name="check-circle" className="mt-0.5 h-4 w-4 shrink-0 text-[#7ed9cb]" />
                <span>Direct senior strategist access</span>
              </div>
              <div className="flex items-start gap-2 text-xs leading-5 text-white/75">
                <Icon name="check-circle" className="mt-0.5 h-4 w-4 shrink-0 text-[#7ed9cb]" />
                <span>No obligation discovery call</span>
              </div>
            </div>
          </div>

          <form
            id="strategy-conversation"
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
                    source: 'business-growth-consulting',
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
            <p className="text-xs font-semibold tracking-widest text-accent">PLAN YOUR GROWTH ROADMAP</p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-ink">Book a Strategy Call</h3>

            <div className="mt-6 grid gap-4">
              <label className="grid gap-1.5 text-xs font-medium text-[#4a5a58]">
                Full Name
                <input
                  id="strategy-contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="John Doe"
                  className="min-h-11 w-full rounded-md border border-[#dfd3bf] bg-[#f7f3ea] px-3 text-sm text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </label>
              <label className="grid gap-1.5 text-xs font-medium text-[#4a5a58]">
                Work Email
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="john@company.com"
                  className="min-h-11 w-full rounded-md border border-[#dfd3bf] bg-[#f7f3ea] px-3 text-sm text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </label>
              <label className="grid gap-1.5 text-xs font-medium text-[#4a5a58]">
                Primary Focus
                <select
                  name="priority"
                  value={ctaScope}
                  onChange={(event) => { setCtaScope(event.target.value); setCtaSubmitted(false); }}
                  className="min-h-11 w-full appearance-none rounded-md border border-[#dfd3bf] bg-[#f7f3ea] px-3 text-sm text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                >
                  <option>Strategy & Roadmap</option>
                  <option>Process & Operations Optimization</option>
                  <option>Market & Product Validation</option>
                  <option>Team & Execution Alignment</option>
                  <option>Other</option>
                </select>
              </label>
            </div>

            <button
              type="submit"
              className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#006969] hover:shadow-[0_6px_16px_#173b3812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4"
            >
              Book a Strategy Call
              <Icon name="arrow" className="h-4 w-4 -rotate-45" />
            </button>

            {ctaSaveError && (
              <p className="mt-3 text-xs text-[#9a3d2f]" role="status" aria-live="polite">
                We couldn&apos;t save your request in this browser. Please try again.
              </p>
            )}
            {ctaSubmitted && (
              <p className="mt-3 text-xs text-[#4a5a58]" role="status" aria-live="polite">
                Thank you. We&apos;ll reach out within 1 business day.
              </p>
            )}

            <p className="mt-3 text-center text-[11px] text-[#7a8785]">
              No obligation è·¯ 30-minute discovery call with our managing partners.
            </p>
            <p className="mt-4 text-center font-sans text-[12px] leading-[1.7] text-muted">By submitting, you agree to our <button type="button" onClick={() => onNavigate('terms')} className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">Terms &amp; Conditions</button> and <button type="button" onClick={() => onNavigate('privacy')} className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">Privacy Policy</button>.</p>
          </form>
        </div>
      </section>
    </div>
  );
}

