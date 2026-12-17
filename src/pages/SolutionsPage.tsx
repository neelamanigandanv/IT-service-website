import { useEffect, useRef, useState } from 'react';
import { Icon } from '../components/icons';
import { PageId } from '../types';
import { blogPosts } from '../data/content';
import {
  solutionTracks,
  solutionsHero,
  solutionsOutcomes,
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
    if (!el) {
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
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const items = solutionsOutcomes.items;
  const outcomeIcons: Array<'code' | 'spark' | 'chart' | 'compass'> = ['code', 'spark', 'chart', 'compass'];

  return (
    <section ref={ref} className="bg-white py-16 lg:py-24">
      <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
        {/* Centered Header */}
        <div className="mx-auto max-w-[680px] text-center">
          <p
            className="inline-flex items-center justify-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F7B73]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <span className="inline-block h-[3px] w-5 rounded-full bg-[#0F7B73]" />
            {solutionsOutcomes.eyebrow}
            <span className="inline-block h-[3px] w-5 rounded-full bg-[#0F7B73]" />
          </p>
          <h2
            className="mt-4 text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#12332F] md:text-[44px]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {solutionsOutcomes.title}
          </h2>
          <p
            className="mx-auto mt-3 max-w-[560px] text-[16px] leading-[1.65] text-[#5F6F6C]"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {solutionsOutcomes.subtext}
          </p>
        </div>

        {/* Two-Column Visual Collage (Left) + Cross-Teal 2x2 Grid (Right) */}
        <div
          className={`mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10 xl:gap-12 transition-all duration-500 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {/* Left Collage: Tall Photo + Top-Right Photo + Bottom-Right Arch Graphic */}
          <div className="grid min-h-[380px] grid-cols-2 grid-rows-[200px_180px] gap-3.5 lg:col-span-5 lg:min-h-[430px] lg:grid-rows-[1.15fr_1fr]">
            {/* Tall left photo */}
            <div className="relative row-span-2 min-h-[380px] overflow-hidden rounded-[8px] bg-[#E7ECEA]">
              <img
                src={`${import.meta.env.BASE_URL}images/look-studio-ywQGGrC4o2A-unsplash.jpg`}
                alt="Team collaborating on strategy and software"
                className="h-full w-full object-cover grayscale contrast-105"
              />
              {/* Bottom-left sparkle accent */}
              <svg
                viewBox="0 0 64 64"
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-3 h-11 w-11 text-[#5EEAD4] drop-shadow-sm"
              >
                <path
                  fill="currentColor"
                  d="M36 8c1.5 13 6 17.5 19 19-13 1.5-17.5 6-19 19-1.5-13-6-17.5-19-19 13-1.5 17.5-6 19-19ZM15 36c.8 6.5 3.2 8.8 9.5 9.5-6.3.7-8.7 3-9.5 9.5-.8-6.5-3.2-8.8-9.5-9.5 6.3-.7 8.7-3 9.5-9.5Z"
                />
              </svg>
            </div>

            {/* Top-right team photo */}
            <div className="relative min-h-[180px] overflow-hidden rounded-[8px] bg-[#E7ECEA]">
              <img
                src={`${import.meta.env.BASE_URL}images/annie-spratt-QckxruozjRg-unsplash.jpg`}
                alt="Senior specialists reviewing outcomes"
                className="h-full w-full object-cover grayscale contrast-105"
              />
            </div>

            {/* Bottom-right rounded arch graphic */}
            <div
              aria-hidden="true"
              className="relative flex min-h-[160px] items-center justify-center overflow-hidden rounded-t-full rounded-b-[8px] border border-[#0A4D47]/15 bg-[#5EEAD4]"
            >
              <svg viewBox="0 0 160 160" className="h-[88%] w-[88%]">
                <line x1="80" y1="10" x2="80" y2="152" stroke="#0A4D47" strokeWidth="1.5" strokeOpacity="0.25" />
                <path
                  d="M80 18 C 110 24, 110 42, 80 48 C 50 54, 50 72, 80 78 C 110 84, 110 102, 80 108 C 50 114, 50 132, 80 138"
                  fill="none"
                  stroke="#0A4D47"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle cx="96" cy="54" r="5.5" fill="#0A4D47" />
                <circle cx="64" cy="116" r="5.5" fill="#0A4D47" />
              </svg>
            </div>
          </div>

          {/* Right Opposite-Cross Teal 2x2 Matrix */}
          <div className="overflow-hidden rounded-[8px] lg:col-span-7">
            <div className="grid h-full grid-cols-1 sm:grid-cols-2">
              {items.map((item, index) => {
                // Opposite diagonal (cross) teal shades:
                // 0 (top-left) & 3 (bottom-right) = #0F665E
                // 1 (top-right) & 2 (bottom-left) = #0A4D47
                const isPrimaryDiag = index === 0 || index === 3;
                return (
                  <div
                    key={item.track}
                    className={`flex flex-col justify-between p-7 sm:p-8 transition-colors duration-200 ${
                      isPrimaryDiag
                        ? 'bg-[#0F665E] hover:bg-[#127067]'
                        : 'bg-[#0A4D47] hover:bg-[#0D5750]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#CCFBF1] text-[#0A4D47] shadow-sm">
                          <Icon name={outcomeIcons[index] || 'spark'} className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#99F6E4]">
                          {item.track}
                        </span>
                      </div>

                      <h3
                        className="mt-5 text-[20px] font-bold leading-[1.25] text-white"
                        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                      >
                        {item.headline}
                      </h3>
                      <p
                        className="mt-2.5 text-[14px] leading-[1.6] text-[#D7F0EA]"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        {item.description}
                      </p>
                    </div>

                    <p className="mt-5 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#5EEAD4]">
                      {item.pill}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
function boldLead(item: string) {
  const m = item.match(/^(.+?)(\s[-\u2013:]\s|:\s|,\s)(.+)$/);
  if (m) return { lead: m[1], rest: ` ${m[2].trim()} ${m[3]}`.replace(/\s[-\u2013]\s/, ' \u2013 ') };
  const words = item.split(/\s+/);
  if (words.length <= 3) return { lead: item, rest: '' };
  return { lead: words.slice(0, 3).join(' '), rest: ' ' + words.slice(3).join(' ') };
}

function TrackVisualPanel({ tab, active }: { tab: TrackTab; active: boolean }) {
  const bars = tab.dataCard.bars;
  const max = Math.max(...bars, 100);
  return (
    <div className={`track-showcase ${active ? 'is-active' : ''}`}>
      <div className="track-showcase__photo" aria-hidden="true" style={{ backgroundImage: `linear-gradient(150deg,#0b1f1e 0%,#123a35 55%,#0a2b26 100%), url(${tab.image})` }}>
        <img src={tab.image} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
      </div>
      <div className="track-showcase__overlay" aria-hidden="true" />

      <div className="track-showcase__text">
        <h3 className="track-showcase__eyeline">
          <span className="track-showcase__title">{tab.panelTitle}</span>
        </h3>
        <p className="track-showcase__desc">{tab.panelDescription}</p>
      </div>

      <div className="track-showcase__quote track-showcase__glass">
        <p className="track-showcase__quote-label">{tab.highlight.label}</p>
        <p className="track-showcase__quote-title">{tab.highlight.title}</p>
        <p className="track-showcase__quote-text">{tab.highlight.text}</p>
      </div>

      <div className="track-showcase__data track-showcase__glass">
        <div className="track-showcase__data-head">
          <div>
            <p className="track-showcase__data-title">{tab.dataCard.title}</p>
            <p className="track-showcase__data-sub">{tab.dataCard.subtitle}</p>
          </div>
          <span className="track-showcase__data-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" width="16" height="16"><path d="M7 17 17 7M7 7h10v10" stroke="#102221" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </div>

        <div className="track-showcase__chart" aria-hidden="true">
          {bars.map((v, i) => {
            const h = Math.max(8, Math.round((v / max) * 100));
            const hi = i === tab.dataCard.highlightIndex;
            return (
              <div key={i} className={`track-showcase__bar-wrap ${hi ? 'is-hi' : ''}`}>
                {hi && <span className="track-showcase__bubble">{tab.dataCard.bubble}</span>}
                <span className="track-showcase__bar" style={{ height: `${h}%` }} />
              </div>
            );
          })}
        </div>
        <div className="track-showcase__axis" aria-hidden="true">
          {tab.dataCard.axis.map((a) => <span key={a}>{a}</span>)}
        </div>
        <span className="sr-only">{tab.dataCard.sr}</span>

        <div className="track-showcase__stats">
          {tab.dataCard.stats.map((s) => (
            <div key={s.label} className="track-showcase__stat">
              <p className="track-showcase__stat-label">{s.label}</p>
              <p className="track-showcase__stat-value">{s.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

type TrackTab = {
  id: string;
  hash: string;
  number: string;
  short: string;
  name: string;
  description: string;
  icon: 'code' | 'spark' | 'chart' | 'compass';
  image: string;
  visualIndex: number;
  panelClass: string;
  panelTitle: string;
  panelDescription: string;
  highlight: { label: string; title: string; text: string };
  dataCard: {
    title: string;
    subtitle: string;
    bubble: string;
    bars: number[];
    highlightIndex: number;
    axis: string[];
    stats: { label: string; value: string }[];
    sr: string;
  };
};

const TRACK_TABS: TrackTab[] = solutionTracks.map((track, index) => {
  const hashes = ['engineering', 'automation', 'growth', 'consulting'];
  const shorts = ['Engineering', 'AI Automation', 'Digital Growth', 'Strategy'];
  // Drop real photos at public/images/solutions/{engineering,automation,growth,consulting}.jpg and update paths below.
  const bgImages = [
    `${import.meta.env.BASE_URL}images/annie-spratt-QckxruozjRg-unsplash.jpg`,
    `${import.meta.env.BASE_URL}images/businesswoman-interacting-with-ai-hologram-office.jpg`,
    `${import.meta.env.BASE_URL}images/goals-target-aspiration-perforated-paper-graph.jpg`,
    `${import.meta.env.BASE_URL}images/business-strategy-corporation-enterprise-startup-concept.jpg`,
  ];
  const panelContent = [
    {
      panelTitle: 'Reliable engineering',
      panelDescription: 'Ship stable platforms and custom software built around how your team works.',
      highlight: { label: 'Track focus', title: 'Built for real operations', text: 'Custom platforms, integrations, and systems designed around the way your team actually works.' },
      dataCard: { title: 'Release', subtitle: 'Pipeline', bubble: '98%', bars: [18, 24, 30, 34, 40, 46, 44, 52, 58, 62, 66, 70, 74, 76, 80, 84, 88, 92, 96, 90], highlightIndex: 17, axis: ['W1', 'W2', 'W3', 'W4', 'W5'], stats: [{ label: 'RELEASES', value: '24/24' }, { label: 'UPTIME', value: '99.9%' }], sr: 'Release pipeline health 98 percent, 24 of 24 releases shipped.' },
    },
    {
      panelTitle: 'Smarter automation',
      panelDescription: 'Turn repetitive work into reliable workflows that run in the background.',
      highlight: { label: 'Track focus', title: 'Built for repeatable work', text: 'Practical AI workflows that reduce manual effort while keeping your team in control.' },
      dataCard: { title: 'Workflow', subtitle: 'Automation', bubble: '87%', bars: [14, 20, 26, 30, 36, 42, 48, 50, 56, 60, 64, 68, 70, 74, 78, 82, 84, 87, 83, 80], highlightIndex: 17, axis: ['W1', 'W2', 'W3', 'W4', 'W5'], stats: [{ label: 'WORKFLOWS', value: '12/14' }, { label: 'AUTOMATED', value: '87%' }], sr: 'Workflow automation 87 percent, 12 of 14 workflows automated.' },
    },
    {
      panelTitle: 'Measurable growth',
      panelDescription: 'Turn traffic into qualified demand and see what is working.',
      highlight: { label: 'Track focus', title: 'Built for measurable demand', text: 'SEO, campaigns, and conversion improvements tied to clear performance signals.' },
      dataCard: { title: 'Growth', subtitle: 'Overview', bubble: '92%', bars: [12, 18, 22, 28, 34, 40, 38, 46, 52, 58, 62, 68, 72, 76, 80, 86, 90, 92, 88, 84], highlightIndex: 17, axis: ['W1', 'W2', 'W3', 'W4', 'W5'], stats: [{ label: 'LEADS', value: '1,240' }, { label: 'CONVERTED', value: '18%' }], sr: 'Growth overview 92 percent progress, 1,240 leads and 18 percent converted.' },
    },
    {
      panelTitle: 'Clearer strategy',
      panelDescription: 'Turn priorities into a roadmap your team can act on.',
      highlight: { label: 'Track focus', title: 'Built for clear decisions', text: 'Practical roadmaps and priorities that turn business goals into confident next steps.' },
      dataCard: { title: 'Strategy', subtitle: 'Roadmap', bubble: '90%', bars: [20, 28, 32, 38, 44, 48, 54, 58, 62, 66, 70, 74, 78, 82, 84, 86, 88, 90, 86, 84], highlightIndex: 17, axis: ['W1', 'W2', 'W3', 'W4', 'W5'], stats: [{ label: 'MILESTONES', value: '9/10' }, { label: 'ON TRACK', value: '90%' }], sr: 'Strategy roadmap 90 percent on track, 9 of 10 milestones completed.' },
    },
  ][index];

  return {
    id: track.id,
    hash: hashes[index],
    number: track.number,
    short: shorts[index],
    name: track.title.replace('\n', ' '),
    description: track.description,
    icon: track.icon,
    image: bgImages[index],
    visualIndex: index,
    panelClass: `track-panel-bg track-panel-bg--${index + 1}`,
    panelTitle: panelContent.panelTitle,
    panelDescription: panelContent.panelDescription,
    highlight: panelContent.highlight,
    dataCard: panelContent.dataCard,
  };
});



function TrackTabsSection() {
  const getInitial = () => {
    if (typeof window === 'undefined') return 0;
    const hash = window.location.hash.replace('#', '').toLowerCase();
    const found = TRACK_TABS.findIndex((t) => t.hash === hash || t.id === hash);
    return found >= 0 ? found : 0;
  };

  const [active, setActive] = useState<number>(getInitial);
  const [prev, setPrev] = useState<number | null>(null);
  const [mobile, setMobile] = useState<boolean>(typeof window !== 'undefined' ? window.innerWidth < 768 : false);
  const desktopTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const mobileTabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const onResize = () => setMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onHash = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      const found = TRACK_TABS.findIndex((t) => t.hash === hash || t.id === hash);
      if (found >= 0) setActive(found);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const activate = (index: number, moveFocus = false) => {
    setPrev((p) => (index === active ? p : active));
    setActive(index);
    const hash = `#${TRACK_TABS[index].hash}`;
    window.history.replaceState(null, '', hash);
    if (moveFocus) {
      const refs = mobile ? mobileTabRefs : desktopTabRefs;
      refs.current[index]?.focus();
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setActive((prevActive) => {
        const next = (prevActive + 1) % TRACK_TABS.length;
        setPrev(prevActive);
        window.history.replaceState(null, '', `#${TRACK_TABS[next].hash}`);
        return next;
      });
    }, 4000);
    return () => window.clearInterval(id);
  }, []);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const { key } = e;
    let next = active;
    if (key === 'ArrowDown' || key === 'ArrowRight') next = (active + 1) % TRACK_TABS.length;
    else if (key === 'ArrowUp' || key === 'ArrowLeft') next = (active - 1 + TRACK_TABS.length) % TRACK_TABS.length;
    else if (key === 'Home') next = 0;
    else if (key === 'End') next = TRACK_TABS.length - 1;
    else return;
    e.preventDefault();
    activate(next, true);
  };

  return (
    <section className="bg-white py-20" aria-label="Solution tracks" id="solution-tracks">
      <div className="relative mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
        {TRACK_TABS.map((t) => (
          <span key={t.id} id={t.hash} className="block h-0 overflow-hidden scroll-mt-24" aria-hidden="true" />
        ))}
        {TRACK_TABS.map((t) => (
          <span key={`${t.id}-legacy`} id={t.id} className="block h-0 overflow-hidden scroll-mt-24" aria-hidden="true" />
        ))}

        <div className="mx-auto max-w-[760px] text-center">
          <p className="inline-flex items-center justify-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F7B73]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            <span className="inline-block h-[3px] w-5 rounded-full bg-[#0F7B73]" />
            Solution Tracks
            <span className="inline-block h-[3px] w-5 rounded-full bg-[#0F7B73]" />
          </p>
          <h2 className="mt-4 text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#12332F] md:text-[44px]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Four tracks. One connected <span className="text-[#0F7B73]">growth system.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[680px] text-[16px] leading-[1.75] text-[#5F6F6C]" style={{ fontFamily: 'Inter, sans-serif' }}>
            Pick the track that matches your priority. Each one is built to solve a real business problem with clear ownership and outcomes.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-[45%_55%] md:items-stretch md:gap-10 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-10">
          <div>
            <div
              className="hidden gap-1 md:flex md:h-full md:flex-col"
              role="tablist"
              aria-orientation="vertical"
              aria-label="Solution tracks"
              onKeyDown={onKeyDown}
            >
              {TRACK_TABS.map((tab, i) => {
                const isActive = i === active;
                const tabId = `track-tab-${tab.id}`;
                const panelId = `track-panel-${tab.id}`;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => { desktopTabRefs.current[i] = el; }}
                      id={tabId}
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={panelId}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => activate(i)}
                      className={`group relative flex min-w-0 flex-1 items-start gap-4 border-l-[3px] py-4 pl-6 pr-2 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7B73] focus-visible:ring-offset-2 ${
                        isActive ? 'border-[#0F7B73]' : 'border-transparent'
                      }`}
                    >
                      <span className="min-w-0 flex-1">
                        <span className={`block text-[10.5px] font-semibold uppercase tracking-[0.14em] ${isActive ? 'text-[#0F7B73]' : 'text-[#5F6F6C]'}`} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                          {tab.number} / {tab.short}
                        </span>
                        <span className={`mt-0.5 block text-[15px] font-semibold leading-[1.3] ${isActive ? 'text-[#0F7B73]' : 'text-[#12332F]/75 group-hover:text-[#12332F]'}`} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                          {tab.name}
                        </span>
                        <span className="mt-1.5 line-clamp-2 text-xs leading-5 text-[#5F6F6C]" style={{ fontFamily: 'Inter, sans-serif' }}>
                          {tab.description}
                        </span>
                      </span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-200 ${isActive ? 'text-[#0F7B73]' : 'text-[#5F6F6C] group-hover:translate-x-[2px] group-hover:text-[#0F7B73]'}`} aria-hidden="true">
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </button>
                  );
              })}
            </div>

            {/* Mobile pills */}
            <div className="md:hidden">
              <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [scroll-snap-type:x_mandatory]" role="tablist" aria-orientation="horizontal" aria-label="Solution tracks" onKeyDown={onKeyDown}>
                {TRACK_TABS.map((tab, i) => {
                  const isActive = i === active;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => { mobileTabRefs.current[i] = el; }}
                      id={`track-tab-m-${tab.id}`}
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`track-panel-m-${tab.id}`}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => activate(i)}
                      className={`shrink-0 [scroll-snap-align:start] rounded-full px-4 py-2.5 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7B73] focus-visible:ring-offset-2 ${
                        isActive ? 'bg-[#0F7B73] text-white' : 'bg-[#EEF2F1] text-[#3d4a47]'
                      }`}
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      {tab.short}
                    </button>
                  );
                })}
              </div>
              <div className="mt-6" id={`track-panel-m-${TRACK_TABS[active].id}`} role="tabpanel" aria-labelledby={`track-tab-m-${TRACK_TABS[active].id}`}>
                <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0f6e56]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{TRACK_TABS[active].number} / {TRACK_TABS[active].short}</p>
                <h3 className="mt-2 text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#0d2b26]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {TRACK_TABS[active].name}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#5F6F6C]" style={{ fontFamily: 'Inter, sans-serif' }}>{TRACK_TABS[active].description}</p>
              </div>
            </div>
          </div>

          <div className="relative min-h-[720px] overflow-hidden rounded-[8px] md:h-[520px] md:min-h-0 lg:h-[560px]">
            {TRACK_TABS.map((tab, i) => {
              const isActive = i === active;
              const wasPrev = i === prev;
              return (
                <div
                  key={tab.id}
                  role="tabpanel"
                  aria-labelledby={mobile ? `track-tab-m-${tab.id}` : `track-tab-${tab.id}`}
                  className={`absolute inset-0 transition-opacity duration-300 ease-out motion-reduce:transition-none ${
                    isActive ? 'opacity-100' : 'pointer-events-none opacity-0'
                  }`}
                  style={{ visibility: isActive || wasPrev ? 'visible' : 'hidden', zIndex: isActive ? 2 : 1 }}
                  aria-hidden={!isActive}
                  hidden={!isActive && !wasPrev}
                >
                  <TrackVisualPanel tab={tab} active={isActive} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}


const TRACKS_BANNER_IMAGE = `${import.meta.env.BASE_URL}images/annie-spratt-QckxruozjRg-unsplash.jpg`;
// Drop the real "three business people looking at a laptop" photo at public/images/tracks-banner.jpg and update TRACKS_BANNER_IMAGE above.

function InsightsSection({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return (
    <section className="bg-[#EEECE7] py-16 lg:py-20" aria-labelledby="solutions-insights-heading">
      <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
        <div className="max-w-[760px]">
          <p
            className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F7B73]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <span className="inline-block h-[3px] w-5 rounded-full bg-[#0F7B73]" />
            Insights &amp; Ideas
          </p>
          <h2
            id="solutions-insights-heading"
            className="mt-4 text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#12332F] md:text-[44px]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Ideas to help your business move forward.
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8 lg:mt-14 lg:gap-10">
          {blogPosts.slice(0, 2).map((post, index) => {
            const imageByCategory = {
              'AI & Automation': `${import.meta.env.BASE_URL}images/capability-ai.jpg`,
              'Tech & Engineering': `${import.meta.env.BASE_URL}images/capability-engineering.jpg`,
              'Digital Growth': `${import.meta.env.BASE_URL}images/capability-growth.jpg`,
              'Strategy & Consulting': `${import.meta.env.BASE_URL}images/capability-strategy.jpg`,
            } as const;
            const image =
              index === 1
                ? `${import.meta.env.BASE_URL}images/insight-server-operations.png`
                : imageByCategory[post.category];

            return (
              <article key={post.id} className="group min-w-0 overflow-hidden rounded-[14px] border border-[#E6E5E1] bg-white p-4 shadow-[0_10px_28px_rgba(35,38,38,0.06)] sm:p-5">
                <div className="aspect-[2.15/1] overflow-hidden rounded-[8px] bg-[#E8E6E1]">
                  <img
                    src={image}
                    alt={
                      index === 1
                        ? 'Two IT professionals reviewing a laptop in a server room'
                        : 'Abstract artificial intelligence network illustration'
                    }
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                  />
                </div>
                <div className="px-1 pb-2 pt-7 sm:pt-8">
                  <h3
                    className="font-heading text-[25px] font-semibold leading-[1.32] tracking-[-0.5px] text-[#39382F] sm:text-[28px]"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {post.title}
                  </h3>
                  <p className="mt-3 line-clamp-2 max-w-[560px] text-[15px] leading-7 text-[#5F6F6C]" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {post.excerpt}
                  </p>
                  <p className="mt-2 text-sm text-[#9A9A94]" style={{ fontFamily: 'Inter, sans-serif' }}>{post.date}</p>
                  <button
                    type="button"
                    onClick={() => onNavigate('blog')}
                    className="mt-3 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#0F7B73] underline decoration-[#0F7B73]/40 underline-offset-4 transition-colors hover:text-[#0B615B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7B73] focus-visible:ring-offset-2"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    Read more
                    <Icon name="arrow" className="h-4 w-4 -rotate-45" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function BetterTogetherSection() {
  const tracks: Array<{
    number: string;
    title: string;
    description: string;
    icon: 'compass' | 'code' | 'spark' | 'chart';
    href: string;
  }> = [
    {
      number: '01',
      title: 'Strategy',
      description:
        'Define clear growth priorities, validate unit economics, and map a practical 90-day execution roadmap.',
      icon: 'compass',
      href: '#track-04',
    },
    {
      number: '02',
      title: 'Engineering',
      description:
        'Build scalable web platforms, APIs, and internal business systems engineered for speed and long-term reliability.',
      icon: 'code',
      href: '#track-01',
    },
    {
      number: '03',
      title: 'Automation',
      description:
        'Eliminate manual data entry and repetitive handoffs with audited AI workflows, copilots, and smart alerts.',
      icon: 'spark',
      href: '#track-02',
    },
    {
      number: '04',
      title: 'Growth',
      description:
        'Turn qualified traffic into measurable pipeline through technical SEO, conversion optimization, and CRM attribution.',
      icon: 'chart',
      href: '#track-03',
    },
  ];

  return (
    <section className="bg-white" aria-labelledby="better-together-heading">
      <div className="mx-auto w-full max-w-[1720px] px-6 pt-16 lg:px-[5.7vw]">
        <div className="mx-auto max-w-[720px] text-center">
          <p
            className="inline-flex items-center justify-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F7B73]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <span className="inline-block h-[3px] w-5 rounded-full bg-[#0F7B73]" />
            Better together
            <span className="inline-block h-[3px] w-5 rounded-full bg-[#0F7B73]" />
          </p>
          <h2
            id="better-together-heading"
            className="mt-4 text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#12332F] md:text-[44px]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            How the four tracks fit together
          </h2>
          <p
            className="mx-auto mt-4 max-w-[620px] text-[17px] leading-[1.7] text-[#5F6F6C]"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Start with any track and add others later. This is a common order.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-10 w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
        <div
          className="relative h-[220px] overflow-hidden rounded-[8px] bg-[linear-gradient(135deg,#d7dde2_0%,#eef1f3_45%,#cfd7dc_100%)] sm:h-[300px] lg:h-[380px]"
          aria-hidden="true"
        >
          <img
            src={TRACKS_BANNER_IMAGE}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-[center_20%]"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <div className="absolute inset-0 bg-black/[0.05]" />
        </div>
      </div>

      <div className="bg-[#F6F7F7]">
        <div className="mx-auto w-full max-w-[1720px] px-6 pb-20 lg:px-[5.7vw]">
          <ul className="mx-auto -mt-[60px] grid w-full max-w-[1280px] list-none grid-cols-1 gap-10 p-0 sm:-mt-[80px] sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 lg:-mt-[140px] lg:grid-cols-4 lg:gap-6">
            {tracks.map((track) => (
              <li key={track.number} className="relative flex min-w-0">
                <article className="group relative flex w-full flex-col rounded-[8px] border border-[#EEEEEE] bg-white px-6 pb-7 pt-12 text-center shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(0,0,0,0.12)] motion-reduce:transform-none motion-reduce:transition-none">
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-0 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-[#0F7B73] text-white shadow-[0_6px_14px_rgba(15,123,115,0.28)]"
                  >
                    <Icon name={track.icon} className="h-6 w-6" />
                  </span>

                  <h3
                    className="mt-4 text-[22px] font-bold leading-[1.2] text-[#1A1A1A]"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {track.title}
                  </h3>

                  <p
                    className="mt-3 text-[15px] leading-[1.65] text-[#666666]"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {track.description}
                  </p>

                  <a
                    href={track.href}
                    aria-label={`Explore ${track.title} track`}
                    onClick={(e) => {
                      if (track.href.startsWith('#')) {
                        e.preventDefault();
                        scrollToId(track.href.slice(1));
                      }
                    }}
                    className="mt-auto inline-flex items-center justify-center gap-2 self-center pt-6 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#0F7B73] transition-colors duration-200 hover:text-[#0B615B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7B73] focus-visible:ring-offset-2 motion-reduce:transition-none"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    <span>Explore track</span>
                    <Icon
                      name="arrow"
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-[3px] motion-reduce:transform-none motion-reduce:transition-none"
                    />
                  </a>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  const faqs: { question: string; answer: string }[] = [
    {
      question: 'Can I combine more than one track?',
      answer:
        "Yes. Most clients start with one track and add others as their needs grow. We'll scope a combined plan with you.",
    },
    {
      question: 'How long does a typical project take?',
      answer:
        'Typical projects run 6-12 weeks depending on scope, with a working first milestone in the first 2-3 weeks.',
    },
    {
      question: 'Who owns the code and models?',
      answer:
        'You do. All code, models and related assets created for your project are transferred to you at delivery.',
    },
    {
      question: 'Who will I work with?',
      answer:
        "You'll work with a dedicated project lead plus the engineers and specialists for your track, with a single point of contact throughout.",
    },
    {
      question: 'What do you need from us to get started?',
      answer:
        'A short discovery call and access to the right stakeholders is usually enough. We help clarify goals, constraints, and the best starting point from there.',
    },
  ];

  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="border-b border-[#E7E7E7] bg-white py-16 lg:py-20" aria-labelledby="solutions-faq-heading">
      <div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start lg:gap-12 xl:gap-16">
          <div className="max-w-[620px]">
            <p
              className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F7B73]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              <span className="inline-block h-[3px] w-5 rounded-full bg-[#0F7B73]" />
              FAQ
            </p>
            <h2
              id="solutions-faq-heading"
              className="mt-4 text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#12332F] md:text-[44px]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Frequently asked questions
            </h2>
            <p
              className="mt-4 max-w-[520px] text-[16px] leading-[1.7] text-[#5F6F6C]"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Explore answers to the most common questions from our trusted partners and clients.
            </p>
          </div>

          <div className="flex flex-col gap-[10px] lg:pt-[34px]" role="presentation">
            {faqs.map((item, i) => {
              const open = openIndex === i;
              const panelId = `solutions-faq-panel-${i}`;
              const buttonId = `solutions-faq-button-${i}`;
              return (
                <div
                  key={item.question}
                  className="border-b border-[#DCE6E3] last:border-b-0"
                >
                  <h3 className="m-0">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(open ? -1 : i)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7B73] focus-visible:ring-offset-2"
                    >
                      <span
                        className="pr-2 text-[17px] font-medium leading-[1.45] text-[#12332F]"
                        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                      >
                        {item.question}
                      </span>
                      <svg
                        viewBox="0 0 20 20"
                        fill="none"
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 text-[#5F6F6C] transition-transform duration-200 motion-reduce:transition-none ${
                          open ? 'rotate-180' : 'rotate-0'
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
                    style={{ gridTemplateRows: open ? '1fr' : '0fr', opacity: open ? 1 : 0 }}
                  >
                    <div className="overflow-hidden">
                      <p
                        className="max-w-[640px] pb-5 pr-10 text-[15px] leading-[1.7] text-[#5F6F6C]"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        {item.answer}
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
  );
}

export function SolutionsPage({ onNavigate, onBookCall }: PageProps) {
  const howStartRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const section = howStartRef.current;
    if (!section) return;
    section.classList.add('js');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      section.classList.add('is-in');
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add('is-in');
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(section);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="bg-[#FBF8F1] text-[#12332F]">
      {/* 2. Hero (Diagonal Split matching reference) */}
      <section className="relative isolate overflow-hidden bg-[#060B0A] text-white lg:min-h-[640px] lg:flex lg:items-center">
        {/* Right Side Full-Bleed Photo (desktop) */}
        <div className="relative h-[280px] w-full overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[56%]">
          <img
            src={`${import.meta.env.BASE_URL}images/annie-spratt-QckxruozjRg-unsplash.jpg`}
            alt="Senior B2B strategists and engineers collaborating"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060B0A]/45 via-transparent to-transparent lg:hidden" />
        </div>

        {/* Diagonal Teal Accent Stripe along the seam (desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 hidden bg-[#0B9E8E] lg:block"
          style={{ clipPath: 'polygon(52.5% 0, 56% 0, 68% 100%, 64.5% 100%)' }}
        />

        {/* Angled Dark Left Panel (desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 hidden bg-[#060B0A] lg:block"
          style={{ clipPath: 'polygon(0 0, 53.5% 0, 65.5% 100%, 0 100%)' }}
        />

        {/* Bottom-left & Top-right Geometric Teal Corner Accents */}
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
          <polygon points="92,-2 282,-2 282,152 252,152" fill="#060B0A" />
        </svg>

        {/* Left Content Container */}
        <div className="relative z-30 mx-auto w-full max-w-[1720px] px-6 py-14 lg:px-[5.7vw] lg:py-24">
          <div className="max-w-[640px]">
            <p className="mb-4 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2DD4BF]">
              <span className="inline-block h-[2px] w-5 rounded-full bg-[#2DD4BF]" />
              {solutionsHero.eyebrow}
            </p>

            <h1 className="font-heading text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[44px] lg:text-[48px]">
              {solutionsHero.title}
            </h1>

            <p className="mt-5 max-w-[490px] text-[15px] leading-[1.68] text-white/75">
              {solutionsHero.subtext}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                onClick={onBookCall}
                className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#0B9E8E] px-6 py-3 text-[14px] font-semibold text-white shadow-[0_8px_22px_rgba(11,158,142,0.3)] transition hover:bg-[#0D897B]"
              >
                <span>{solutionsHero.primaryCta}</span>
              </button>
              <button
                onClick={() => scrollToId('track-01')}
                className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-white/85 bg-transparent px-5 py-3 text-[14px] font-medium text-white transition hover:border-white hover:bg-white/10"
              >
                <span>{solutionsHero.secondaryCta}</span>
                <Icon name="arrow" className="h-4 w-4" />
              </button>
            </div>

            {/* 3 Hero Keypoints */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
              {[
                { icon: 'compass' as const, title: 'Four Focused Tracks', sub: 'Engineering, AI, growth & strategy' },
                { icon: 'check-circle' as const, title: 'Clear Deliverables', sub: 'Defined scope & milestones' },
                { icon: 'zap' as const, title: 'Flexible Start Options', sub: 'Audit, fixed scope or team' },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-2.5 min-w-0">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-[#2DD4BF]/30 bg-[#0B9E8E]/20 text-[#2DD4BF]">
                    <Icon name={item.icon} className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13px] font-semibold leading-[1.25] text-white">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-[11.5px] leading-[1.4] text-white/65">
                      {item.sub}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* 3. Outcomes */}
      <OutcomesSection />

      {/* 4. Tracks (tabbed) */}
      <TrackTabsSection />

      {/* 11. Better together */}
      <BetterTogetherSection />

      {/* 12. How to start */}
      <section className="how-start" id="how-to-start" aria-labelledby="how-start-title" ref={howStartRef}>
        <div className="how-start__inner">
          <div className="how-start__left">
            <h2 id="how-start-title" data-reveal style={{ ['--i' as string]: 0 }}>Three ways to begin with any track.</h2>
            <p className="how-start__lead" data-reveal style={{ ['--i' as string]: 1 }}>Start small with an audit, commit to a defined build, or bring in a team for the long run. The same entry points work for engineering, AI and growth.</p>
            <div className="how-start__badges" data-reveal style={{ ['--i' as string]: 2 }}>
              <div className="badge" aria-hidden="true">
                <svg viewBox="0 0 84 84"><circle className="b-edge" cx="42" cy="42" r="41" /><circle className="b-dots" cx="42" cy="42" r="33" /></svg>
                <span>14-day<br />audit</span>
              </div>
              <div className="badge" aria-hidden="true">
                <svg viewBox="0 0 84 84"><circle className="b-edge" cx="42" cy="42" r="41" /><circle className="b-dots" cx="42" cy="42" r="33" /></svg>
                <span>Fixed<br />scope</span>
              </div>
              <div className="badge" aria-hidden="true">
                <svg viewBox="0 0 84 84"><circle className="b-edge" cx="42" cy="42" r="41" /><circle className="b-dots" cx="42" cy="42" r="33" /></svg>
                <span>Dedicated<br />team</span>
              </div>
              <button type="button" className="how-start__link" onClick={onBookCall}>Talk to us about your track â†’</button>
            </div>
          </div>
          <ul className="how-start__list">
            <li className="how-start__item" data-reveal style={{ ['--i' as string]: 1 }}>
              <h3>14-day audit and scoping.</h3>
              <p>Clarify tech, funnels or MVPs before committing to a full budget.</p>
            </li>
            <li className="how-start__item" data-reveal style={{ ['--i' as string]: 2 }}>
              <h3>Fixed-scope build.</h3>
              <p>Milestone-driven delivery with clear timelines and a dedicated PM.</p>
            </li>
            <li className="how-start__item" data-reveal style={{ ['--i' as string]: 3 }}>
              <h3>Dedicated team or retainer.</h3>
              <p>Ongoing engineering, AI or growth execution aligned with your team.</p>
            </li>
          </ul>
        </div>
      </section>

      {/* 13. Insights */}
      <InsightsSection onNavigate={onNavigate} />

      {/* 14. FAQ */}
      <FaqSection />

      {/* 14. Final CTA */}
      <section className="relative isolate scroll-mt-24 overflow-hidden border-t border-white/10 bg-[#303635] py-20 text-white lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-72 -left-60 -z-10 h-[700px] w-[700px] rounded-full border-[70px] border-white/5 before:absolute before:inset-10 before:rounded-full before:border before:border-white/10" />

        <div className="mx-auto grid w-full max-w-[1720px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1fr_0.85fr] lg:gap-24 lg:px-[5.7vw]">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#CFEDEA]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>NEXT STEP</p>
            <h2 className="mt-5 max-w-[620px] font-['Space_Grotesk'] text-[34px] font-semibold leading-[1.16] tracking-[-0.02em] text-white md:text-[42px]">
              Need help picking <span className="text-[#7ed9cb]">the right</span> solution?
            </h2>
            <p className="mt-6 max-w-[520px] text-[17px] leading-8 text-white/75">
              Tell us your current stack, goals and priorities. You leave the conversation knowing which track to start with.
            </p>

            <div className="mt-10 flex items-center gap-3 border-t border-[#c9b99e] pt-6">
              <span className="flex h-5 w-5 items-center justify-center text-[#7ed9cb]" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5"><circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5"/><path d="M3 12h18M12 4c2.5 2.2 4 4.9 4 8s-1.5 5.8-4 8c-2.5-2.2-4-4.9-4-8s1.5-5.8 4-8Z" stroke="currentColor" strokeWidth="1.5"/></svg>
              </span>
              <p className="text-xs leading-5 text-white/70">
                Built for businesses that think beyond borders.
                <br />
                <span className="font-medium text-white">Global perspective. Hands-on partnership.</span>
              </p>
            </div>
          </div>

          <form className="min-w-0 scroll-mt-28 rounded-[10px] border border-[#e2cfb1] bg-[#FAF7F2] p-6 shadow-[0_16px_40px_-20px_#61482530] md:p-8" onSubmit={(e) => { e.preventDefault(); onBookCall(); }}>
            <p className="text-xs font-semibold tracking-widest text-[#096D65]">LET&apos;S FIND YOUR NEXT MOVE</p>
            <h3 className="mt-3 font-['Space_Grotesk'] text-2xl font-semibold tracking-[-0.02em] text-[#232626]">Book a Strategy and Audit Call</h3>
            <p className="mt-3 text-sm text-[#5D6765]">A focused conversation. No obligation.</p>

            <div className="mt-7 grid gap-4">
              <label className="block text-sm font-medium text-[#232626]">
                Your name
                <input type="text" name="name" placeholder="Alex Morgan" className="mt-2 w-full rounded-[5px] border border-[#dfd3be] bg-white px-4 py-3 text-sm text-[#232626] outline-none transition-[border-color,box-shadow] placeholder:text-[#a5a09a] focus:border-[#096D65] focus:ring-2 focus:ring-[#096D65]/10" />
              </label>
              <label className="block text-sm font-medium text-[#232626]">
                Work email
                <input type="email" name="email" placeholder="alex@company.com" className="mt-2 w-full rounded-[5px] border border-[#dfd3be] bg-white px-4 py-3 text-sm text-[#232626] outline-none transition-[border-color,box-shadow] placeholder:text-[#a5a09a] focus:border-[#096D65] focus:ring-2 focus:ring-[#096D65]/10" />
              </label>
              <label className="block text-sm font-medium text-[#232626]">
                Your biggest priority
                <select name="priority" className="mt-2 w-full rounded-[5px] border border-[#dfd3be] bg-white px-4 py-3 text-sm text-[#232626] outline-none transition-[border-color,box-shadow] focus:border-[#096D65] focus:ring-2 focus:ring-[#096D65]/10">
                  <option>Engineering & modern platforms</option>
                  <option>AI automation & workflows</option>
                  <option>Digital growth & conversion</option>
                  <option>Strategy & consulting</option>
                  <option>Not sure yet</option>
                </select>
              </label>
              <button type="submit" className="mt-1 inline-flex min-h-12 w-full items-center justify-center rounded-[8px] bg-[#008080] px-8 py-3 text-[16px] font-medium text-white shadow-[0_10px_24px_rgba(0,128,128,0.2)] transition-[background-color,box-shadow] duration-300 hover:bg-[#006a6a] hover:shadow-[0_14px_30px_rgba(0,128,128,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#096D65] focus-visible:ring-offset-2">
                Book a strategy call
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
