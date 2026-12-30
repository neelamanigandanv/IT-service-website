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
      image: `${import.meta.env.BASE_URL}images/dg-client-1.jpg`,
      imageAlt: 'Client portrait at desk with laptop',
    },
    {
      category: 'CONVERSION OPTIMIZATION',
      heading: 'Finally able to trace every campaign back to pipeline.',
      quote:
        'Before working together, our ad platforms and CRM told completely different stories. Now we have clean attribution, faster landing pages, and a funnel our sales team trusts.',
      outcome: '2.4x Landing Page Conversion Rate',
      name: 'Daniel Brooks',
      role: 'Head of Revenue Operations, Northstar Logistics',
      image: `${import.meta.env.BASE_URL}images/dg-client-2.jpg`,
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
      image: `${import.meta.env.BASE_URL}images/dg-client-3.jpg`,
      imageAlt: 'Client executive portrait',
    },
  ];
  const activeTestimonialItem = testimonials[0];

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
      <section className="relative isolate flex min-h-[100svh] items-stretch overflow-hidden bg-[#06241F] text-white pt-[96px] pb-8 lg:min-h-[min(100svh,780px)] lg:h-auto lg:items-center lg:pt-[96px] lg:pb-10">
        {/* Background gradient matching the hero visual palette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_75%_65%_at_18%_28%,rgba(22,86,72,0.55)_0%,rgba(6,36,31,0)_70%),linear-gradient(125deg,#0C312A_0%,#082620_48%,#051A17_100%)]"
        />

        {/* Hero background growth visual (mobile & desktop) */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full overflow-hidden lg:w-[62%]"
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
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#06241F]/65 lg:hidden"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="flex min-h-[calc(100svh-128px)] flex-col justify-between max-w-[660px] lg:block lg:min-h-0">
            <div>
            <p className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-sand">
              <span aria-hidden="true" className="inline-block h-[2px] w-6 rounded-full bg-sand" />
              DIGITAL GROWTH &amp; EXPERIENCE
            </p>

            <h1 className="mt-5 font-heading text-[34px] font-medium leading-[1.18] tracking-[-0.025em] text-white sm:text-[42px] lg:text-[44px] xl:text-[50px]">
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
            </div>

            <div className="mt-auto pt-8 lg:mt-9 lg:pt-0">
              <button
                onClick={onBookCall}
                className="inline-flex min-h-[52px] w-full items-center justify-center rounded-[8px] bg-sand px-8 py-3.5 text-[15px] font-semibold text-[#082523] shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand focus-visible:ring-offset-2 focus-visible:ring-offset-[#06241F] sm:w-auto"
              >
                Start a Conversation
              </button>
            </div>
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
.dg-bento .c-funnel{background:#001414}
.dg-bento .c-funnel .media-layer{padding-top:28px;padding-bottom:0;object-position:center 65%;filter:hue-rotate(-48deg) saturate(0.85) contrast(1.06);-webkit-mask-image:linear-gradient(to bottom,transparent 0%,black 14%,black 100%);mask-image:linear-gradient(to bottom,transparent 0%,black 14%,black 100%)}
.dg-bento .shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,20,18,.28) 0%,rgba(6,20,18,.22) 38%,rgba(6,20,18,.84) 100%);z-index:1}
.dg-bento .card-content{position:relative;z-index:2;display:flex;flex-direction:column;gap:12px;padding:28px;flex:1;min-height:0;justify-content:flex-end}
.dg-bento .card h3{margin:0;font:600 clamp(20px,1.5vw,24px)/1.25 var(--font-body);letter-spacing:-.015em;color:#F4FAF8}
.dg-bento .card p{margin:0;font-size:15px;line-height:24px;font-weight:400;color:rgba(244,250,248,.88);max-width:28em}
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
                {
                  type: 'image' as const,
                  src: `${import.meta.env.BASE_URL}images/${encodeURIComponent('Amber Path to the Glowing Doorway-2.png')}`,
                },
                {
                  type: 'image' as const,
                  src: `${import.meta.env.BASE_URL}images/${encodeURIComponent('From browser to qualified lead.png')}`,
                },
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
        className="how-we-work-ai relative isolate overflow-hidden bg-[#01393B] py-16 lg:py-24 text-[#eef2ff]"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 52% 76% at 78% 52%, rgba(1, 80, 79, 0.65) 0%, rgba(1, 57, 59, 0) 74%)',
        }}
      >
        <style>{`
.how-we-work-ai .timeline{list-style:none;margin:0;padding:8px 0 8px 40px;position:relative;display:flex;flex-direction:column;gap:34px}
.how-we-work-ai .timeline::before{content:'';position:absolute;left:7px;top:16px;bottom:16px;width:2px;background:rgba(244,225,193,.9);border-radius:2px}
.how-we-work-ai .timeline-item{position:relative;opacity:0;transform:translateY(16px);padding:0}
.how-we-work-ai .timeline-item.is-visible{animation:howUp .6s var(--d) both}
.how-we-work-ai .dot{position:absolute;left:-40px;top:7px;width:14px;height:14px;border-radius:999px;background:#F4E1C1;box-shadow:0 0 0 4px rgba(244,225,193,0.12)}
@keyframes howUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
@media(max-width:860px){.how-we-work-ai .timeline{gap:28px}}
@media(prefers-reduced-motion:reduce){.how-we-work-ai .timeline-item{opacity:1;transform:none;animation:none !important}}
        `}</style>

        <div className="relative z-10 mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]" ref={howRef}>
          <div className="max-w-[680px]">
            <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#7FE3D6]">
              <span aria-hidden="true" className="inline-block h-1.5 w-5 rounded-full bg-[#12E6C8]" />
              HOW WE WORK
            </p>
            <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.14] tracking-[-0.02em] text-white md:text-[42px]">
              <AccentLastTwo text="A Structured Path From Leakage Audit to Predictable Scale" light />
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:mt-12 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:gap-4">
            <div className="max-w-[520px]">
              <ul className="timeline" aria-label="Digital growth delivery stages">
                {workStages.map((stage, index) => {
                  const cleanTitle = stage.title
                    .replace(/^\d+\s*[-\u2013\u2014]\s*/, '')
                    .toLowerCase()
                    .replace(/\b\w/g, (c) => c.toUpperCase());
                  return (
                    <li
                      key={stage.number}
                      className={`timeline-item${howSeen ? ' is-visible' : ''}`}
                      style={{ ['--d' as string]: `${index * 0.12}s` }}
                    >
                      <span className="dot" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="font-heading text-[20px] font-semibold leading-[1.3] text-white sm:text-[22px]">
                          {cleanTitle}
                        </p>
                        <p className="mt-2 max-w-[520px] text-[14px] font-normal leading-7 text-[#E7EFEE] sm:text-[15px]">
                          {stage.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="flex items-center justify-center lg:justify-end">
              <div
                className="w-full"
                style={{
                  WebkitMaskImage: 'radial-gradient(ellipse 68% 68% at 54% 48%, #000 54%, transparent 95%)',
                  maskImage: 'radial-gradient(ellipse 68% 68% at 54% 48%, #000 54%, transparent 95%)',
                }}
              >
                <img
                  src={`${import.meta.env.BASE_URL}images/${encodeURIComponent('Neon Isometric Process Cycle.png')}`}
                  alt="Neon isometric process cycle"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[1.28/1] w-full object-cover object-[100%_30%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          06 — Case Studies
          ========================================================================= */}
      <section id="work" className="scroll-mt-20 bg-white py-20 lg:py-24 border-b border-line">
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
              See how sharper strategy, better funnels, and smarter acquisition turned digital friction into measurable growth.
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
              Real growth outcomes, <span className="text-[#00807a]">measured together.</span>
            </h2>
          </div>

          {/* Left column: Cutout portrait + floating metric & star badges */}
          <div className="relative mx-auto flex w-full max-w-[500px] items-center justify-center lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:self-center">
            <img
              src={`${import.meta.env.BASE_URL}images/dg-testimonial-person.png?v=2`}
              alt={activeTestimonialItem.imageAlt}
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
                  {activeTestimonialItem.outcome.split(' ')[0]}
                </p>
                <p className="mt-1 text-[11.5px] font-medium text-[#5c6a61]">
                  {activeTestimonialItem.outcome.split(' ').slice(1).join(' ')}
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

          {/* Right column: Borderless editorial typography + controls */}
          <div className="min-w-0 lg:col-start-2 lg:row-start-2 lg:self-start">
            <p className="max-w-[580px] font-heading text-[21px] font-semibold leading-[1.35] text-[#173b38] sm:text-[23px] lg:mt-1">
              {activeTestimonialItem.heading}
            </p>

            <blockquote className="mt-4 max-w-[580px] text-[16.5px] leading-[1.75] text-[#445754] sm:text-[17.5px]">
              <span className="font-heading text-[24px] font-extrabold leading-none text-[#00807a]">&ldquo;</span>
              {activeTestimonialItem.quote}
              <span className="font-heading text-[24px] font-extrabold leading-none text-[#00807a]">&rdquo;</span>
            </blockquote>

            <div className="mt-8 pt-2">
              <p className="font-heading text-[16px] font-bold text-[#173b38]">
                {activeTestimonialItem.name}
              </p>
              <p className="mt-0.5 text-[13.5px] text-[#5c6a61]">
                {activeTestimonialItem.role}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          07. WHY CHOOSE US
         ========================================================= */}
      <section id="why-digital-growth" ref={whyRef} className="why-choose-us">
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
              Why Brands Choose Our
              <span> Digital Growth Services</span>
            </h2>
          </div>

          <div className="wcu-grid">
            <div className="wcu-stack">
              <article className="wcu-card">
                <h3>Full-Funnel Growth Expertise</h3>
                <div className="wcu-bar" aria-hidden="true" />
                <p>Complete growth support from search and paid media to conversion optimization, analytics, and reporting.</p>
              </article>
              <article className="wcu-card">
                <h3>100% Account Ownership</h3>
                <div className="wcu-bar" aria-hidden="true" />
                <p>You own your ad accounts, analytics properties, and reports from day one, with full access and no lock-in.</p>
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
                <h3>Lower Cost Per Lead</h3>
                <div className="wcu-bar" aria-hidden="true" />
                <p>Continuous testing and budget optimization that reduce acquisition costs while lead quality improves.</p>
              </article>
              <article className="wcu-card">
                <h3>Transparent Reporting</h3>
                <div className="wcu-bar" aria-hidden="true" />
                <p>Plain-language dashboards and regular reviews that show spend, pipeline results, and next steps.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          08. FAQ
         ========================================================= */}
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
                <AccentLastTwo text="Frequently asked questions" />
              </h2>
            </div>

            <div className="flex flex-col gap-[10px] lg:pt-[34px]" role="presentation">
              {faqList.slice(0, 5).map((item, idx) => {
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

