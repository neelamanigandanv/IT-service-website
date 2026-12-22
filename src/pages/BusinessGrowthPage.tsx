import React, { useEffect, useRef, useState } from 'react';
import { Icon } from '../components/icons';
import { PageId } from '../types';

interface PageProps {
  onNavigate: (page: PageId) => void;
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

  // Section 07 Why Choose Us Reveal & Gauge State
  const whyRef = useRef<HTMLDivElement | null>(null);
  const [whySeen, setWhySeen] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [whyGaugeStep, setWhyGaugeStep] = useState(0);
  const [whyGaugePaused, setWhyGaugePaused] = useState(false);

  useEffect(() => {
    const el = whyRef.current;
    if (!el || whySeen) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setWhySeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [whySeen]);

  useEffect(() => {
    if (!whySeen || whyGaugePaused || reduceMotion) return;
    const timer = window.setInterval(() => {
      setWhyGaugeStep((prev) => (prev + 1) % 6);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [whySeen, whyGaugePaused, reduceMotion]);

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
      image: `${import.meta.env.BASE_URL}images/${encodeURIComponent('Homepage2.jpg')}`,
    },
    {
      id: 'build-vs-buy',
      areaClass: 'c-scoping',
      title: 'Product & MVP Scoping Advisory',
      description:
        'Helping decide what to custom-build, what to configure, and how to scope an MVP or upgrade so budget and timelines stay protected.',
      image: `${import.meta.env.BASE_URL}images/${encodeURIComponent('Idea to MVP in 2 weeks _ AstroMVP.jpg')}`,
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
  const caseStudies = [
    {
      title: 'Expanding into Two New Regions with a Phased Market Entry Plan',
      summary:
        'Validated regional demand, localized pricing tiers, and sequenced partner-led market entry without overextending core delivery teams.',
      image: `${import.meta.env.BASE_URL}images/business-strategy-corporation-enterprise-startup-concept.jpg`,
      colSpan: 'md:col-span-2 lg:col-span-4',
    },
    {
      title: 'Unifying Sales and Marketing Under One Revenue Process',
      summary:
        'Aligned qualification criteria, CRM handoffs, and shared pipeline KPIs so marketing demand converted cleanly into sales-accepted deals.',
      image: `${import.meta.env.BASE_URL}images/capability-growth.jpg`,
      colSpan: 'md:col-span-2 lg:col-span-2',
    },
    {
      title: 'Cutting Operating Costs Without Slowing Delivery',
      summary:
        'Eliminated duplicate SaaS tooling, streamlined cross-team approvals, and protected client turnaround times while expanding operating margins.',
      image: `${import.meta.env.BASE_URL}images/insight-server-operations.png`,
      colSpan: 'md:col-span-1 lg:col-span-3',
    },
    {
      title: 'Launching a New Service Line in 90 Days',
      summary:
        'Defined offer packaging, unit economics, internal delivery playbooks, and GTM rollout milestones from concept to first signed retainers.',
      image: `${import.meta.env.BASE_URL}images/capability-strategy.jpg`,
      colSpan: 'md:col-span-1 lg:col-span-3',
    },
  ];

  // Section 06: Client Testimonials
  const testimonials = [
    {
      category: 'GROWTH STRATEGY & GTM',
      heading: 'Clear priorities replaced months of reactive pivots.',
      quote:
        'Before our diagnostic, every department had a different top priority. Within two weeks we had a 90-day roadmap, clear owners, and pricing tiers our sales team could actually close.',
      outcome: '90-Day GTM Rollout Completed On Schedule',
      name: 'Claire Bennett',
      role: 'Chief Operating Officer, Meridian Logistics',
      image: `${import.meta.env.BASE_URL}images/capability-strategy.jpg`,
      imageAlt: 'Executive team reviewing strategic growth roadmap',
    },
    {
      category: 'REVENUE OPERATIONS',
      heading: 'Sales and marketing finally operating from one playbook.',
      quote:
        'They helped us fix the handoff between lead generation and account executives, clean up our unit economics, and build weekly KPI reviews that actually drive decisions.',
      outcome: 'Unified Pipeline & Margin Visibility',
      name: 'Daniel Brooks',
      role: 'Managing Director, Northstar Advisory',
      image: `${import.meta.env.BASE_URL}images/client-daniel-brooks.png`,
      imageAlt: 'Daniel Brooks, Managing Director',
    },
    {
      category: 'OPERATIONAL SCALING',
      heading: 'Scaled into new markets without bloating overhead.',
      quote:
        'Instead of handing us a generic slide deck, they worked alongside our leadership team to cut tool waste, tighten delivery workflows, and launch our new regional offer cleanly.',
      outcome: '2 New Regions Launched With Protected Margins',
      name: 'Marcus Vance',
      role: 'VP of Strategy, Synthetix Cloud',
      image: `${import.meta.env.BASE_URL}images/annie-spratt-QckxruozjRg-unsplash.jpg`,
      imageAlt: 'Leadership collaboration meeting',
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
      <section className="relative isolate flex min-h-[min(100svh,840px)] items-center overflow-hidden bg-[#06241F] text-white pt-[112px] pb-12 lg:pt-[118px] lg:pb-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_75%_65%_at_18%_28%,rgba(22,86,72,0.55)_0%,rgba(6,36,31,0)_70%),linear-gradient(125deg,#0C312A_0%,#082620_48%,#051A17_100%)]"
        />

        {/* Desktop right-aligned full-bleed hero visual */}
        <div className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden lg:block">
          <img
            src={`${import.meta.env.BASE_URL}images/${encodeURIComponent('Neon Green Digital Wave Grid.png')}`}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(90deg,#082822_0%,rgba(8,40,34,0.92)_38%,rgba(8,40,34,0.55)_62%,rgba(8,40,34,0.22)_100%)]"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw] lg:py-20">
          <div className="max-w-[660px]">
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

            <div className="mt-9">
              <button
                onClick={onBookCall}
                className="inline-flex min-h-[52px] items-center justify-center rounded-[8px] bg-sand px-8 py-3.5 text-[15px] font-semibold text-[#082523] shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand focus-visible:ring-offset-2 focus-visible:ring-offset-[#082822]"
              >
                Start a Conversation
              </button>
            </div>
          </div>

          {/* Mobile hero visual stacked cleanly below copy */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 shadow-[0_24px_50px_rgba(0,0,0,0.4)] lg:hidden">
            <img
              src={`${import.meta.env.BASE_URL}images/${encodeURIComponent('Neon Green Digital Wave Grid.png')}`}
              alt="Business growth strategy digital wave grid"
              className="aspect-[16/10] w-full object-cover object-center"
            />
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
.bg-bento .card-content{position:relative;z-index:2;display:flex;flex-direction:column;gap:12px;padding:28px;flex:1;min-height:0;justify-content:flex-start}
.bg-bento .card h3{margin:0;font:600 clamp(20px,1.5vw,24px)/1.25 var(--font-body);letter-spacing:-.015em;color:#F4FAF8}
.bg-bento .card p{margin:0;margin-top:auto;font-size:15px;line-height:24px;font-weight:400;color:rgba(244,250,248,.88);max-width:28em}
`}</style>
        <div className="wrap">
          <header className="head max-w-[680px]">
            <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#0A8F84]">
              <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-[#0A8F84]" />
              CORE SERVICES
            </p>
            <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.14] tracking-[-0.02em] text-[#12383A] md:text-[42px]">
              <AccentLastTwo text="Focused Consulting Across Strategy, Operations, and GTM" />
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
          04. HOW WE WORK (matching Tech & Engineering layout)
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
              <AccentLastTwo text="From First Diagnostic to Measurable Execution" light />
            </h2>
          </div>

          <div className="body">
            <ul className="how-list" aria-label="Consulting delivery stages">
              {workSteps.map((stage, index) => {
                const stageIcons = ['compass', 'search', 'layers', 'check-circle'] as const;
                return (
                  <li
                    key={stage.number}
                    className={`how-item group items-start py-2 transition-opacity${howSeen ? ' is-visible' : ''}`}
                    style={{ ['--d' as string]: `${index * 0.12}s` }}
                  >
                    <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] bg-[#12e6c8]/12 text-[#7ff5e3] transition-colors group-hover:bg-[#12e6c8]/22">
                      <Icon name={stageIcons[index] || 'compass'} className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-heading text-[20px] font-semibold leading-[1.3] text-white sm:text-[22px]">
                        {stage.title}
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
                <img
                  src={`${import.meta.env.BASE_URL}images/${encodeURIComponent('Turn Strategy into Action_ Leadership That Delivers Results.jpg')}`}
                  alt=""
                />
              </div>
              <div className="cut front">
                <img
                  src={`${import.meta.env.BASE_URL}images/${encodeURIComponent('Turn Strategy into Action_ Leadership That Delivers Results.jpg')}`}
                  alt="Turn strategy into action with leadership that delivers results"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          05. PROVEN OUTCOMES (4 Case Studies, Home page card layout)
         ========================================================= */}
      <section className="scroll-mt-20 bg-white py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="max-w-[680px]">
            <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-accent">
              <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-accent" />
              PROVEN OUTCOMES
            </p>
            <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.14] tracking-[-0.02em] text-ink md:text-[42px]">
              <AccentLastTwo text="Measurable Shifts in Strategy and Execution" />
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
            {caseStudies.map((cs) => (
              <article
                key={cs.title}
                onClick={() => onNavigate('case-studies')}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onNavigate('case-studies');
                  }
                }}
                role="link"
                aria-label={`Open ${cs.title} case study`}
                tabIndex={0}
                className={`group relative isolate flex min-h-[390px] cursor-pointer flex-col overflow-hidden rounded-[8px] border border-line bg-[#1e302d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${cs.colSpan}`}
              >
                <img
                  src={cs.image}
                  alt={cs.title}
                  loading="lazy"
                  className="absolute inset-0 z-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-[1] bg-gradient-to-t from-[#111b1a]/95 via-[#111b1a]/40 to-[#111b1a]/10"
                />
                <div className="relative z-10 mt-auto p-6 sm:p-8">
                  <h3 className="font-heading text-[23px] font-semibold leading-tight tracking-[-0.6px] text-white sm:text-[26px]">
                    {cs.title}
                  </h3>
                  <p className="mt-3 line-clamp-2 max-w-[52ch] text-sm leading-6 text-white/90">
                    {cs.summary}
                  </p>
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
              <AccentLastTwo text="Real strategic outcomes, built together." />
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
          07. WHY CHOOSE US (matching Tech & Engineering)
         ========================================================= */}
      <section
        id="why-business-growth"
        className="relative isolate overflow-hidden border-t border-[#E6E5DF] bg-[#F8F7F3] py-20 text-[#0F2E2B] lg:py-24"
      >
        <div ref={whyRef} className="relative mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          {(() => {
            const heading = 'Why Leaders Choose Our Growth & Consulting Services';
            const headingWords = heading.split(' ');
            const gaugeStages = [
              { label: 'DIAGNOSTICS', short: 'Diagnostics', angle: -75, detail: 'A clear view of where growth is stuck.' },
              { label: 'STRATEGY', short: 'Strategy', angle: -45, detail: 'Growth strategies built around your market and goals.' },
              { label: 'ROADMAP', short: 'Roadmap', angle: -15, detail: 'Priorities, owners and timelines your team can follow.' },
              { label: 'EXECUTION', short: 'Execution', angle: 15, detail: 'Hands-on support to put the plan into action.' },
              { label: 'OPTIMIZATION', short: 'Optimization', angle: 45, detail: 'Ongoing improvements guided by your KPIs.' },
              { label: 'ADVISORY', short: 'Advisory', angle: 75, detail: 'Senior guidance whenever decisions get complex.' },
            ];
            const stackItems = ['Market sizing', 'OKRs', 'Financial modeling', 'KPI dashboards', 'Process mapping', 'Competitor analysis'];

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
                      <h3 className="font-['Manrope'] text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-white">Full-cycle growth expertise</h3>
                      <p className="mt-4 max-w-[48ch] text-[16px] leading-[1.75] text-[#D7EAE8]">
                        Complete growth support from business diagnostics and strategy to execution, process optimization, and ongoing advisory.
                      </p>

                      <div className="mt-8 rounded-[12px] border border-white/10 bg-white/[0.04] px-4 pb-4 pt-5">
                        <svg viewBox="0 0 420 182" className="w-full max-w-[420px] overflow-visible" aria-label="Full-cycle growth expertise gauge" role="img">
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
                          <text x="82" y="150" textAnchor="end" className={`text-[9.5px] font-semibold tracking-[0.06em] ${whyGaugeStep === 0 ? 'fill-[#DFF7F5]' : 'fill-[#9FC7C3]'}`}>DIAGNOSTICS</text>
                          <text x="98" y="96" textAnchor="end" className={`text-[9.5px] font-semibold tracking-[0.06em] ${whyGaugeStep === 1 ? 'fill-[#DFF7F5]' : 'fill-[#9FC7C3]'}`}>STRATEGY</text>
                          <text x="155" y="40" textAnchor="end" className={`text-[9.5px] font-semibold tracking-[0.06em] ${whyGaugeStep === 2 ? 'fill-[#DFF7F5]' : 'fill-[#9FC7C3]'}`}>ROADMAP</text>
                          <text x="265" y="40" textAnchor="start" className={`text-[9.5px] font-semibold tracking-[0.06em] ${whyGaugeStep === 3 ? 'fill-[#DFF7F5]' : 'fill-[#9FC7C3]'}`}>EXECUTION</text>
                          <text x="322" y="96" textAnchor="start" className={`text-[9.5px] font-semibold tracking-[0.06em] ${whyGaugeStep === 4 ? 'fill-[#DFF7F5]' : 'fill-[#9FC7C3]'}`}>OPTIMIZATION</text>
                          <text x="338" y="150" textAnchor="start" className={`text-[9.5px] font-semibold tracking-[0.06em] ${whyGaugeStep === 5 ? 'fill-[#DFF7F5]' : 'fill-[#9FC7C3]'}`}>ADVISORY</text>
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
                      <h3 className="font-['Manrope'] text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0F2E2B]">Confidential and objective</h3>
                      <p className="mt-4 max-w-[50ch] text-[16px] leading-[1.75] text-[#4A5F5C]">
                        Your financials, plans and data stay protected under NDA, with independent advice focused only on your outcomes.
                      </p>
                    </article>

                    <article onMouseMove={handleTiltMove} onMouseLeave={handleTiltLeave} style={{ ...lightCard, ...reveal('left', 300) }}>
                      <h3 className="font-['Manrope'] text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0F2E2B]">Measurable outcomes</h3>
                      <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.75] text-[#4A5F5C]">
                        Clear milestones, regular progress reviews and KPIs agreed upfront, so you always see what changed and what is next.
                      </p>
                      <div className="mt-7" aria-hidden="true">
                        <div className="mb-2 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4A5F5C]">
                          <span>Engagement progress</span>
                          <span className="text-[#007A78]">On track</span>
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
                      <h3 className="mt-4 font-['Manrope'] text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0F2E2B]">Strategy you fully own</h3>
                      <p className="mt-4 max-w-[50ch] text-[16px] leading-[1.75] text-[#4A5F5C]">
                        Every strategy document, roadmap, financial model and playbook is yours, written in plain language your team can run without us.
                      </p>
                    </article>

                    <article onMouseMove={handleTiltMove} onMouseLeave={handleTiltLeave} style={{ ...lightCard, ...reveal('right', 230) }}>
                      <p className="font-['Manrope'] text-[52px] font-semibold leading-none tracking-[-0.04em] text-[#0F2E2B] sm:text-[60px]">90 Days</p>
                      <h3 className="mt-4 font-['Manrope'] text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0F2E2B]">Built to scale with you</h3>
                      <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.75] text-[#4A5F5C]">
                        To first measurable milestone—growth plans and operating models designed to hold up as your revenue, team and markets expand.
                      </p>
                      <div className="mt-7" aria-label="Growth execution flow from baseline to results" role="img">
                        <div className="flex items-center gap-2 sm:gap-3">
                          {[
                            { label: 'Baseline', value: 'Diagnose' },
                            { label: 'Growth plan', value: 'Execute' },
                            { label: 'Results', value: 'Scale' },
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
                      <h3 className="font-['Manrope'] text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0F2E2B]">Proven frameworks and tools</h3>
                      <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.75] text-[#4A5F5C]">
                        Practical frameworks, market research and analytics tools chosen to turn your data into clear decisions.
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
                          <span className="inline-flex h-11 min-w-[108px] items-center justify-center rounded-full border border-[#BFD8D5] bg-white px-4 text-[12px] font-bold uppercase tracking-[0.1em] text-[#007A78] shadow-sm">
                            Strategy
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
              No obligation 路 30-minute discovery call with our managing partners.
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
