import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import type { PageId } from '../types';
import { careerRoles } from '../data/content';

interface PageProps {
  onNavigate: (page: PageId) => void;
  onBookCall: () => void;
}

const REAL_ADDRESS = '91springboard, 3rd Floor, 175 & 176, Bannerghatta Main Rd, Dollars Colony, Bengaluru, Karnataka 560076, India';
const REAL_CITY = 'Bengaluru';
const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(REAL_ADDRESS)}&z=15&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(REAL_ADDRESS)}`;

const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

const HERO_IMAGE = asset('images/hero.png.png');
const TEAM_IMAGE = asset('images/team.jpg.jpg');
const OFFICE_IMAGE = asset('images/office.png.png');
const WHY_IMAGE_1 = asset('images/I will do WordPress website development rebuild WordPress ________________.jpg');
const WHY_IMAGE_2 = asset('images/Ein professionelles Bewerbungsfoto ist der Schlüssel zu einem starken ersten Eindruck! 📸 Der richti.jpg');

const benefits = [
  {
    title: 'Celebration',
    description: 'We mark every launch, small or big, together.',
    icon: (
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#15120f" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 20l5-12 7 7zM14 4v2M19 9h2M17 7l2-2" />
      </svg>
    ),
  },
  {
    title: 'Compensation',
    description: 'Fair pay, reviewed as your skills and impact grow.',
    icon: (
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#15120f" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3a9 9 0 100 18 9 9 0 000-18zM15 9c-1-2-6-2-6 .5s6 2 6 4.5-5 3-6 1M12 6v12" />
      </svg>
    ),
  },
  {
    title: 'Learning budget',
    description: 'Courses and certifications in AI, cloud and growth.',
    icon: (
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#15120f" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 6c4-2 7-1 9 1 2-2 5-3 9-1v12c-4-2-7-1-9 1-2-2-5-3-9-1zM12 7v12" />
      </svg>
    ),
  },
  {
    title: 'Collaborative workspace',
    description: 'Engineers, strategists and consultants side by side.',
    icon: (
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#15120f" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6" />
      </svg>
    ),
  },
  {
    title: 'Real ownership',
    description: 'Lead work that reaches clients, from your first months.',
    icon: (
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#15120f" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 4v16h16M7 15l4-4 3 3 6-7M15 7h5v5" />
      </svg>
    ),
  },
  {
    title: 'Flexible working',
    description: 'Plan your day around your best, most focused hours.',
    icon: (
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#15120f" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l4 2" />
      </svg>
    ),
  },
];

const jobs = careerRoles.map((role) => ({
  title: role.title,
  meta: `${role.department} · ${role.type} · ${role.location}`,
  id: role.id,
}));

const whyCards = [
  {
    quote: '"I get to solve real problems for real businesses, and I can see the impact of my work within weeks, not quarters."',
    name: 'Arjun Mehta',
    team: 'Engineering',
    image: WHY_IMAGE_1,
    imageAlt: 'Nexora team member working on a laptop',
    imagePosition: 'center 18%',
  },
  {
    quote: '"The trust here is real. You own your work, you learn fast, and the team genuinely has your back when things get hard."',
    name: 'Priya Nair',
    team: 'Digital Growth',
    image: WHY_IMAGE_2,
    imageAlt: 'Nexora team member portrait',
    imagePosition: 'center 20%',
  },
];

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transition: 'opacity 700ms ease, transform 700ms ease',
        transitionDelay: visible ? `${delay}ms` : '0ms',
      }}
    >
      {children}
    </div>
  );
}

export function CareersPage({ onNavigate }: PageProps) {
  const [heroReady, setHeroReady] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setHeroReady(true);
      return;
    }
    const id = requestAnimationFrame(() => setHeroReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const heroImageStyle: CSSProperties = {
    transform: heroReady ? 'scale(1)' : 'scale(1.08)',
    transition: 'transform 1800ms cubic-bezier(0.16, 1, 0.3, 1)',
    transformOrigin: 'center bottom',
  };

  return (
    <div className="bg-[#fbf7f1] text-[#15120f] overflow-x-hidden" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .careers-hero-img { transform: none !important; transition: none !important; }
          .careers-fade-up { opacity: 1 !important; transform: none !important; transition: none !important; }
          .careers-zoom-hover { transform: none !important; transition: none !important; }
        }
      `}</style>

      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-[#5b7f99] text-[#fbf7f1]" style={{ minHeight: 760 }}>
        <div className="absolute inset-0">
          <img
            src={HERO_IMAGE}
            alt="Nexora team outdoors"
            className="careers-hero-img absolute inset-0 h-full w-full object-cover"
            style={{ ...heroImageStyle, objectPosition: 'center 84%' }}
            fetchPriority="high"
            decoding="async"
          />
          <div
            className="absolute inset-0"
            aria-hidden="true"
            style={{
              background:
                'linear-gradient(to bottom, #5b7f99 0%, #5b7f99 14%, rgba(91,127,153,0.90) 24%, rgba(91,127,153,0.40) 36%, rgba(91,127,153,0.10) 48%, rgba(21,18,15,0.04) 72%, rgba(21,18,15,0.22) 100%)',
            }}
          />
        </div>

        <div className="relative mx-auto flex max-w-[980px] flex-col items-center gap-7 px-6 pb-[560px] pt-[28px] text-center sm:pb-[640px] sm:pt-[40px]">
          <h1
            className="m-0 text-[clamp(46px,7vw,92px)] font-medium leading-[1.02] text-[#fbf7f1] [text-shadow:0_2px_24px_rgba(21,18,15,0.16)]"
            style={{ fontFamily: "'Fraunces', Georgia, serif" }}
          >
            Build what’s next
            <br />
            <i style={{ color: '#ffd2bf' }}>with Nexora.</i>
          </h1>
          <div className="flex flex-wrap justify-center gap-[14px]">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-block rounded-[40px] bg-[#fbf7f1] px-[34px] py-4 font-semibold text-[#1a3345] no-underline transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(21,18,15,0.18)] motion-reduce:transform-none motion-reduce:transition-none"
            >
              Connect
            </button>
            <a
              href="#jobs"
              className="inline-block rounded-[40px] border border-[#fbf7f1] bg-transparent px-[34px] py-4 font-semibold text-[#fbf7f1] no-underline transition duration-300 hover:-translate-y-1 hover:bg-[#fbf7f1]/10 motion-reduce:transform-none motion-reduce:transition-none"
            >
              Job openings
            </a>
          </div>
        </div>
      </section>

      {/* 2. WELCOME */}
      <section className="px-6 py-[110px] text-center">
        <Reveal>
          <div className="mx-auto flex max-w-[660px] flex-col gap-6 text-[18px] leading-[1.75]">
            <h2 className="m-0 text-[48px] font-medium leading-[1.1]" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
              Welcome to Nexora
            </h2>
            <p className="m-0">We are an engineering, AI automation, digital growth and consulting company. Small teams, hard problems and honest feedback are how we work.</p>
            <p className="m-0">You will sit close to clients, ship often and see what your work changes.</p>
            <p className="m-0">If you like owning real problems and learning fast, you will feel at home here.</p>
          </div>
        </Reveal>
      </section>

      {/* 3. WORKPLACE & CULTURE */}
      <section className="flex flex-wrap bg-[#15120f] text-[#fbf7f1] lg:h-[calc(100svh-88px)] lg:min-h-[560px]">
        <div className="box-border flex min-w-[min(100%,420px)] flex-1 items-center lg:h-full">
          <Reveal className="w-full">
            <div className="flex flex-col justify-center gap-5 px-6 py-10 sm:px-[56px] sm:py-10 lg:h-full lg:py-12">
              <h2 className="m-0 text-[42px] font-medium leading-[1.1] sm:text-[46px]" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
                Workplace &amp; culture
              </h2>
              <p className="m-0 max-w-[560px] text-[16px] leading-[1.7] sm:text-[17px]">
                A calm, energising place where curiosity is rewarded. We value trust, ownership and teamwork, and we never compromise on quality. Bring a question, leave with something built.
              </p>
              <p className="m-0 max-w-[560px] text-[16px] leading-[1.7] sm:text-[17px]">
                We keep teams small so your voice matters. You will work closely with people across engineering, AI, growth and consulting, and see your ideas move from conversation to shipped work.
              </p>
            </div>
          </Reveal>
        </div>
        <div className="group min-h-[320px] min-w-[min(100%,420px)] flex-1 overflow-hidden lg:h-full lg:min-h-0">
          <img
            src={TEAM_IMAGE}
            alt="Nexora team collaborating together"
            className="careers-zoom-hover h-full min-h-[320px] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:transform-none lg:min-h-0"
            style={{ objectPosition: 'center 30%' }}
            loading="lazy"
          />
        </div>
      </section>

      {/* 4. EMPLOYEE EXPERIENCE */}
      <section className="bg-[#f3e9dc] px-6 py-[100px]">
        <Reveal>
          <h2 className="m-0 mb-[72px] text-center text-[44px] font-medium" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
            Employee Experience
          </h2>
        </Reveal>
        <div className="mx-auto grid max-w-[1100px] grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-y-[48px]">
          {benefits.map((benefit, i) => (
            <Reveal key={benefit.title} delay={i * 70}>
              <div className="group flex h-full flex-col items-center gap-[14px] rounded-[16px] border border-transparent bg-transparent px-6 py-7 text-center transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-[0_14px_36px_rgba(21,18,15,0.10)] motion-reduce:transform-none motion-reduce:transition-none">
                <span className="transition-transform duration-300 group-hover:scale-[1.06] motion-reduce:transform-none">{benefit.icon}</span>
                <h3 className="m-0 mt-4 text-[18px] font-semibold">{benefit.title}</h3>
                <p className="m-0 max-w-[300px] text-[16px] leading-[1.6]">{benefit.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5. LOCATION */}
      <section className="bg-[#fbf7f1] px-6 py-[100px]">
        <Reveal>
          <div className="mx-auto mb-12 max-w-[1400px] text-center">
            <p className="m-0 text-[13px] font-semibold uppercase tracking-[0.18em] text-[#b23c18]">Our location</p>
            <h2 className="m-0 mt-4 text-[44px] font-medium text-[#15120f]" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
              Come say hello
            </h2>
          </div>
        </Reveal>
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 md:grid-cols-2">
          <Reveal className="min-w-0">
            <div className="group relative h-full min-h-[380px] overflow-hidden rounded-[16px] bg-[#15120f] text-[#fbf7f1] shadow-[0_8px_30px_rgba(21,18,15,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(21,18,15,0.14)] motion-reduce:transform-none motion-reduce:transition-none">
              <img
                src={OFFICE_IMAGE}
                alt={`Nexora office in ${REAL_CITY}`}
                className="careers-zoom-hover absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:transform-none"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#15120f]/84 via-[#15120f]/32 to-[#15120f]/10" aria-hidden="true" />
              <div className="absolute inset-x-0 top-0 p-7 sm:p-8">
                <p className="m-0 text-[13px] font-semibold uppercase tracking-[0.16em] text-[#ffd2bf]">Office</p>
                <h3 className="m-0 mt-3 text-[34px] font-medium text-white" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>{REAL_CITY}</h3>
                <p className="m-0 mt-3 max-w-[420px] text-[16px] leading-[1.75] text-white/95">{REAL_ADDRESS}</p>
                <a
                  href={MAP_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-white underline decoration-[#ffd2bf] underline-offset-4 transition hover:text-[#ffd2bf]"
                >
                  Get directions <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="min-w-0">
            <div className="group h-full min-h-[380px] overflow-hidden rounded-[16px] bg-[#e9e4dc] shadow-[0_8px_30px_rgba(21,18,15,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(21,18,15,0.14)] motion-reduce:transform-none motion-reduce:transition-none">
              <iframe
                title={`Map showing ${REAL_ADDRESS}`}
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[380px] w-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. CURRENT JOB OPENINGS */}
      <section id="jobs" className="px-6 pb-[120px] pt-[100px]">
        <Reveal>
          <div className="mx-auto max-w-[1100px]">
            <h2 className="m-0 mb-10 text-center text-[48px] font-medium" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
              Current Job Openings
            </h2>
            {jobs.map((job) => (
              <button
                key={job.title}
                type="button"
                onClick={() => onNavigate('contact')}
                className="group flex w-full items-center justify-between gap-4 border-b border-[#d9cbb8] py-7 text-left text-[#15120f] no-underline transition duration-300 hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none"
              >
                <span className="flex flex-col gap-[6px]">
                  <span className="text-[26px] font-medium transition-colors duration-300 group-hover:text-[#b23c18]" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
                    {job.title}
                  </span>
                  <span className="text-[15px] text-[#6b5f52]">{job.meta}</span>
                </span>
                <span className="text-[28px] text-[#b23c18] transition-transform duration-300 group-hover:translate-x-2 motion-reduce:transform-none" aria-hidden="true">→</span>
              </button>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 7. WHY NEXORA */}
      <section className="bg-[#f3e9dc] px-6 pb-[120px] pt-[100px] text-[#15120f]">
        <Reveal>
          <h2 className="mx-auto m-0 mb-14 max-w-[1100px] text-center text-[44px] font-medium leading-[1.15]" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
            What makes Nexora an exciting place to work at?
          </h2>
        </Reveal>
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 md:grid-cols-2">
          {whyCards.map((card, i) => (
            <Reveal key={card.name} delay={i * 120} className="min-w-0">
              <div>
                <div className="group overflow-hidden rounded-[8px] bg-[#d9cbb8]" style={{ aspectRatio: '3 / 2' }}>
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    className="careers-zoom-hover h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.08] motion-reduce:transition-none motion-reduce:transform-none"
                    style={{ objectPosition: card.imagePosition }}
                    loading="lazy"
                  />
                </div>
                <p className="m-0 mt-6 text-[20px] italic leading-[1.6]" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
                  {card.quote}
                </p>
                <p className="m-0 mt-4 text-[15px] font-bold">
                  {card.name} <span className="font-normal text-[#6b5f52]">{card.team}</span>
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
