import { useEffect, useRef, useState } from 'react';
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

export function DigitalGrowthPage({ onNavigate, onBookCall }: PageProps) {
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

  const [reduceMotion, setReduceMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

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

  // Section 08 FAQ Accordion State (5 focused questions)
  const [openFaq, setOpenFaq] = useState<Record<number, boolean>>({
    0: true,
    1: false,
    2: false,
    3: false,
    4: false,
  });

  const [ctaScope, setCtaScope] = useState('SEO & Organic Growth');
  const [ctaSubmitted, setCtaSubmitted] = useState(false);
  const [ctaSaveError, setCtaSaveError] = useState(false);

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  // Section 02: Where Growth Leaks Data (3-card layout matching Tech & Engineering)
  const frictionPoints = [
    {
      icon: 'chart' as const,
      title: 'Demand is inconsistent and pipeline feels unpredictable',
      text: 'Growth depends on word-of-mouth or sporadic pushes with no steady stream of qualified demand.',
      cardBg: '#FFFFFF',
      iconColor: '#0E9F91',
      titleColor: '#12383A',
      textColor: '#5B6E70',
      decor: true,
      decorClass: 'bg-[#E6F4F3]',
    },
    {
      icon: 'zap' as const,
      title: 'Visitors arrive from ads or search, but conversions stall',
      text: 'Traffic comes in, yet friction, weak messaging, or confusing user flows lose buyers before they convert.',
      cardBg: '#12E6C8',
      iconColor: '#083D3B',
      titleColor: '#083D3B',
      textColor: '#0B4A48',
      decor: true,
      decorClass: 'bg-[#0DC9AF]',
    },
    {
      icon: 'shield' as const,
      title: 'You cannot tell which channels actually drive revenue',
      text: 'Missing or messy tracking leaves teams guessing where budget is wasted and what actually works.',
      cardBg: '#0B3B3A',
      iconColor: '#2EE5CE',
      titleColor: '#FFFFFF',
      textColor: '#D6ECE9',
      decor: false,
      decorClass: '',
    },
  ];

  // Section 03: Digital Growth Services Data
  const digitalGrowthServices = [
    {
      id: 'seo',
      number: '01',
      title: 'Search Engine Optimization',
      description:
        'Improve organic search visibility, technical site health, and high-intent keyword rankings so the right buyers find your business consistently over time.',
      cta: 'Explore SEO',
      tag: 'Organic Demand',
      icon: 'search' as const,
    },
    {
      id: 'social',
      number: '02',
      title: 'Social Media Marketing',
      description:
        'Build brand presence, audience engagement, and content across social channels to stay top-of-mind and support demand generation.',
      cta: 'Explore Social Growth',
      tag: 'Brand & Distribution',
      icon: 'share' as const,
    },
    {
      id: 'performance',
      number: '03',
      title: 'Performance Marketing',
      description:
        'Run targeted paid acquisition campaigns across search, social, and display channels focused on measurable leads, sign-ups, or revenue—with close attention to CPL and ROAS.',
      cta: 'Explore Performance Marketing',
      tag: 'Paid Acquisition',
      icon: 'chart' as const,
    },
    {
      id: 'cro',
      number: '04',
      title: 'Conversion Rate Optimization',
      description:
        'Improve user journeys, calls-to-action, forms, and page experiences so a higher share of existing visitors turn into qualified leads or paying customers.',
      cta: 'Explore CRO',
      tag: 'Conversion Lift',
      icon: 'zap' as const,
    },
    {
      id: 'funnels',
      number: '05',
      title: 'Landing Page & Funnel Optimization',
      description:
        'Design and optimize dedicated landing pages and conversion funnels mapped to campaign intent and user needs.',
      cta: 'Explore Funnel Optimization',
      tag: 'Funnel Architecture',
      icon: 'globe' as const,
    },
    {
      id: 'automation',
      number: '06',
      title: 'Analytics, CRM & Marketing Automation',
      description:
        'Connect tracking, lead routing, and nurture flows between your website, analytics, and CRM so teams can act on leads quickly.',
      cta: 'Explore Marketing Automation',
      tag: 'RevOps & Tracking',
      icon: 'cpu' as const,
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
    {
      id: 'cs-04',
      title: 'CASE STUDY 04: CRM & Lifecycle Automation',
      client: 'Velocity Commerce',
      industry: 'B2B SaaS & Retail Tech',
      image:
        'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
      badge: 'Lifecycle & Revenue Ops',
      stats: [
        { label: 'MQL-to-SQL Rate', value: '+52%' },
        { label: 'Pipeline Attribution', value: '100%' },
        { label: 'Sales Cycle Speed', value: '-28%' },
      ],
      focus:
        'Automated HubSpot lead scoring, instant sales routing, and multi-touch attribution dashboards.',
      whatWeSolve:
        'Leads sitting unworked for days and disconnected reporting between ad platforms and sales.',
      whatChanges:
        '+52% lift in MQL-to-SQL conversion and 100% closed-loop visibility across all paid and organic channels.',
      testimonial:
        '"Marketing and sales now operate from the same live pipeline numbers every single day."',
      author: 'Nadia Patel, Head of Growth at Velocity Commerce',
    },
  ];

  // Section 06: Client Testimonials Data
  const testimonials = [
    {
      category: 'ORGANIC & PAID GROWTH',
      heading: 'More qualified demos without inflating ad spend.',
      quote:
        'They rebuilt our landing pages and cleaned up our Google Ads and SEO structure. Within one quarter, lead volume doubled while our cost per qualified demo dropped noticeably.',
      outcome: '-41% Cost Per Qualified Lead',
      name: 'Rachel Morales',
      role: 'VP of Marketing, Synthetix Cloud',
      image: `${import.meta.env.BASE_URL}images/capability-growth.jpg`,
      imageAlt: 'Marketing team reviewing digital growth metrics together',
    },
    {
      category: 'CONVERSION OPTIMIZATION',
      heading: 'Finally able to trace every campaign back to pipeline.',
      quote:
        'Before working together, our ad platforms and CRM told completely different stories. Now we have clean attribution, faster landing pages, and a funnel our sales team trusts.',
      outcome: '2.4x Landing Page Conversion Rate',
      name: 'Daniel Brooks',
      role: 'Head of Revenue Operations, Northstar Logistics',
      image: `${import.meta.env.BASE_URL}images/client-daniel-brooks.png`,
      imageAlt: 'Daniel Brooks, Head of Revenue Operations',
    },
    {
      category: 'FULL-FUNNEL PERFORMANCE',
      heading: 'Consistent inbound demand we can plan around.',
      quote:
        'Instead of chasing vanity clicks, their team focused on search intent, message clarity, and CRM follow-up. Every month we see sharper targeting and stronger pipeline.',
      outcome: '3.2x Qualified Pipeline Velocity',
      name: 'Elena Patel',
      role: 'Founder, Clearline Health',
      image: `${import.meta.env.BASE_URL}images/annie-spratt-QckxruozjRg-unsplash.jpg`,
      imageAlt: 'Digital growth collaboration session',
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

  // Section 08: FAQ Questions & Answers Data (5 items)
  const faqList = [
    {
      q: 'How long does SEO take to show results?',
      a: 'SEO usually builds over several months. Early signs such as better rankings, indexed pages and rising impressions often appear sooner. Paid campaigns and landing page tests can show results within weeks.',
    },
    {
      q: 'Should we start with SEO, paid ads, or conversion optimization?',
      a: 'It depends on where growth is leaking. We begin with an audit of your traffic, funnel and tracking, then start with the channel that has the clearest gap. If you already get traffic but few leads, conversion work usually pays back first.',
    },
    {
      q: 'How do you improve ROAS without increasing ad spend?',
      a: 'We improve what happens after the click: landing page match, forms, offers and tracking. We also remove wasted spend on low-intent keywords and audiences, so the same budget produces more qualified leads.',
    },
    {
      q: 'How do you track which channels actually bring revenue?',
      a: 'We connect your website analytics, ad platforms and CRM, so each lead can be followed from first click to closed deal. Reports then show cost per lead and revenue by channel, not just clicks.',
    },
    {
      q: 'Do you build and test landing pages too?',
      a: 'Yes. We design landing pages for each campaign and run A/B tests on headlines, forms and calls to action. Winning versions become the new baseline, so results improve every month.',
    },
  ];
  return (
    <div className="bg-canvas text-ink">
      {/* =========================================================================
          01 — HERO SECTION
          ========================================================================= */}
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#06241F] text-white pt-[96px] pb-10 lg:h-[100svh] lg:min-h-[640px] lg:max-h-[820px] lg:pt-[96px] lg:pb-10">
        {/* Background gradient matching the hero visual palette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_75%_65%_at_18%_28%,rgba(22,86,72,0.55)_0%,rgba(6,36,31,0)_70%),linear-gradient(125deg,#0C312A_0%,#082620_48%,#051A17_100%)]"
        />

        {/* Desktop right-aligned full-bleed hero growth visual */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[62%] overflow-hidden lg:block"
          style={{
            WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.35) 16%, rgba(0,0,0,0.85) 34%, #000 50%)',
            maskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.35) 16%, rgba(0,0,0,0.85) 34%, #000 50%)',
          }}
        >
          <img
            src={`${import.meta.env.BASE_URL}images/digital-growth-hero.jpg`}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-right"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="max-w-[660px]">
            <p className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-sand">
              <span aria-hidden="true" className="inline-block h-[2px] w-6 rounded-full bg-sand" />
              DIGITAL GROWTH &amp; EXPERIENCE
            </p>

            <h1 className="mt-5 font-heading text-[34px] font-medium leading-[1.18] tracking-[-0.025em] text-white sm:text-[44px] lg:text-[48px] xl:text-[52px]">
              <span className="block lg:whitespace-nowrap">Turn high-intent traffic</span>
              <span className="block lg:whitespace-nowrap">
                into{' '}
                <span
                  className="font-normal italic tracking-[-0.01em] text-[#F7EAD2]"
                  style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                >
                  qualified leads
                </span>
              </span>
              <span className="block lg:whitespace-nowrap">and higher ROAS</span>
            </h1>

            <p className="mt-6 max-w-[540px] text-[16px] font-normal leading-[1.75] text-[#C5DBD6] sm:text-[17px]">
              Convert more search and paid visitors into qualified leads through focused conversion optimization and connected analytics.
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

          {/* Mobile hero growth visual stacked cleanly below copy */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 shadow-[0_24px_50px_rgba(0,0,0,0.4)] lg:hidden">
            <img
              src={`${import.meta.env.BASE_URL}images/digital-growth-hero.jpg`}
              alt="Digital growth analytics chart showing upward performance"
              className="aspect-[16/10] w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* =========================================================================
          02 — WHERE THE FRICTION STARTS
          ========================================================================= */}
      <section id="growth-leaks" className="relative overflow-hidden bg-[#F4F9F9] py-16 lg:py-24 scroll-mt-20">
        <div ref={frictionRef} className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="max-w-[680px]">
            <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#0A8F84]">
              <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-[#0A8F84]" />
              WHERE THE FRICTION STARTS
            </p>
            <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.14] tracking-[-0.02em] text-[#12383A] md:text-[42px]">
              <AccentLastTwo text="Where Traffic Fails to Move Forward" />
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

      {/* =========================================================================
          03 — DIGITAL GROWTH SERVICES (6-card Bento matching Tech & Engineering)
          ========================================================================= */}
      <section id="growth-services" className="dg-bento scroll-mt-20">
        <style>{`
.dg-bento{--bg:#FDFBF6;--ink:#123A36;--teal:#0A6E64;--font-body:'Manrope',system-ui,-apple-system,'Segoe UI',sans-serif;background:var(--bg);color:var(--ink);font-family:var(--font-body);font-size:14px;line-height:1.5;-webkit-font-smoothing:antialiased}
.dg-bento *,.dg-bento *::before,.dg-bento *::after{box-sizing:border-box}
.dg-bento .wrap{max-width:1720px;margin:0 auto;padding-block:56px 72px;padding-left:max(24px,env(safe-area-inset-left,0px));padding-right:max(24px,env(safe-area-inset-right,0px))}
@media (min-width:1024px){.dg-bento .wrap{padding-left:5.7vw;padding-right:5.7vw}}
.dg-bento .head{margin-bottom:44px}
.dg-bento .grid{display:grid;gap:14px;grid-template-columns:1fr}
@media (min-width:640px){.dg-bento .grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (min-width:1024px){
  .dg-bento .grid{
    grid-template-columns:repeat(3,minmax(0,1fr));
    grid-template-rows:repeat(8,minmax(124px,auto));
    grid-template-areas:"a b c" "a b c" "a b c" "a f c" "d f c" "d f e" "d f e" "d f e";
  }
  .dg-bento .c-seo{grid-area:a}
  .dg-bento .c-social{grid-area:b}
  .dg-bento .c-perf{grid-area:c}
  .dg-bento .c-cro{grid-area:d}
  .dg-bento .c-funnel{grid-area:f}
  .dg-bento .c-crm{grid-area:e}
}
.dg-bento .card{position:relative;display:flex;flex-direction:column;min-width:0;min-height:420px;padding:0;overflow:hidden;background:#071314;color:#F4FAF8;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08),inset 0 -90px 120px -70px rgba(0,0,0,.45),0 18px 40px -28px rgba(10,24,22,.45);transition:transform .4s cubic-bezier(.2,.7,.2,1),box-shadow .4s}
.dg-bento .card:hover{transform:translateY(-4px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.10),inset 0 -110px 140px -70px rgba(0,0,0,.52),0 26px 55px -30px rgba(10,24,22,.55)}
.dg-bento .media-layer{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0}
.dg-bento .c-funnel{background:#070709}
.dg-bento .c-funnel .media-layer{object-fit:contain;object-position:center 58%;padding:72px 12px 96px}
.dg-bento .shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,20,18,.62) 0%,rgba(6,20,18,.22) 38%,rgba(6,20,18,.78) 100%);z-index:1}
.dg-bento .card-content{position:relative;z-index:2;display:flex;flex-direction:column;gap:12px;padding:28px;flex:1;min-height:0;justify-content:flex-start}
.dg-bento .card h3{margin:0;font:600 clamp(20px,1.5vw,24px)/1.25 var(--font-body);letter-spacing:-.015em;color:#F4FAF8}
.dg-bento .card p{margin:0;margin-top:auto;font-size:15px;line-height:24px;font-weight:400;color:rgba(244,250,248,.88);max-width:28em}
`}</style>
        <div className="wrap">
          <header className="head max-w-[680px]">
            <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#0A8F84]">
              <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-[#0A8F84]" />
              DIGITAL GROWTH SERVICES
            </p>
            <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.14] tracking-[-0.02em] text-[#12383A] md:text-[42px]">
              <AccentLastTwo text="Growth Systems That Turn Attention Into Pipeline" />
            </h2>
          </header>

          <div className="grid">
            {digitalGrowthServices.map((service, idx) => {
              const areaClassMap = [
                'c-seo',
                'c-social',
                'c-perf',
                'c-cro',
                'c-funnel',
                'c-crm',
              ];
              const mediaMap = [
                { type: 'image' as const, src: `${import.meta.env.BASE_URL}images/dg-seo-card.jpg` },
                {
                  type: 'image' as const,
                  src: `${import.meta.env.BASE_URL}images/${encodeURIComponent('Digital Marketing Services in Mohali for Better Business Growth.jpeg')}`,
                },
                { type: 'video' as const, src: `${import.meta.env.BASE_URL}images/zendigitaltemplate_pindown.io_1797924225.mp4` },
                { type: 'image' as const, src: `${import.meta.env.BASE_URL}images/706963c90649aed27a463deec6f8148d.jpg.jpeg` },
                { type: 'image' as const, src: `${import.meta.env.BASE_URL}images/9ddf472886472875fdd236d30cf0d409.jpg.jpeg` },
                { type: 'video' as const, src: `${import.meta.env.BASE_URL}images/refined_video.mp4` },
              ];
              const media = mediaMap[idx];
              const areaClass = areaClassMap[idx] || '';

              return (
                <article key={service.id} className={`card ${areaClass}`}>
                  {media?.type === 'video' ? (
                    <video
                      src={media.src}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-hidden="true"
                      className="media-layer"
                    />
                  ) : (
                    <img
                      src={media?.src}
                      alt=""
                      loading="lazy"
                      aria-hidden="true"
                      className="media-layer"
                    />
                  )}
                  <div className="shade" aria-hidden="true" />
                  <div className="card-content">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          04 — HOW WE WORK (matching Tech & Engineering layout)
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
              <AccentLastTwo text="A Structured Path From Leakage Audit to Predictable Scale" light />
            </h2>
          </div>

          <div className="body">
            <ul className="how-list" aria-label="Digital growth delivery stages">
              {workStages.map((stage, index) => {
                const stageIcons = ['search', 'compass', 'zap', 'chart'] as const;
                const cleanTitle = stage.title
                  .replace(/^\d+\s*[—-]\s*/, '')
                  .toLowerCase()
                  .replace(/\b\w/g, (c) => c.toUpperCase());
                return (
                  <li
                    key={stage.number}
                    className={`how-item group items-start py-2 transition-opacity${howSeen ? ' is-visible' : ''}`}
                    style={{ ['--d' as string]: `${index * 0.12}s` }}
                  >
                    <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] bg-[#12e6c8]/12 text-[#7ff5e3] transition-colors group-hover:bg-[#12e6c8]/22">
                      <Icon name={stageIcons[index] || 'chart'} className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-heading text-[20px] font-semibold leading-[1.3] text-white sm:text-[22px]">
                        {cleanTitle}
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
                <img src={`${import.meta.env.BASE_URL}images/${encodeURIComponent('Daily grow inspiration.jpg')}`} alt="" />
              </div>
              <div className="cut front">
                <img
                  src={`${import.meta.env.BASE_URL}images/${encodeURIComponent('Daily grow inspiration.jpg')}`}
                  alt="Digital growth strategy and analytics performance planning"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          06 — SELECTED GROWTH WORK
          ========================================================================= */}
      <section id="work" className="scroll-mt-20 bg-white py-20 lg:py-24 border-b border-line">
        <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="max-w-[680px]">
            <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-accent">
              <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-accent" />
              SELECTED GROWTH WORK
            </p>
            <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.14] tracking-[-0.02em] text-ink md:text-[42px]">
              <AccentLastTwo text="Turning Digital Friction Into Measurable Growth" />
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
                  aria-label={`Open ${cs.title} case study`}
                  tabIndex={0}
                  className={`group relative isolate flex cursor-pointer flex-col overflow-hidden rounded-[8px] border border-line bg-[#1e302d] ${spanClass} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2`}
                >
                  <img
                    src={cs.image}
                    alt={cs.title}
                    loading="lazy"
                    className="absolute inset-0 z-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
                  />
                  <div aria-hidden="true" className="absolute inset-0 z-[1] bg-gradient-to-t from-[#111b1a]/95 via-[#111b1a]/40 to-[#111b1a]/10" />
                  <div className={`relative z-10 mt-auto ${padClass}`}>
                    <h3 className={`font-heading font-semibold leading-tight text-white ${titleClass}`}>
                      {cs.client} — {cs.title.replace(/^CASE STUDY 0\d:\s*/i, '')}
                    </h3>
                    <p className={`mt-3 line-clamp-2 text-sm leading-6 text-white/90 ${index === 0 ? 'max-w-[520px]' : 'max-w-[52ch]'}`}>
                      {cs.focus}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>


      {/* =========================================================================
          06 — CLIENT TESTIMONIALS
          ========================================================================= */}
      <section className="scroll-mt-24 overflow-hidden border-t border-line bg-[#eaf2ed] px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
        <div className="relative z-10 mx-auto mb-8 max-w-[960px] text-center sm:mb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            CLIENT STORIES
          </p>
          <h2 className="mt-3 font-heading text-[34px] font-bold leading-[1.16] tracking-[-1.2px] text-ink md:text-[42px]">
            Real growth outcomes, measured together.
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
      </section>

      {/* =========================================================================
          07 — WHY CHOOSE US
          ========================================================================= */}
      <section
        id="why-digital-growth"
        className="relative isolate overflow-hidden border-t border-[#E6E5DF] bg-[#F8F7F3] py-20 text-[#0F2E2B] lg:py-24"
      >
        <div ref={whyRef} className="relative mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          {(() => {
            const heading = 'Why Brands Choose Our Digital Growth Services';
            const headingWords = heading.split(' ');
            const gaugeStages = [
              { label: 'SEO', short: 'SEO', angle: -75, detail: 'Search visibility that brings in ready-to-buy visitors.' },
              { label: 'PAID MEDIA', short: 'Paid Media', angle: -45, detail: 'Campaigns managed against cost per lead and ROAS.' },
              { label: 'LANDING PAGES', short: 'Landing Pages', angle: -15, detail: 'Pages built to match the intent behind each click.' },
              { label: 'CRO', short: 'CRO', angle: 15, detail: 'Testing and fixes that lift your conversion rate.' },
              { label: 'ANALYTICS', short: 'Analytics', angle: 45, detail: 'Clean tracking you can trust across every channel.' },
              { label: 'REPORTING', short: 'Reporting', angle: 75, detail: 'Clear reports on what drives leads and revenue.' },
            ];
            const stackItems = ['Google Analytics 4', 'Google Ads', 'Meta Ads', 'Tag Manager', 'HubSpot', 'Looker Studio'];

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
                      <h3 className="font-['Manrope'] text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-white">Full-funnel growth expertise</h3>
                      <p className="mt-4 max-w-[48ch] text-[16px] leading-[1.75] text-[#D7EAE8]">
                        Complete growth support from search and paid media to conversion optimization, analytics, and reporting.
                      </p>

                      <div className="mt-8 rounded-[12px] border border-white/10 bg-white/[0.04] px-4 pb-4 pt-5">
                        <svg viewBox="0 0 420 182" className="w-full max-w-[420px] overflow-visible" aria-label="Full-funnel growth expertise gauge" role="img">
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
                          <text x="82" y="150" textAnchor="end" className={`text-[9.5px] font-semibold tracking-[0.06em] ${whyGaugeStep === 0 ? 'fill-[#DFF7F5]' : 'fill-[#9FC7C3]'}`}>SEO</text>
                          <text x="98" y="96" textAnchor="end" className={`text-[9.5px] font-semibold tracking-[0.06em] ${whyGaugeStep === 1 ? 'fill-[#DFF7F5]' : 'fill-[#9FC7C3]'}`}>PAID MEDIA</text>
                          <text x="155" y="40" textAnchor="end" className={`text-[9.5px] font-semibold tracking-[0.06em] ${whyGaugeStep === 2 ? 'fill-[#DFF7F5]' : 'fill-[#9FC7C3]'}`}>LANDING PAGES</text>
                          <text x="265" y="40" textAnchor="start" className={`text-[9.5px] font-semibold tracking-[0.06em] ${whyGaugeStep === 3 ? 'fill-[#DFF7F5]' : 'fill-[#9FC7C3]'}`}>CRO</text>
                          <text x="322" y="96" textAnchor="start" className={`text-[9.5px] font-semibold tracking-[0.06em] ${whyGaugeStep === 4 ? 'fill-[#DFF7F5]' : 'fill-[#9FC7C3]'}`}>ANALYTICS</text>
                          <text x="338" y="150" textAnchor="start" className={`text-[9.5px] font-semibold tracking-[0.06em] ${whyGaugeStep === 5 ? 'fill-[#DFF7F5]' : 'fill-[#9FC7C3]'}`}>REPORTING</text>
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
                      <h3 className="font-['Manrope'] text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0F2E2B]">Transparent reporting</h3>
                      <p className="mt-4 max-w-[50ch] text-[16px] leading-[1.75] text-[#4A5F5C]">
                        Plain-language dashboards and regular reviews that show spend, results, and next steps, with no hidden metrics.
                      </p>
                    </article>

                    <article onMouseMove={handleTiltMove} onMouseLeave={handleTiltLeave} style={{ ...lightCard, ...reveal('left', 300) }}>
                      <h3 className="font-['Manrope'] text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0F2E2B]">Always improving</h3>
                      <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.75] text-[#4A5F5C]">
                        Monthly testing roadmaps and clear targets, so every campaign gets sharper over time.
                      </p>
                      <div className="mt-7" aria-hidden="true">
                        <div className="mb-2 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4A5F5C]">
                          <span>Campaign progress</span>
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
                      <h3 className="mt-4 font-['Manrope'] text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0F2E2B]">Account and data ownership</h3>
                      <p className="mt-4 max-w-[50ch] text-[16px] leading-[1.75] text-[#4A5F5C]">
                        You own your ad accounts, analytics properties, and reports from day one, with full access and no lock-in.
                      </p>
                    </article>

                    <article onMouseMove={handleTiltMove} onMouseLeave={handleTiltLeave} style={{ ...lightCard, ...reveal('right', 230) }}>
                      <p className="font-['Manrope'] text-[52px] font-semibold leading-none tracking-[-0.04em] text-[#0F2E2B] sm:text-[60px]">41%</p>
                      <h3 className="mt-4 font-['Manrope'] text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0F2E2B]">Lower cost per lead</h3>
                      <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.75] text-[#4A5F5C]">
                        Continuous testing and budget optimization that reduce acquisition costs while lead quality improves.
                      </p>
                      <div className="mt-7" aria-label="Growth funnel flow from traffic to revenue" role="img">
                        <div className="flex items-center gap-2 sm:gap-3">
                          {[
                            { label: 'Traffic', value: 'Attract' },
                            { label: 'Conversion', value: 'Optimize' },
                            { label: 'Revenue', value: 'Track' },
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
                      <h3 className="font-['Manrope'] text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0F2E2B]">Modern marketing stack</h3>
                      <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.75] text-[#4A5F5C]">
                        Trusted analytics, tag management, and CRM tools connected into one clear view of performance.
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
                            Tracking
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

      {/* =========================================================================
          08 — FAQ
          ========================================================================= */}
      <section id="faq" className="border-b border-[#E7E7E7] bg-white py-16 lg:py-20" aria-labelledby="dg-faq-heading">
        <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start lg:gap-12 xl:gap-16">
            <div className="max-w-[680px]">
              <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#0F7B73]">
                <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-[#0F7B73]" />
                FAQ
              </p>
              <h2
                id="dg-faq-heading"
                className="mt-4 font-heading text-[34px] font-bold leading-[1.14] tracking-[-0.02em] text-[#12332F] md:text-[42px]"
              >
                <AccentLastTwo text="Practical Answers Before You Start" />
              </h2>
            </div>

            <div className="flex flex-col gap-[10px] lg:pt-[34px]" role="presentation">
              {faqList.map((item, idx) => {
                const isOpen = !!openFaq[idx];
                const panelId = `dg-faq-panel-${idx}`;
                const buttonId = `dg-faq-button-${idx}`;
                return (
                  <div key={item.q} className="border-b border-[#DCE6E3] last:border-b-0">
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
                        <p className="max-w-[640px] pb-5 pr-10 text-[15px] leading-[1.7] text-[#5F6F6C]">{item.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          09 — FINAL CTA
          ========================================================================= */}
      <section
        id="growth-contact"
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
              READY TO CLOSE THE GROWTH GAPS?
            </p>

            <h2 className="mt-5 max-w-[600px] font-heading text-[34px] font-bold leading-[1.16] tracking-[-1.2px] text-white md:text-[42px]">
              Turn More of Your Traffic Into Real{' '}
              <span className="text-[#7ed9cb]">Pipeline</span>
            </h2>


            <a
              href="#growth-conversation"
              onClick={() => document.getElementById('growth-contact-name')?.focus({ preventScroll: true })}
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-4 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#006969] hover:shadow-[0_6px_16px_#173b3812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4"
            >
              Start a Conversation
              <Icon name="arrow" className="h-4 w-4 -rotate-45" />
            </a>

            <div className="mt-10 grid grid-cols-1 gap-3 border-t border-[#c9b99e] pt-6 sm:grid-cols-3 sm:gap-4">
              <div className="flex items-start gap-2 text-xs leading-5 text-white/75">
                <Icon name="check-circle" className="mt-0.5 h-4 w-4 shrink-0 text-[#7ed9cb]" />
                <span>Zero long-term lock-in</span>
              </div>
              <div className="flex items-start gap-2 text-xs leading-5 text-white/75">
                <Icon name="check-circle" className="mt-0.5 h-4 w-4 shrink-0 text-[#7ed9cb]" />
                <span>Direct platform account ownership</span>
              </div>
              <div className="flex items-start gap-2 text-xs leading-5 text-white/75">
                <Icon name="check-circle" className="mt-0.5 h-4 w-4 shrink-0 text-[#7ed9cb]" />
                <span>Closed-loop pipeline attribution</span>
              </div>
            </div>
          </div>

          <form
            id="growth-conversation"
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
                    source: 'digital-growth',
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
            <p className="text-xs font-semibold tracking-widest text-accent">PLAN YOUR GROWTH SPRINT</p>
            <h3 className="mt-3 font-heading text-2xl font-semibold tracking-[-0.7px] text-ink">Book a Growth Strategy Call</h3>
            <p className="mt-3 text-sm text-muted">30-minute call with our growth team. No obligation.</p>

            <div className="mt-7 grid gap-4">
              <label className="block text-sm font-medium text-ink">
                Full name
                <input
                  id="growth-contact-name"
                  name="name"
                  required
                  placeholder="John Smith"
                  autoComplete="name"
                  className="mt-2 min-h-12 w-full rounded-lg border border-[#e2cfb1] bg-[#fffcf6] px-4 py-3 text-sm text-ink transition-[border-color,box-shadow] duration-150 placeholder:text-[#9f9687] focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/10"
                />
              </label>
              <label className="block text-sm font-medium text-ink">
                Work email
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="john@company.com"
                  autoComplete="email"
                  className="mt-2 min-h-12 w-full rounded-lg border border-[#e2cfb1] bg-[#fffcf6] px-4 py-3 text-sm text-ink transition-[border-color,box-shadow] duration-150 placeholder:text-[#9f9687] focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/10"
                />
              </label>
              <label className="block text-sm font-medium text-ink">
                Primary growth priority
                <div className="relative mt-2">
                  <select
                    name="priority"
                    value={ctaScope}
                    onChange={(event) => setCtaScope(event.target.value)}
                    className="min-h-12 w-full appearance-none rounded-lg border border-[#e2cfb1] bg-[#fffcf6] px-4 py-3 pr-11 text-sm text-ink transition-[border-color,box-shadow] duration-150 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/10"
                  >
                    <option>SEO & Organic Growth</option>
                    <option>Paid Acquisition (PPC / Social)</option>
                    <option>Conversion Rate Optimization</option>
                    <option>Analytics & Attribution Setup</option>
                    <option>Full-Funnel Growth Strategy</option>
                  </select>
                  <Icon name="chevron-down" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8b867b]" />
                </div>
              </label>

              <button
                type="submit"
                className="mt-2 inline-flex min-h-12 w-full items-center justify-center gap-4 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#006969] hover:shadow-[0_6px_16px_#173b3812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4"
              >
                Book My Strategy Call
                <Icon name="arrow" className="h-4 w-4 -rotate-45" />
              </button>
            </div>

            {ctaSaveError && (
              <p className="mt-4 rounded-lg border border-clay/25 bg-clay/10 p-3 text-sm text-clay" role="status">
                Could not save your request in this browser. Please try again.
              </p>
            )}

            {ctaSubmitted && (
              <p className="mt-5 rounded-lg border border-accent/20 bg-sage p-4 text-sm leading-6 text-ink" role="status">
                Thanks. Your request was saved in this browser demo. Connect this form to your CRM or email workflow to receive submissions.
              </p>
            )}
              <p className="mt-4 text-center font-sans text-[12px] leading-[1.7] text-muted">By submitting, you agree to our <button type="button" onClick={() => onNavigate('terms')} className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">Terms &amp; Conditions</button> and <button type="button" onClick={() => onNavigate('privacy')} className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">Privacy Policy</button>.</p>
          </form>
        </div>
      </section>
    </div>
  );
}

