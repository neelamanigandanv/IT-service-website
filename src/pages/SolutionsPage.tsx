import { useEffect, useRef, useState } from 'react';
import { Icon } from '../components/icons';
import { PageId } from '../types';

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
import {
  betterTogether,
  dividerA,
  dividerB,
  dividerC,
  howToStart,
  solutionTracks,
  solutionsCta,
  solutionsFaq,
  solutionsHero,
  solutionsOutcomes,
  type OutcomeItem,
  type SolutionTrack,
} from '../data/solutions';

interface PageProps {
  onNavigate: (page: PageId) => void;
  onBookCall: () => void;
}

const scrollToId = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

function Eyebrow({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.12em] ${
        light ? 'text-[#7FD6CB]' : 'text-[#0F7B73]'
      }`}
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <span className={`inline-block h-[3px] w-6 rounded-full ${light ? 'bg-[#7FD6CB]' : 'bg-[#0F7B73]'}`} />
      {children}
    </p>
  );
}



function OutcomeCard({ item, index, visible }: { item: OutcomeItem; index: number; visible: boolean }) {
  const stagger: Record<number, string> = { 0: 'md:mt-0', 1: 'md:mt-8', 2: 'md:mt-8', 3: 'md:mt-0' };
  return (
    <article
      className={[
        'group flex min-h-[240px] flex-col overflow-hidden rounded-[20px] border border-[#DCEAE6] bg-white p-7 shadow-[0_10px_28px_rgba(18,51,47,0.06)]',
        'transition-[transform,box-shadow,border-color,opacity] duration-200 hover:-translate-y-1 hover:border-[#BFD8D2] hover:shadow-[0_16px_36px_rgba(18,51,47,0.10)]',
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
        'motion-reduce:transform-none motion-reduce:transition-none',
        stagger[index] ?? '',
      ].join(' ')}
      style={{ transitionDelay: visible ? `${index * 80}ms` : '0ms' }}
    >
      <div className="flex h-full flex-col gap-5 min-[768px]:flex-row min-[768px]:items-stretch">
        <div className="order-2 flex min-w-0 flex-1 flex-col min-[768px]:order-1 min-[768px]:max-w-[58%]">
          <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-[#0F7B73]">{item.track}</p>
          <h3 className="mt-3 text-[24px] font-bold leading-[1.25] text-[#12332F]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            {item.headline}
          </h3>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#5F6F6C]" style={{ fontFamily: 'Inter, sans-serif' }}>
            {item.description}
          </p>
          <span className="mt-auto inline-flex w-fit rounded-full bg-[#EAF6F3] px-3 py-1.5 text-[13px] font-semibold text-[#0F7B73]" style={{ fontFamily: 'Inter, sans-serif' }}>
            {item.pill}
          </span>
        </div>
        <div className="order-1 min-[768px]:order-2 min-[768px]:w-[42%]">
          <div className="relative h-[170px] overflow-hidden rounded-[14px] bg-[#EAF2EF] min-[768px]:h-full min-[768px]:min-h-[190px]">
            <img
              src={item.image}
              alt={item.imageAlt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#12332F]/18 via-transparent to-transparent" aria-hidden="true" />
          </div>
        </div>
      </div>
    </article>
  );
}

function OutcomesSection() {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const items = solutionsOutcomes.items;
  const desktopPlacements = [
    'lg:col-start-1 lg:col-span-5 lg:row-start-1',
    'lg:col-start-2 lg:col-span-5 lg:row-start-2',
    'lg:col-start-7 lg:col-span-5 lg:row-start-2',
    'lg:col-start-8 lg:col-span-5 lg:row-start-3',
  ];

  return (
    <section ref={ref} className="bg-[#F5FAF8] py-16 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          <div className="md:col-span-2 lg:col-start-6 lg:col-span-7 lg:row-start-1 lg:flex lg:min-h-[240px] lg:items-center">
            <div className="max-w-[680px]">
              <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0F7B73]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                <span className="inline-block h-[3px] w-6 rounded-full bg-[#0F7B73]" />
                {solutionsOutcomes.eyebrow}
              </p>
              <h2 className="mt-5 text-[34px] font-bold leading-[1.1] tracking-[-0.025em] text-[#12332F] md:text-[42px]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {solutionsOutcomes.title}
              </h2>
              <p className="mt-4 max-w-[620px] text-[18px] leading-[1.65] text-[#5F6F6C]" style={{ fontFamily: 'Inter, sans-serif' }}>
                {solutionsOutcomes.subtext}
              </p>
            </div>
          </div>

          {items.map((item, index) => (
            <div key={item.track} className={desktopPlacements[index]}>
              <OutcomeCard item={item} index={index} visible={visible} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrackDeepDive({
  track,
  index,
  onBookCall,
}: {
  track: SolutionTrack;
  index: number;
  onBookCall: () => void;
}) {
  const photoLeft = index % 2 === 0;
  const imageSrc = track.image.src.startsWith('/') ? publicAsset(track.image.src) : track.image.src;
  const hasImage = imageSrc && !imageSrc.includes('TODO');

  return (
    <section
      id={track.id}
      className={`scroll-mt-28 border-b border-[#E3E8E4] py-12 md:py-[72px] ${index % 2 === 0 ? 'bg-[#FBF8F1]' : 'bg-white'}`}
    >
      <div className="mx-auto max-w-[1120px] px-8">
        <article className="group grid min-h-0 overflow-hidden rounded-[24px] min-[900px]:min-h-[460px] min-[900px]:grid-cols-2">
          <div className={`relative h-[240px] overflow-hidden bg-[#D3E6E1] min-[900px]:h-full ${photoLeft ? '' : 'min-[900px]:order-2'}`}>
            {hasImage ? (
              <img
                src={imageSrc}
                alt={track.image.alt}
                loading="lazy"
                width={1200}
                height={900}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[600ms] ease-out motion-reduce:transition-none min-[900px]:group-hover:scale-[1.03]"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-[14px] font-medium text-[#4F625E]" style={{ fontFamily: 'Inter, sans-serif' }}>
                Add photo
              </div>
            )}
          </div>

          <div className={`flex flex-col justify-center bg-[#F1F4F2] p-7 min-[900px]:p-10 lg:p-14 ${photoLeft ? '' : 'min-[900px]:order-1'}`}>
            <p className="text-[14px] font-medium text-[#12332F]" style={{ fontFamily: 'Inter, sans-serif' }}>
              {track.number} - {track.label}
            </p>
            <h2
              className="mt-4 max-w-[460px] text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#12332F] min-[900px]:text-[30px] lg:text-[36px]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {track.title}
            </h2>
            <p className="mt-4 max-w-[460px] text-[16px] leading-[1.65] text-[#4F625E]" style={{ fontFamily: 'Inter, sans-serif' }}>
              {track.description}
            </p>

            <p className="mt-7 text-[14px] font-semibold text-[#12332F]" style={{ fontFamily: 'Inter, sans-serif' }}>
              What you get
            </p>
            <ul className="mt-3 grid grid-cols-1 gap-y-2.5 gap-x-8 min-[900px]:grid-cols-2">
              {track.gets.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] leading-[1.6] text-[#12332F]" style={{ fontFamily: 'Inter, sans-serif' }}>
                  <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F7B73]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-7 flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] leading-[1.7] text-[#4F625E]" style={{ fontFamily: 'Inter, sans-serif' }}>
              <span className="font-semibold text-[#12332F]">How it runs:</span>
              {track.steps.map((step, i) => (
                <span key={step} className="inline-flex items-center gap-2">
                  <span>{i + 1} {step}</span>
                  {i < track.steps.length - 1 && <span aria-hidden="true" className="text-[#0F7B73]">→</span>}
                </span>
              ))}
            </p>

            <p className="mt-4 text-[14px] text-[#0B4F49]" style={{ fontFamily: 'Inter, sans-serif' }}>
              <span className="font-semibold">Typical result:</span> {track.result}
            </p>

            <button
              onClick={onBookCall}
              className="mt-7 inline-flex w-fit items-center justify-center rounded-[10px] bg-[#12332F] px-6 py-[14px] text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#0F7B73] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7B73] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F1F4F2] motion-reduce:transition-none"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Scope this track
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}

export function SolutionsPage({ onNavigate, onBookCall }: PageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeTrack, setActiveTrack] = useState(solutionsHero.tracks[0]?.id ?? 'track-01');
  const trackMeta: Record<string, { icon: 'code' | 'spark' | 'chart' | 'compass'; desc: string }> = {
    'track-01': { icon: 'code', desc: 'Platforms, products, and systems' },
    'track-02': { icon: 'spark', desc: 'Agents, workflows, and copilots' },
    'track-03': { icon: 'chart', desc: 'Demand, funnels, and analytics' },
    'track-04': { icon: 'compass', desc: 'Roadmaps, pricing, and focus' },
  };

  return (
    <div className="bg-[#FBF8F1] text-[#12332F]">
      {/* 2. Hero */}
      <section className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden border-b border-[#ecdcb8] bg-[linear-gradient(112deg,#fdf3e4_0%,#fbefdd_100%)] py-16 lg:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(18,64,58,0.05)_1px,transparent_1px)] [background-size:26px_26px]" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-[#d7ece7]/70 blur-3xl" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex w-full max-w-[1720px] items-center px-6 lg:px-[5.7vw]">
          <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            <div className="relative z-10 lg:col-span-7">
              <p className="hero-reveal mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0B8577] sm:text-xs" style={{ animationDelay: '0ms' }}>
                <span aria-hidden="true">?</span>
                <span>SOLUTIONS ? ENGINEERING ? AUTOMATION ? GROWTH</span>
                <span aria-hidden="true">?</span>
              </p>
              <h1 className="max-w-[1180px] font-heading text-[clamp(36px,4vw,64px)] font-bold leading-[1.14] tracking-[-0.035em] text-[#12403A] [font-style:normal]">
                <span className="hero-reveal block xl:whitespace-nowrap" style={{ animationDelay: '120ms' }}>Four Solution Tracks, Built</span>
                <span className="hero-reveal block xl:whitespace-nowrap" style={{ animationDelay: '240ms' }}>To Remove What Holds</span>
                <span className="hero-reveal block text-[#0B8577] xl:whitespace-nowrap" style={{ animationDelay: '360ms' }}>Your Business Back.</span>
              </h1>
              <p className="hero-reveal mt-6 max-w-[660px] text-[16px] font-normal leading-[1.75] text-[#5F6B68] lg:text-[18px]" style={{ animationDelay: '480ms' }}>
                <span className="block">Custom engineering, AI automation, digital growth, and strategy.</span>
                <span className="block">Each track has clear deliverables, a practical starting point,</span>
                <span className="block">and a straightforward way to scope the work.</span>
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <button
                  onClick={onBookCall}
                  className="hero-reveal group inline-flex w-full items-center justify-center gap-3 rounded-[12px] bg-[#0B8577] px-6 py-3.5 text-[16px] font-semibold text-white shadow-[0_8px_24px_rgba(11,133,119,0.28)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#086B60] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B8577] focus-visible:ring-offset-2 sm:w-auto"
                  style={{ animationDelay: '620ms' }}
                >
                  <span>{solutionsHero.primaryCta}</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-[3px] group-hover:translate-x-[3px]" aria-hidden="true">
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </button>
                <button
                  onClick={() => scrollToId('track-01')}
                  className="hero-reveal hero-reveal--right group inline-flex w-full items-center justify-center gap-3 rounded-[12px] border border-[#E5DCCB] bg-[rgba(255,255,255,0.6)] px-6 py-3.5 text-[16px] font-medium text-[#12403A] transition duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B8577] focus-visible:ring-offset-2 sm:w-auto"
                  style={{ animationDelay: '760ms' }}
                >
                  <span>{solutionsHero.secondaryCta}</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-[3px]" aria-hidden="true">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </button>
              </div>
              <div className="mt-9 flex max-w-[760px] flex-wrap gap-x-6 gap-y-4 lg:gap-x-8">
                {[
                  { icon: 'compass' as const, title: 'Four Focused Tracks', sub: 'Engineering, AI, growth, and strategy' },
                  { icon: 'check-circle' as const, title: 'Clear Deliverables', sub: 'Defined scope, milestones, and outcomes' },
                  { icon: 'zap' as const, title: 'Flexible Start Options', sub: 'Audit, fixed scope, or dedicated team' },
                ].map((item, index) => (
                  <div
                    key={item.title}
                    className={`hero-value-enter flex items-start gap-3 min-w-0 ${index % 2 ? 'hero-value-enter--right' : ''}`}
                    style={{ animationDelay: `${900 + index * 140}ms` }}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#D5EBE6] text-[#0B8577]">
                      <Icon name={item.icon} className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[15px] font-medium leading-[1.25] text-[#12403A] sm:whitespace-nowrap">{item.title}</span>
                      <span className="mt-0.5 block text-[12.5px] font-normal leading-[1.45] text-[#5F6B68] sm:whitespace-nowrap">{item.sub}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[24px] border border-[#D8E7E2] bg-white/75 p-6 shadow-[0_18px_45px_rgba(18,51,47,0.10)] backdrop-blur-sm sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-[#0F7B73]">
                      {solutionsHero.routerLabel}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#5F6F6C]" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Pick a track to jump to the right solution.
                    </p>
                  </div>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF6F3] text-[#0F7B73]">
                    <Icon name="compass" className="h-5 w-5" />
                  </span>
                </div>

                <div className="mt-6 grid gap-3">
                  {solutionsHero.tracks.map((t) => {
                    const meta = trackMeta[t.id] ?? { icon: 'compass' as const, desc: '' };
                    const active = activeTrack === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => scrollToId(t.id)}
                        onMouseEnter={() => setActiveTrack(t.id)}
                        onFocus={() => setActiveTrack(t.id)}
                        className={[
                          'group flex w-full items-center gap-4 rounded-[16px] border px-4 py-4 text-left transition duration-200',
                          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7B73] focus-visible:ring-offset-2',
                          active
                            ? 'border-[#9FD1C8] bg-[#F1FAF8] shadow-[0_8px_20px_rgba(15,123,115,0.08)]'
                            : 'border-[#E2ECE9] bg-white hover:-translate-y-0.5 hover:border-[#BFD8D2] hover:bg-[#F8FCFB]',
                        ].join(' ')}
                        aria-label={`Jump to ${t.label}`}
                      >
                        <span className={[
                          'flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] transition-colors',
                          active ? 'bg-[#0F7B73] text-white' : 'bg-[#EDF7F5] text-[#0F7B73] group-hover:bg-[#DFF0EC]',
                        ].join(' ')}>
                          <Icon name={meta.icon} className="h-5 w-5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[15px] font-semibold text-[#12332F]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                            {t.label}
                          </span>
                          <span className="mt-0.5 block text-[13px] leading-5 text-[#5F6F6C]" style={{ fontFamily: 'Inter, sans-serif' }}>
                            {meta.desc}
                          </span>
                        </span>
                        <span className="flex items-center gap-3">
                          <span className="font-mono text-[12px] tracking-[0.08em] text-[#0F7B73]">{t.number}</span>
                          <Icon name="arrow" className={`h-4 w-4 transition-transform ${active ? 'translate-x-0.5 text-[#0F7B73]' : 'text-[#7A8D89] group-hover:translate-x-0.5 group-hover:text-[#0F7B73]'}`} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Outcomes */}
      <OutcomesSection />

      {/* 4. Track 01 */}
      <TrackDeepDive track={solutionTracks[0]} index={0} onBookCall={onBookCall} />

      {/* 5. Divider A: Featured project */}
      <section className="border-b border-[#1f4a45] bg-[#12332F] py-16 lg:py-20">
        <div className="mx-auto max-w-[1120px] px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-4">
              <Eyebrow light>{dividerA.eyebrow}</Eyebrow>
              <p className="mt-6 text-[72px] font-extrabold leading-none tracking-[-0.03em] text-[#7FD6CB] md:text-[84px]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {dividerA.metric}
              </p>
              <p className="mt-4 max-w-[280px] text-[15px] leading-[1.7] text-[#CFE1DD]" style={{ fontFamily: 'Inter, sans-serif' }}>
                {dividerA.metricCaption}
              </p>
            </div>
            <div className="lg:col-span-8 lg:border-l lg:border-white/15 lg:pl-12">
              <h3 className="text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-white md:text-[34px]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {dividerA.title}
              </h3>
              <p className="mt-4 max-w-[680px] text-[17px] leading-[1.75] text-[#D7E7E3]" style={{ fontFamily: 'Inter, sans-serif' }}>
                {dividerA.story}
              </p>
              <button
                onClick={() => onNavigate('case-studies')}
                className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-[#7FD6CB] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FD6CB]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {dividerA.linkLabel}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Track 02 */}
      <TrackDeepDive track={solutionTracks[1]} index={1} onBookCall={onBookCall} />

      {/* 7. Divider B: Platforms strip */}
      <section className="border-y border-[#DCE6DA] bg-[#EEF2EC] py-14 lg:py-16">
        <div className="mx-auto max-w-[1120px] px-8 text-center">
          <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-[#5E726D]">{dividerB.label}</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {dividerB.items.map((item) => (
              <span
                key={item}
                className="inline-flex items-center rounded-full border border-[#D8E3DD] bg-white px-5 py-2.5 text-[14px] font-medium text-[#12332F] shadow-[0_2px_8px_rgba(18,51,47,0.04)]"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Track 03 */}
      <TrackDeepDive track={solutionTracks[2]} index={2} onBookCall={onBookCall} />

      {/* 9. Divider C: Client feedback */}
      <section className="border-b border-[#ECDDC6] bg-[#F6E9D3] py-20 lg:py-[88px]">
        <div className="mx-auto max-w-[860px] px-8 text-center">
          <div className="font-serif text-[72px] leading-none text-[#0F7B73]" aria-hidden="true">“</div>
          <blockquote className="-mt-4 text-[26px] font-semibold leading-[1.45] tracking-[-0.01em] text-[#12332F] md:text-[28px]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            {dividerC.quote}
          </blockquote>
          <p className="mt-8 text-[14px] font-medium text-[#4F625E]" style={{ fontFamily: 'Inter, sans-serif' }}>
            {dividerC.attribution}
          </p>
        </div>
      </section>

      {/* 10. Track 04 */}
      <TrackDeepDive track={solutionTracks[3]} index={3} onBookCall={onBookCall} />

      {/* 11. Better together */}
      <section className="border-b border-[#DCE6DA] bg-[#EEF2EC] py-16 lg:py-24">
        <div className="mx-auto max-w-[1120px] px-8">
          <Eyebrow>{betterTogether.eyebrow}</Eyebrow>
          <h2 className="mt-5 text-[34px] font-bold leading-[1.1] tracking-[-0.025em] text-[#12332F] md:text-[42px]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            {betterTogether.title}
          </h2>
          <p className="mt-4 max-w-[640px] text-[18px] leading-[1.65] text-[#4F625E]" style={{ fontFamily: 'Inter, sans-serif' }}>
            {betterTogether.subtext}
          </p>
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            {betterTogether.items.map((item, i) => (
              <div key={item.track} className="relative rounded-[20px] border border-[#D8E4DE] bg-white p-7 shadow-[0_6px_18px_rgba(18,51,47,0.04)]">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#0F7B73]">{item.track}</p>
                  {i < betterTogether.items.length - 1 && <Icon name="arrow" className="hidden h-4 w-4 text-[#8AA7A1] xl:block" />}
                </div>
                <h3 className="mt-4 text-[24px] font-bold text-[#12332F]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{item.name}</h3>
                <p className="mt-2 text-[15px] leading-[1.7] text-[#4F625E]" style={{ fontFamily: 'Inter, sans-serif' }}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. How to start */}
      <section className="border-b border-[#1f4a45] bg-[#12332F] py-16 lg:py-24 text-white">
        <div className="mx-auto max-w-[1120px] px-8">
          <Eyebrow light>{howToStart.eyebrow}</Eyebrow>
          <h2 className="mt-5 text-[34px] font-bold leading-[1.1] tracking-[-0.025em] text-white md:text-[42px]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            {howToStart.title}
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {howToStart.items.map((opt) => (
              <div key={opt.number} className="rounded-[20px] border border-[#2E5B56] bg-[#1B4741] p-8">
                <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#7FD6CB]">{opt.number}</p>
                <h3 className="mt-5 text-[24px] font-bold leading-[1.2] text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{opt.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.75] text-[#D3E4E0]" style={{ fontFamily: 'Inter, sans-serif' }}>{opt.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. FAQ */}
      <section className="border-b border-[#E3E8E4] bg-[#FBF8F1] py-16 lg:py-24">
        <div className="mx-auto max-w-[860px] px-8">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.025em] text-[#12332F] md:text-[42px]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            {solutionsFaq.title}
          </h2>
          <div className="mt-10 divide-y divide-[#DCE7E3] rounded-[20px] border border-[#E3E8E4] bg-white px-6 shadow-[0_6px_20px_rgba(18,51,47,0.04)] sm:px-8">
            {solutionsFaq.items.map((item, i) => {
              const open = openFaq === i;
              return (
                <div key={item.question}>
                  <button
                    onClick={() => setOpenFaq(open ? null : i)}
                    aria-expanded={open}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-btn-${i}`}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7B73] focus-visible:rounded-md"
                  >
                    <span className="text-[17px] font-semibold text-[#12332F]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{item.question}</span>
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D7E5E1] text-[#0F7B73] transition ${open ? 'bg-[#EAF5F3] rotate-45' : 'bg-white'}`} aria-hidden="true">
                      <Icon name="close" className="h-4 w-4" />
                    </span>
                  </button>
                  {open && (
                    <div id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-btn-${i}`} className="pb-6 pr-10 text-[15px] leading-[1.75] text-[#4F625E]" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="bg-[#0F7B73] py-16 lg:py-24">
        <div className="mx-auto max-w-[820px] px-8 text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#CFEDEA]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{solutionsCta.eyebrow}</p>
          <h2 className="mt-5 text-[34px] font-bold leading-[1.1] tracking-[-0.025em] text-white md:text-[42px]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            {solutionsCta.title}
          </h2>
          <p className="mx-auto mt-5 max-w-[620px] text-[18px] leading-[1.65] text-[#D8ECE9]" style={{ fontFamily: 'Inter, sans-serif' }}>
            {solutionsCta.subtext}
          </p>
          <button
            onClick={onBookCall}
            className="mt-9 inline-flex items-center justify-center rounded-[12px] bg-white px-[28px] py-[15px] text-[15px] font-semibold text-[#0F7B73] shadow-[0_10px_24px_rgba(0,0,0,0.12)] transition hover:-translate-y-0.5 hover:bg-[#F4FBFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F7B73]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {solutionsCta.button}
          </button>
        </div>
      </section>
    </div>
  );
}
