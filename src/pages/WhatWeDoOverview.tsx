import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Icon } from '../components/icons';
import { ServicesHeroArt } from '../components/ServicesHeroArt';
import { PageId } from '../types';
import { caseStudies } from '../data/content';
import { practiceOptions, stats, whyItems, industries, formats, faqs, practiceCards } from '../components/services/servicesData';
import type { PracticeKey } from '../components/services/types';

interface OverviewPageProps {
  onNavigate: (page: PageId) => void;
  onBookCall: () => void;
}

const PAGE_TITLE = 'Services overview | Nexora';
const PAGE_DESCRIPTION = 'Software, AI and growth, run by one team accountable for the outcome. Explore Nexora?s four practices and find your starting point.';

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

function usePageMeta(title: string, description: string) {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = title;
    let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    const created = !meta;
    const prev = meta?.content ?? '';
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = description;
    return () => {
      document.title = prevTitle;
      if (!meta) return;
      if (created) meta.remove();
      else meta.content = prev;
    };
  }, [title, description]);
}

function Eyebrow({ children, dark = false, line = false, className = '' }: { children: React.ReactNode; dark?: boolean; line?: boolean; className?: string }) {
  return (
    <p className={`inline-flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.14em] ${dark ? 'text-so-mint' : 'text-so-teal'} ${className}`}>
      <span aria-hidden="true" className={`inline-block h-[3px] w-6 shrink-0 rounded-full ${dark ? 'bg-so-mint' : 'bg-so-teal'}`} />
      <span>{children}</span>
    </p>
  );
}

function SectionHeading({ eyebrow, title, right, dark = false }: { eyebrow?: string; title: string; right?: React.ReactNode; dark?: boolean }) {
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-[760px]">
        {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
        <h2 className={`mt-4 font-['Space_Grotesk'] text-[38px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[46px] ${dark ? 'text-white' : 'text-so-ink'}`}>{title}</h2>
      </div>
      {right && <div className={`max-w-[440px] text-[15px] leading-7 ${dark ? 'text-so-text-dark' : 'text-so-text'}`}>{right}</div>}
    </div>
  );
}

export function WhatWeDoOverview({ onNavigate, onBookCall }: OverviewPageProps) {
  usePageMeta(PAGE_TITLE, PAGE_DESCRIPTION);
  const [selected, setSelected] = useState<PracticeKey>('engineering');
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [need, setNeed] = useState('Not sure yet');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const selectedOption = practiceOptions.find((p) => p.key === selected)!;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: { name?: string; email?: string } = {};
    if (!name.trim()) next.name = 'Name is required.';
    if (!email.trim()) next.email = 'Work email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Enter a valid email address.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    // TODO: connect to existing submit handler / API endpoint.
    try {
      localStorage.setItem('nexora-services-inquiry', JSON.stringify({ need, name, email, message, createdAt: new Date().toISOString() }));
    } catch {
      // ignore storage errors
    }
    setSubmitted(true);
  };

  return (
    <div className="bg-white text-so-ink">
      <Hero onBookCall={onBookCall} />
      <Explore selected={selected} onNavigate={onNavigate} />
      <WhyNexora />
      <Industries />
      <WaysWeWork />
      <Results onNavigate={onNavigate} />
      <Faq openFaq={openFaq} setOpenFaq={setOpenFaq} />
      <NextStep
        need={need} setNeed={setNeed}
        name={name} setName={setName}
        email={email} setEmail={setEmail}
        message={message} setMessage={setMessage}
        errors={errors} submitted={submitted} onSubmit={handleSubmit}
        onNavigate={onNavigate}
      />
    </div>
  );
}

function Hero({ onBookCall }: { onBookCall: () => void }) {
  return (
    <section className="relative isolate flex min-h-[min(100svh,820px)] w-full items-center overflow-hidden bg-[#06241F] pt-[96px] pb-10 lg:min-h-[min(100svh,860px)] lg:h-auto lg:pt-[104px] lg:pb-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_75%_65%_at_18%_28%,rgba(22,86,72,0.55)_0%,rgba(6,36,31,0)_70%),linear-gradient(125deg,#0C312A_0%,#082620_48%,#051A17_100%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute right-[2%] top-1/2 h-[72%] w-[52%] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,128,128,0.22),rgba(0,128,128,0.06)_42%,transparent_72%)] blur-2xl" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1680px] grid-cols-1 items-center gap-8 px-6 min-[1024px]:grid-cols-[50%_50%] min-[1024px]:gap-8 min-[1024px]:px-[6%]">
        <div className="max-w-[700px]">
          <p className="flex items-center gap-3 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-sand">
            <span aria-hidden="true" className="inline-block h-[2px] w-6 shrink-0 rounded-full bg-sand" />
            SERVICES OVERVIEW
          </p>

          <h1 className="mt-5 max-w-[700px] font-heading text-[36px] font-bold leading-[1.1] tracking-[-0.03em] text-white min-[600px]:text-[44px] min-[1024px]:text-[46px] xl:text-[52px] 2xl:text-[58px]">
            Software, AI and growth, run by{' '}
            <span
              className="font-normal italic tracking-[-0.01em] text-[#F7EAD2]"
              style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
            >
              one team
            </span>{' '}
            accountable for the outcome.
          </h1>

          <p className="mt-5 max-w-[580px] text-[16px] leading-[1.68] text-[#C5DBD6] sm:text-[17px]">
            Software engineering, AI automation, digital growth and strategy, planned, built and measured together, so a fix in one place doesn&apos;t create a bottleneck in another.
          </p>

          <div className="mt-8 hidden flex-col gap-4 min-[600px]:flex-row min-[600px]:items-center min-[600px]:gap-4 min-[1024px]:flex">
            <button
              onClick={onBookCall}
              className="group inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-[8px] bg-sand px-7 py-3.5 text-[15px] font-semibold text-[#082523] shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand focus-visible:ring-offset-2 focus-visible:ring-offset-[#06241F] min-[600px]:w-auto"
            >
              <span>Book a strategy call</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none" />
            </button>
            <button
              onClick={() => scrollToId('explore-services')}
              className="group inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-[8px] border border-white/35 bg-transparent px-7 py-3.5 text-[15px] font-semibold text-white transition duration-200 hover:border-white/65 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand focus-visible:ring-offset-2 focus-visible:ring-offset-[#06241F] min-[600px]:w-auto"
            >
              <span>Explore the practices</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none" />
            </button>
          </div>
        </div>

        <div className="flex w-full items-center justify-center min-[1024px]:justify-end">
          <ServicesHeroArt />
        </div>

        <div className="flex flex-col gap-3.5 min-[600px]:flex-row min-[600px]:items-center min-[600px]:gap-4 min-[1024px]:hidden">
          <button
            onClick={onBookCall}
            className="group inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-[8px] bg-sand px-7 py-3.5 text-[15px] font-semibold text-[#082523] shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand focus-visible:ring-offset-2 focus-visible:ring-offset-[#06241F] min-[600px]:w-auto"
          >
            <span>Book a strategy call</span>
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none" />
          </button>
          <button
            onClick={() => scrollToId('explore-services')}
            className="group inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-[8px] border border-white/35 bg-transparent px-7 py-3.5 text-[15px] font-semibold text-white transition duration-200 hover:border-white/65 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand focus-visible:ring-offset-2 focus-visible:ring-offset-[#06241F] min-[600px]:w-auto"
          >
            <span>Explore the practices</span>
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none" />
          </button>
        </div>
      </div>
    </section>
  );
}

function Explore({ onNavigate }: { selected: PracticeKey; onNavigate: (p: PageId) => void }) {
  const items = practiceCards;
  const imgBase = `${import.meta.env.BASE_URL}image/`;
  const descriptions: Record<PracticeKey, string> = {
    engineering:
      'Ship dependable software without the rewrite risk. Web applications, custom portals, APIs, and cloud infrastructure backed by a 99.9% SLA.',
    ai:
      "Take repeatable work off your team's plate. Operational automations, AI assistants, and document pipelines with audit trails.",
    growth:
      'Turn traffic into measurable pipeline. Technical SEO, paid media, conversion optimization, and closed-loop revenue attribution.',
    consulting:
      'Decide what to do first, and price it right. Growth strategy, 90-day roadmaps, bottleneck audits, and build-vs-buy advisory.',
  };

  return (
    <section id="explore-services" className="scroll-mt-24 border-b border-[#ddd6c8] bg-[#fbf9f4] py-16 sm:py-24">
      <div className="mx-auto max-w-[1720px] px-6 lg:px-[5.7vw]">
        <div className="max-w-[680px]">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
            <span className="h-1.5 w-5 rounded-full bg-accent" />
            WHAT WE DO
          </p>
          <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.16] tracking-[-0.02em] text-[#1b1a17] md:text-[42px]">
            Services built <span className="text-accent">around your goals.</span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-[30px] md:grid-cols-2 lg:grid-cols-4">
          {items.map((card, index) => {
            const isFeatured = index === 0;
            const isTeal = index === 1;
            const isLight = index === 3;
            const bgImage =
              index === 0 ? `${imgBase}hero.png` : index === 2 ? `${imgBase}home-hero.png` : '';
            return (
              <button
                key={card.key}
                id={card.id}
                type="button"
                onClick={() => onNavigate(card.page)}
                className={`about-service-card group relative flex h-[430px] w-full min-w-0 flex-col overflow-hidden rounded-[14px] border border-[#d6dede] text-left transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-2 motion-reduce:transform-none motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-[#fbf9f4] ${isFeatured
                  ? 'shadow-[0_26px_44px_rgba(10,38,36,0.22)] hover:shadow-[0_34px_56px_rgba(10,38,36,0.28)]'
                  : 'shadow-[0_8px_20px_rgba(10,38,36,0.06)] hover:shadow-[0_24px_44px_rgba(10,38,36,0.18)]'
                  }`}
              >
                {bgImage ? (
                  <>
                    <div className="absolute inset-0 overflow-hidden">
                      <img
                        src={bgImage}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                        style={{ objectPosition: index === 0 ? '40% center' : '76% center' }}
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{ background: 'linear-gradient(180deg, rgba(6,18,20,0.55) 0%, rgba(6,18,20,0.35) 40%, rgba(6,18,20,0.8) 100%)' }}
                    />
                  </>
                ) : isTeal ? (
                  <>
                    <div aria-hidden="true" className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #0d5e5a 0%, #0a2624 100%)' }} />
                    <div
                      aria-hidden="true"
                      className="absolute -right-10 -top-8 h-[180px] w-[180px] rounded-full opacity-25"
                      style={{ background: 'repeating-linear-gradient(135deg, #27c4b5 0px, #27c4b5 10px, #073f3c 10px, #073f3c 20px)' }}
                    />
                    <svg aria-hidden="true" viewBox="0 0 600 320" className="absolute inset-x-0 bottom-0 h-[72%] w-full" preserveAspectRatio="none">
                      <defs>
                        <pattern id="overview-card-stripes" patternUnits="userSpaceOnUse" width="20" height="20" patternTransform="rotate(135)">
                          <rect width="10" height="20" fill="#27c4b5" />
                          <rect x="10" width="10" height="20" fill="#073f3c" />
                        </pattern>
                      </defs>
                      <path d="M0,320 L0,150 C80,130 150,210 260,170 C360,132 420,40 600,70 L600,320 Z" fill="url(#overview-card-stripes)" />
                      <path d="M0,320 L0,190 C110,175 170,245 290,210 C390,180 470,110 600,130 L600,320 Z" fill="rgba(10,38,36,0.18)" />
                    </svg>
                  </>
                ) : (
                  <>
                    <div aria-hidden="true" className="absolute inset-0 bg-[#c9e6e0]" />
                    <div className="absolute inset-x-0 bottom-0 h-[300px] overflow-hidden rounded-tl-[120px]">
                      <img
                        src={`${imgBase}team.jpg`}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-[center_20%] transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                      />
                      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(201,230,224,0.18)_0%,rgba(201,230,224,0.0)_35%)]" />
                    </div>
                  </>
                )}

                <div className="relative z-10 flex h-full flex-col p-[26px]">
                  <h3
                    className="max-w-[320px] font-heading text-[28px] font-bold leading-[1.22] tracking-[-0.01em]"
                    style={{ color: isLight ? '#0a2624' : '#ffffff' }}
                  >
                    {card.title}
                  </h3>

                  <div className="mt-auto">
                    <p
                      className="about-service-card__desc mb-5 max-w-[290px] text-[15px] leading-[1.65] transition-all duration-300 ease-out min-[900px]:translate-y-2 min-[900px]:opacity-0 min-[900px]:group-hover:translate-y-0 min-[900px]:group-hover:opacity-100 motion-reduce:transform-none motion-reduce:transition-none"
                      style={{ color: isLight ? 'rgba(10,38,36,0.78)' : 'rgba(255,255,255,0.88)' }}
                    >
                      {descriptions[card.key]}
                    </p>
                    <span className="inline-flex items-center gap-3 rounded-[10px] bg-white px-6 py-[17px] text-[16px] font-semibold text-[#102524] shadow-[0_8px_20px_rgba(10,38,36,0.12)] transition-[box-shadow,transform] duration-300 group-hover:shadow-[0_12px_28px_rgba(10,38,36,0.18)]">
                      <span>{card.cta}</span>
                      <span aria-hidden="true" className="inline-flex w-[22px] justify-center text-[22px] leading-none transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none">→</span>
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WhyNexora() {
  const [activeCol, setActiveCol] = useState<number | null>(null);
  const [imgInView, setImgInView] = useState(false);
  const [imgError, setImgError] = useState(false);
  const imgWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = imgWrapRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setImgInView(true); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) { setImgInView(true); io.disconnect(); }
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const icons = [
    (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="h-11 w-11" aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2" />
      </svg>
    ),
    (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="h-11 w-11" aria-hidden="true">
        <path d="M12 3 4 7l8 4 8-4-8-4Z" />
        <path d="m4 12 8 4 8-4" />
        <path d="m4 17 8 4 8-4" />
      </svg>
    ),
    (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="h-11 w-11" aria-hidden="true">
        <path d="M12 14a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
        <path d="M12 14V9" />
        <path d="M5 19a9 9 0 1 1 14 0" />
        <path d="M7 12h.01M17 12h.01M12 7h.01" />
      </svg>
    ),
  ];

  return (
    <section id="why-nexora" className="scroll-mt-24 overflow-visible bg-[#061314] py-24" style={{ backgroundImage: 'radial-gradient(ellipse 75% 65% at 28% 45%, #0C2A28 0%, #061314 60%, #040B0C 100%)' }}>
      <div className="mx-auto max-w-[1720px] px-6 lg:px-[5.7vw]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] lg:items-center lg:gap-12">
          <div className="min-w-0">
            <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-sand"><span className="inline-block h-[3px] w-6 rounded-full bg-sand" />WHY NEXORA</p>
            <h2 className="mt-4 max-w-[760px] font-heading text-[34px] font-semibold leading-[1.16] tracking-[-0.02em] text-white md:text-[42px]">
              Built to work <span className="text-[#F4E1C1]">across disciplines</span>, <span className="block">not around them</span>
            </h2>

            <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6" onMouseLeave={() => setActiveCol(null)}>
              {whyItems.map((item, i) => {
                const highlighted = activeCol === null ? i === 1 : activeCol === i;
                return (
                  <div
                    key={item.title}
                    className="group flex flex-col items-center rounded-sm text-center outline-none focus-visible:ring-2 focus-visible:ring-sand focus-visible:ring-offset-4 focus-visible:ring-offset-[#062F2B]"
                    tabIndex={0}
                    onMouseEnter={() => setActiveCol(i)}
                    onFocus={() => setActiveCol(i)}
                    onBlur={(e) => { if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) setActiveCol(null); }}
                  >
                    <div
                      className={`flex h-[120px] w-[120px] items-center justify-center rounded-full shadow-[0_14px_28px_rgba(0,0,0,0.22)] transition-all duration-300 ease-out motion-reduce:transition-none ${highlighted ? '-translate-y-1.5' : 'translate-y-0'}`}
                      style={{
                        background: highlighted
                          ? 'linear-gradient(135deg, #F4E1C1 0%, #DFC394 100%)'
                          : 'rgba(255, 255, 255, 0.08)',
                        border: highlighted ? '1px solid rgba(244, 225, 193, 0.6)' : '1px solid rgba(255, 255, 255, 0.16)',
                        color: highlighted ? '#082523' : '#9FE3D6',
                      }}
                    >
                      {icons[i]}
                    </div>
                    <h3 className="mt-6 max-w-[220px] font-heading text-[17px] font-semibold leading-[1.3] text-white">
                      {item.title === 'Hire one capability or several' ? (<><span className="block">Hire one capability</span><span className="block">or several</span></>) : item.title}
                    </h3>
                    <p className="mt-3 max-w-[280px] text-[14px] leading-[1.6] text-[#C5DBD6]">{item.text}</p>
                  </div>
                );
              })}
            </div>


          </div>

          <div ref={imgWrapRef} className="relative mx-auto w-full max-w-[500px] lg:mx-0 lg:ml-auto">
            <div
              className={`relative z-20 transition-all duration-700 ease-out motion-reduce:transition-none ${imgInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100'}`}
            >
              <div className="relative h-[380px] w-full overflow-hidden rounded-[14px] border border-[#F4E1C1]/18 bg-[#050E10] shadow-[0_28px_70px_rgba(0,0,0,0.45)] sm:h-[440px] lg:h-[480px] lg:w-[500px] lg:max-w-full">
                {!imgError ? (
                  <>
                    <img
                      src={`${import.meta.env.BASE_URL}images/why-nexora-growth.jpg`}
                      alt="Integrated growth, strategy, engineering, and analytics capabilities held in balance"
                      className="h-full w-full object-cover object-center"
                      loading="lazy"
                      onError={() => setImgError(true)}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        boxShadow: 'inset 0 0 48px 12px rgba(5,14,16,0.75)',
                      }}
                    />
                  </>
                ) : (
                  <div className="flex h-full w-full items-end bg-[linear-gradient(135deg,#0C312A_0%,#082620_100%)] p-6">
                    <p className="font-['IBM_Plex_Mono'] text-[12px] uppercase tracking-[0.12em] text-[#C5DBD6]">Add image at public/images/why-nexora.jpg</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Industries() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [x, setX] = useState(0);
  const [maxX, setMaxX] = useState(0);
  const [scrollHeight, setScrollHeight] = useState<number | undefined>(undefined);
  const [desktop, setDesktop] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [activeCard, setActiveCard] = useState(0);
  const [cardW, setCardW] = useState(360);
  const [cardH, setCardH] = useState(560);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => { setDesktop(mqDesktop.matches); setReduceMotion(mqReduce.matches); };
    sync();
    mqDesktop.addEventListener('change', sync);
    mqReduce.addEventListener('change', sync);
    window.addEventListener('resize', sync);
    return () => { mqDesktop.removeEventListener('change', sync); mqReduce.removeEventListener('change', sync); window.removeEventListener('resize', sync); };
  }, []);

  useEffect(() => {
    const calc = () => {
      const track = trackRef.current;
      const sticky = stickyRef.current;
      if (!track || !sticky) return;
      const vw = window.innerWidth;
      const leftOffset = vw >= 1024 ? 96 : 24;
      const rightPad = vw >= 1024 ? 96 : 24;
      const gap = vw >= 1024 ? 36 : 24;
      const w = vw >= 1024
        ? Math.max(220, (vw - leftOffset - gap * 3 - 110) / 3.75)
        : Math.max(240, vw - 48);
      const availableH = vw >= 1024 ? Math.max(420, window.innerHeight - 270) : Math.min(w * 1.25, Math.max(340, window.innerHeight - 260));
      const h = vw >= 1024
        ? Math.min(w * 1.85, availableH)
        : Math.min(w * 1.25, availableH);
      setCardW(w);
      setCardH(h);
      const applyDistance = () => {
        const viewportW = track.parentElement?.clientWidth ?? window.innerWidth;
        const totalWidth = leftOffset + industries.length * w + (industries.length - 1) * gap + rightPad;
        const realDistance = Math.max(0, track.scrollWidth - viewportW);
        const d = Math.max(realDistance, Math.max(0, totalWidth - viewportW));
        setMaxX(d);
        setScrollHeight(!reduceMotion ? window.innerHeight + d : undefined);
      };
      applyDistance();
      requestAnimationFrame(applyDistance);
      window.setTimeout(applyDistance, 120);
    };
    calc();
    window.addEventListener('resize', calc);
    const t = window.setTimeout(calc, 80);
    const t2 = window.setTimeout(calc, 350);
    return () => { window.removeEventListener('resize', calc); window.clearTimeout(t); window.clearTimeout(t2); };
  }, [desktop, reduceMotion]);

  useEffect(() => {
    if (reduceMotion) { setX(0); return; }
    const onScroll = () => {
      if (rafRef.current != null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        const section = sectionRef.current;
        if (!section) return;
        const rect = section.getBoundingClientRect();
        const total = Math.max(1, section.offsetHeight - window.innerHeight);
        const progressed = Math.min(Math.max(-rect.top, 0), total);
        const nextX = (progressed / total) * maxX;
        setX(nextX);
        if (!desktop) {
          const step = Math.max(1, cardW + 24);
          setActiveCard(Math.min(industries.length - 1, Math.max(0, Math.round(nextX / step))));
        }
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafRef.current != null) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [desktop, reduceMotion, maxX, cardW]);

  useEffect(() => {
    if (!reduceMotion) return;
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const cards = Array.from(track.querySelectorAll<HTMLElement>('[data-industry-card]'));
      if (!cards.length) return;
      const center = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      cards.forEach((card, i) => {
        const c = card.offsetLeft + card.offsetWidth / 2;
        const d = Math.abs(c - center);
        if (d < bestDist) { bestDist = d; best = i; }
      });
      setActiveCard(best);
    };
    const onScroll = () => { if (!raf) raf = window.requestAnimationFrame(update); };
    update();
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => { track.removeEventListener('scroll', onScroll); if (raf) window.cancelAnimationFrame(raf); };
  }, [desktop, reduceMotion]);

  const ensureVisible = (index: number) => {
    if (!(desktop && !reduceMotion)) {
      const track = trackRef.current;
      const card = track?.querySelectorAll<HTMLElement>('[data-industry-card]')[index];
      card?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
      return;
    }
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const cards = Array.from(track.querySelectorAll<HTMLElement>('[data-industry-card]'));
    const card = cards[index];
    if (!card) return;
    const leftEdge = card.offsetLeft;
    const rightEdge = card.offsetLeft + card.offsetWidth;
    const visibleLeft = x;
    const visibleRight = x + track.clientWidth;
    let targetX = x;
    if (leftEdge < visibleLeft) targetX = leftEdge;
    if (rightEdge > visibleRight) targetX = rightEdge - track.clientWidth;
    targetX = Math.max(0, Math.min(targetX, maxX));
    const total = Math.max(1, section.offsetHeight - window.innerHeight);
    const top = section.offsetTop + (targetX / Math.max(1, maxX)) * total;
    window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  const pinned = !reduceMotion;
  const trackStyle: React.CSSProperties | undefined = pinned
    ? { transform: `translate3d(${-x}px,0,0)`, willChange: 'transform' }
    : undefined;

  return (
    <section ref={sectionRef} className="bg-white" style={scrollHeight ? { height: `${scrollHeight}px` } : undefined}>
      <div ref={stickyRef} className={pinned ? 'sticky top-0 flex h-[100svh] flex-col overflow-hidden pb-16 pt-[96px] sm:pb-20 sm:pt-[108px]' : 'overflow-hidden pb-28 pt-24 sm:pb-32 sm:pt-28'}>
        <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
          <div className="max-w-[760px]">
            <Eyebrow>INDUSTRIES</Eyebrow>
            <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.16] tracking-[-0.02em] text-so-ink md:text-[42px]">Where this <span className="text-[#096D65]">work gets</span> applied</h2>
          </div>
        </div>

        <div className={pinned ? 'mt-5 flex min-h-0 w-full flex-1 items-start overflow-visible pb-2 pt-2' : 'mt-10'}>
          <div
            ref={trackRef}
            className={pinned
              ? 'flex w-max items-stretch gap-6 lg:gap-10'
              : 'flex snap-x snap-mandatory items-stretch gap-6 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:gap-10'}
            style={{ paddingLeft: desktop ? '6rem' : '24px', paddingRight: desktop ? '6rem' : '24px', ...(trackStyle || {}) }}
          >
            {industries.map((ind, index) => {
              const highlighted = !pinned && activeCard === index;
              return (
                <article
                  key={ind.title}
                  data-industry-card
                  className="group relative shrink-0 snap-start outline-none"
                  style={{ width: mounted ? `${cardW}px` : 'min(78vw, 420px)' }}
                  tabIndex={0}
                  onFocus={() => ensureVisible(index)}
                >
                  <div
                    className={`relative overflow-hidden rounded-[12px] border border-[#D8E3E1] shadow-[0_14px_34px_rgba(8,37,35,0.10)] transition-[transform,box-shadow] duration-[400ms] ease-out ${pinned ? 'group-hover:z-20 group-hover:scale-[1.06] group-hover:shadow-[0_26px_54px_rgba(8,37,35,0.22)] group-focus-within:z-20 group-focus-within:scale-[1.06]' : ''}`}
                    style={{ height: mounted ? `${cardH}px` : 'min(72vw, 560px)' }}
                  >
                    <div className="absolute inset-0 bg-[linear-gradient(135deg,#082523_0%,#096D65_100%)]" />
                    <img
                      src={ind.image.startsWith('/') ? `${import.meta.env.BASE_URL}${ind.image.replace(/^\//, '')}` : ind.image}
                      alt={ind.title}
                      loading="lazy"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      className={`absolute inset-0 h-full w-full object-cover transition-[filter,transform] duration-[400ms] ease-out ${pinned ? 'brightness-[0.82] group-hover:scale-[1.04] group-hover:brightness-100 group-focus-within:scale-[1.04] group-focus-within:brightness-100' : (highlighted ? 'brightness-100' : 'brightness-[0.85]')}`}
                    />
                    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[62%] bg-[linear-gradient(180deg,rgba(6,26,24,0)_0%,rgba(6,26,24,0.78)_48%,rgba(5,20,18,0.96)_100%)]" />

                    <div className="absolute inset-x-0 bottom-0 px-6 pb-8 pt-6 sm:px-7 sm:pb-9 sm:pt-7">
                      <h3 className={`font-heading text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-white transition-transform duration-[400ms] ease-out ${pinned ? 'translate-y-0 group-hover:-translate-y-2 group-focus-within:-translate-y-2' : (highlighted ? '-translate-y-2' : '')}`}>
                        {ind.title}
                      </h3>
                      <div className={`mt-3 overflow-hidden transition-all duration-[400ms] ease-out ${pinned ? 'max-h-0 opacity-0 group-hover:max-h-24 group-hover:opacity-100 group-focus-within:max-h-24 group-focus-within:opacity-100' : (highlighted ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0')}`}>
                        <div className="space-y-1.5 text-[15px] leading-6 text-[#D6ECE9]">
                          {ind.bullets.map((b) => <p key={b}>{b}</p>)}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}


function PortraitBackground({ image }: { image: string; eyeLine?: number }) {
  const resolved = image.startsWith('/') ? `${import.meta.env.BASE_URL}${image.replace(/^\//, '')}` : image;

  return (
    <div className="absolute inset-0">
      <img
        src={resolved}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center"
        loading="eager"
        decoding="async"
      />
    </div>
  );
}

function WaysWeWork() {
  return (
    <section id="how-we-work" className="scroll-mt-24 bg-[#47628C]">
      <div className="relative min-h-[560px] overflow-hidden bg-[#47628C]">
        <div className="absolute inset-0">
          <PortraitBackground image="/images/allthatchessnow-ai-generated-8453280_1920.jpg" eyeLine={0.45} />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[560px] max-w-[1720px] flex-col px-6 pb-16 pt-14 lg:px-[5.7vw] lg:pb-20 lg:pt-20">
          <div className="grid gap-8 lg:min-h-[420px] lg:grid-cols-[minmax(0,1fr)_440px] lg:items-start lg:gap-12">
            <div className="max-w-[420px] lg:-mt-2">
              <h2 className="font-['Space_Grotesk'] text-[34px] font-semibold leading-[1.16] tracking-[-0.02em] text-white md:text-[52px]">
                <span className="block">Pick the <span className="text-[#7FD5C8]">way we</span></span>
                <span className="block">work together</span>
              </h2>
              <p className="mt-6 max-w-[340px] text-[15px] leading-7 text-white/80">
                The less defined your scope, the shorter the first commitment. As scope firms up, the format moves toward ongoing support.
              </p>
            </div>

            <div className="w-full max-w-[440px] space-y-3 lg:justify-self-end lg:self-end">
              {formats.map((f, i) => (
                <div key={f.name} className="rounded-[10px] border border-white/12 bg-white/16 backdrop-blur-[16px]">
                  <div className="flex w-full items-start gap-4 px-5 py-[18px] text-left">
                    <span className="pt-0.5 font-['IBM_Plex_Mono'] text-[12px] uppercase tracking-[0.08em] text-white/70">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-[18px] leading-7 text-white">{f.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowRightIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M5 12h14m-6-5 6 5-6 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Results({ onNavigate }: { onNavigate: (p: PageId) => void }) {
  const items = caseStudies.slice(0, 2);
  const [activeIndex, setActiveIndex] = useState(0);
  const active = items[activeIndex] ?? items[0];
  const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const caseStudyImage: Record<string, string> = {
    'cargoflow-ai-logistics': `${import.meta.env.BASE_URL}images/case-study-ai-partnership.jpg`,
    'shoppulse-growth': `${import.meta.env.BASE_URL}images/case-study-mobile-commerce.png`,
    'vanguard-consulting': `${import.meta.env.BASE_URL}images/capability-strategy.jpg`,
  };

  const selectIndex = (next: number) => {
    if (next === activeIndex || next < 0 || next >= items.length) return;
    setActiveIndex(next);
  };


  const metric = active?.impactMetrics?.[0];
  const image = (active ? caseStudyImage[active.id] : undefined) || `${import.meta.env.BASE_URL}images/case-study-ai-partnership.jpg`;

  return (
    <section id="results" className="scroll-mt-24 bg-[#F5F3F2] py-16 sm:py-24">
      <div className="mx-auto max-w-[1720px] px-6 lg:px-[5.7vw]">
        <div className="max-w-[980px]">
          <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F7B73]"><span className="inline-block h-[3px] w-6 rounded-full bg-[#0F7B73]" />CASE STUDIES</p>
          <h2 className="mt-4 font-['Space_Grotesk'] text-[34px] font-semibold leading-[1.16] tracking-[-0.02em] text-[#071B1A] md:text-[42px]">
            <span className="block">What changed for the</span>
            <span className="block"><span className="text-[#096D65]">teams we</span> worked with</span>
          </h2>
        </div>



        <div className="mt-6">
          <div className="mb-4 flex items-center justify-end gap-2">
            <button type="button" aria-label="Previous case study" onClick={() => selectIndex((activeIndex - 1 + items.length) % items.length)} className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#071B1A]/20 bg-white text-[#071B1A] transition-colors hover:bg-[#071B1A]/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#096D65]">
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true"><path d="M19 12H5m6-5-6 5 6 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button type="button" aria-label="Next case study" onClick={() => selectIndex((activeIndex + 1) % items.length)} className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#071B1A]/20 bg-white text-[#071B1A] transition-colors hover:bg-[#071B1A]/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#096D65]">
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true"><path d="M5 12h14m-6-5 6 5-6 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <article className="relative flex min-h-[420px] flex-col overflow-hidden rounded-[8px] border border-[#D9D5D2] bg-white px-9 pb-9 pt-7 lg:min-h-[520px]">
              <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,#FCFAF8_0%,#F3F7F5_38%,rgba(127,213,200,0.28)_72%,rgba(9,109,101,0.22)_100%)]" />
              <div aria-hidden="true" className="absolute inset-y-0 right-0 w-[58%] opacity-60" style={{ backgroundImage: 'repeating-linear-gradient(180deg, rgba(9,109,101,0.10) 0px, rgba(9,109,101,0.10) 1px, transparent 1px, transparent 22px), repeating-linear-gradient(180deg, rgba(255,255,255,0.35) 0px, rgba(255,255,255,0.35) 10px, transparent 10px, transparent 22px)', filter: 'blur(0.2px)' }} />
              <div aria-hidden="true" className="absolute -right-10 top-10 h-56 w-56 rounded-full bg-[#7FD5C8]/35 blur-3xl" />
              <div className="relative flex h-full flex-col">
                <p className="font-['IBM_Plex_Mono'] text-[11px] font-medium uppercase tracking-[0.12em] text-[#096D65]">{active?.service}</p>
                <p className="mt-4 font-['Space_Grotesk'] text-[34px] font-medium leading-[1.15] tracking-[-0.02em] text-[#071B1A]">{active?.client}</p>
                <p className="mt-5 max-w-[34ch] text-[20px] leading-[1.45] text-[#243433]">{active?.outcome}</p>
                {metric && (
                  <div className="mt-8">
                    <p className="font-['Space_Grotesk'] text-[48px] font-medium leading-none tracking-[-0.02em] text-[#096D65]">{metric.stat}</p>
                    <p className="mt-2 text-sm leading-6 text-[#4A5F5C]">{metric.label}</p>
                  </div>
                )}
                <button onClick={() => onNavigate('case-studies')} className="mt-auto inline-flex items-center gap-2 self-start pt-10 text-sm font-semibold text-[#071B1A] underline decoration-[#071B1A]/30 underline-offset-4 transition-colors hover:decoration-[#071B1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#096D65] focus-visible:ring-offset-2">
                  Read the case study
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
              </div>
            </article>

            <div className="min-h-[320px] overflow-hidden rounded-[8px] bg-[#D9D5D2] md:col-span-2 lg:col-span-1 lg:min-h-[520px]">
              <img
                src={image}
                alt={activeIndex === 0 ? 'Team collaborating on an AI solution in an office setting' : 'Mobile commerce app experience displayed on a smartphone'}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>

            <article className="flex min-h-[420px] flex-col rounded-[8px] bg-[#071B1A] px-9 pb-9 pt-7 text-[#F1F5F4] lg:min-h-[520px]">
              {active?.quote?.text ? (
                <p className="font-['Space_Grotesk'] text-[28px] font-medium leading-[1.3] tracking-[-0.02em] text-[#F1F5F4] sm:text-[30px]">
                  ?{active.quote.text}?
                </p>
              ) : (
                <div>
                  <p className="font-['IBM_Plex_Mono'] text-[11px] font-medium uppercase tracking-[0.12em] text-[#7FD5C8]">Key results</p>
                  <ul className="mt-5 space-y-3">
                    {active?.impactMetrics?.slice(0, 3).map((m) => (
                      <li key={m.label} className="text-[16px] leading-7 text-[#D7E5E3]">
                        <span className="font-semibold text-[#F1F5F4]">{m.stat}</span> {m.label}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="mt-auto pt-10">
                {active?.quote?.author && <p className="text-sm font-semibold text-[#F1F5F4]">{active.quote.author}</p>}
                {(active?.quote?.role || active?.client) && (
                  <p className="mt-1 text-sm leading-6 text-[#B8CCC8]">
                    {[active?.quote?.role, active?.client].filter(Boolean).join(', ')}
                  </p>
                )}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq({ openFaq, setOpenFaq }: { openFaq: number; setOpenFaq: (n: number) => void }) {
  return (
    <section id="faq" className="scroll-mt-24 border-b border-[#E7E7E7] bg-white py-16 lg:py-20" aria-labelledby="overview-faq-heading">
      <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start lg:gap-12 xl:gap-16">
          <div className="max-w-[620px]">
            <p className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F7B73]">
              <span className="inline-block h-[3px] w-5 rounded-full bg-[#0F7B73]" />
              FAQ
            </p>
            <h2
              id="overview-faq-heading"
              className="mt-4 font-heading text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#12332F] md:text-[44px]"
            >
              Frequently asked questions
            </h2>
            <p className="mt-4 max-w-[520px] text-[16px] leading-[1.7] text-[#5F6F6C]">
              Explore answers to the most common questions from our trusted partners and clients.
            </p>
          </div>

          <div className="flex flex-col gap-[10px] lg:pt-[34px]" role="presentation">
            {faqs.map((faq, i) => {
              const open = openFaq === i;
              const panelId = `faq-panel-${i}`;
              const buttonId = `faq-button-${i}`;
              return (
                <div key={faq.q} className="border-b border-[#DCE6E3] last:border-b-0">
                  <h3 className="m-0">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(open ? -1 : i)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7B73] focus-visible:ring-offset-2"
                    >
                      <span className="pr-2 font-heading text-[17px] font-medium leading-[1.45] text-[#12332F]">
                        {faq.q}
                      </span>
                      <svg
                        viewBox="0 0 20 20"
                        fill="none"
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 text-[#5F6F6C] transition-transform duration-200 motion-reduce:transition-none ${open ? 'rotate-180' : 'rotate-0'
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
                    style={{
                      gridTemplateRows: open ? '1fr' : '0fr',
                      opacity: open ? 1 : 0,
                    }}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[640px] pb-5 pr-10 text-[15px] leading-[1.7] text-[#5F6F6C]">{faq.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function NextStep({
  need, setNeed, name, setName, email, setEmail, message, setMessage, errors, submitted, onSubmit, onNavigate,
}: {
  need: string; setNeed: (v: string) => void;
  name: string; setName: (v: string) => void;
  email: string; setEmail: (v: string) => void;
  message: string; setMessage: (v: string) => void;
  errors: { name?: string; email?: string };
  submitted: boolean;
  onSubmit: (e: FormEvent) => void;
  onNavigate: (page: PageId) => void;
}) {
  const needs = ['Engineering', 'AI automation', 'Digital growth', 'Consulting', 'Not sure yet'];
  const field = 'mt-2 w-full rounded-[5px] border border-[#dfd3be] bg-white px-4 py-3 text-sm text-[#232626] outline-none transition-[border-color,box-shadow] placeholder:text-[#a5a09a] focus:border-[#096D65] focus:ring-2 focus:ring-[#096D65]/10';

  return (
    <section id="services-contact" className="relative isolate scroll-mt-24 overflow-hidden border-t border-white/10 bg-[#303635] py-20 text-white lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-72 -left-60 -z-10 h-[700px] w-[700px] rounded-full border-[70px] border-white/5 before:absolute before:inset-10 before:rounded-full before:border before:border-white/10" />

      <div className="mx-auto grid max-w-[1720px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1fr_0.85fr] lg:gap-24 lg:px-[5.7vw]">
        <div className="lg:pt-4">
          <Eyebrow dark>NEXT STEP</Eyebrow>
          <h2 className="mt-5 max-w-[600px] font-['Space_Grotesk'] text-[34px] font-semibold leading-[1.16] tracking-[-0.02em] text-white md:text-[42px]">
            Don&apos;t know <span className="text-[#7ed9cb]">what to</span> choose?
          </h2>
          <p className="mt-6 max-w-[520px] text-[17px] leading-8 text-white/75">
            Tell us your current stack, goals and priorities. You leave the conversation knowing which practice to start with.
          </p>

          <div className="mt-10 flex items-center gap-3 border-t border-[#c9b99e] pt-6">
            <span className="flex h-5 w-5 items-center justify-center text-[#7ed9cb]" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5"><circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" /><path d="M3 12h18M12 4c2.5 2.2 4 4.9 4 8s-1.5 5.8-4 8c-2.5-2.2-4-4.9-4-8s1.5-5.8 4-8Z" stroke="currentColor" strokeWidth="1.5" /></svg>
            </span>
            <p className="text-xs leading-5 text-white/70">
              Built for businesses that think beyond borders.
              <br />
              <span className="font-medium text-white">Global perspective. Hands-on partnership.</span>
            </p>
          </div>
        </div>

        <form className="min-w-0 scroll-mt-28 rounded-[10px] border border-[#e2cfb1] bg-[#FAF7F2] p-6 shadow-[0_16px_40px_-20px_#61482530] md:p-8" onSubmit={onSubmit} noValidate>
          <p className="text-xs font-semibold tracking-widest text-[#096D65]">LET&apos;S FIND YOUR NEXT MOVE</p>
          <h3 className="mt-3 font-['Space_Grotesk'] text-2xl font-semibold tracking-[-0.02em] text-[#232626]">Book a Strategy and Audit Call</h3>
          <p className="mt-3 text-sm text-[#5D6765]">A focused conversation. No obligation.</p>

          <div className="mt-7 grid gap-4">
            <label className="block text-sm font-medium text-[#232626]">
              Your name
              <input
                type="text"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'name-error' : undefined}
                className={field}
              />
              {errors.name && <p id="name-error" className="mt-2 text-xs text-[#B42318]">{errors.name}</p>}
            </label>

            <label className="block text-sm font-medium text-[#232626]">
              Work email
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@company.com"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={field}
              />
              {errors.email && <p id="email-error" className="mt-2 text-xs text-[#B42318]">{errors.email}</p>}
            </label>

            <label className="block text-sm font-medium text-[#232626]">
              Your biggest priority
              <select name="priority" value={need} onChange={(e) => setNeed(e.target.value)} className={field}>
                {needs.map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </label>

            <label className="block text-sm font-medium text-[#232626]">
              What&apos;s going on?
              <textarea
                name="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="A few lines on your current setup and what you want to change"
                rows={4}
                className={field}
              />
            </label>

            <button type="submit" className="mt-1 inline-flex min-h-12 w-full items-center justify-center rounded-[8px] bg-[#008080] px-8 py-3 text-[16px] font-medium text-white shadow-[0_10px_24px_rgba(0,128,128,0.2)] transition-[background-color,box-shadow] duration-300 hover:bg-[#006a6a] hover:shadow-[0_14px_30px_rgba(0,128,128,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#096D65] focus-visible:ring-offset-2">
              Book a strategy call
            </button>

            {submitted && (
              <p className="rounded-[6px] border border-[#096D65]/20 bg-[#EAF2ED] px-4 py-3 text-sm text-[#232626]" role="status">
                Thanks ? your request is saved. We&apos;ll use it to recommend a starting practice and a scoped plan.
              </p>
            )}
          </div>
          <p className="mt-4 text-center font-sans text-[12px] leading-[1.7] text-muted">By submitting, you agree to our <button type="button" onClick={() => onNavigate('terms')} className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">Terms &amp; Conditions</button> and <button type="button" onClick={() => onNavigate('privacy')} className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">Privacy Policy</button>.</p>
        </form>
      </div>
    </section>
  );
}





