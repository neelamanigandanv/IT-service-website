import { useEffect, useRef, useState } from 'react';
import { Icon } from '../components/icons';
import { PageId, BlogPost } from '../types';
import { blogPosts } from '../data/content';

interface PageProps {
  onNavigate: (page: PageId) => void;
  onBookCall: () => void;
}

const PAGE_TITLE = 'Engineering & Growth Insights | Nexora';
const PAGE_DESCRIPTION =
  'Field notes, architecture teardowns, and empirical benchmarks from the engineers and growth leads delivering production systems.';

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

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

function ArticleCard({ post, onOpen }: { post: BlogPost; onOpen: (post: BlogPost) => void }) {
  return (
    <article>
      <button
        onClick={() => onOpen(post)}
        className="group block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008080] focus-visible:ring-offset-4"
        aria-label={`Learn more: ${post.title}`}
      >
        <div className="overflow-hidden rounded-[8px] bg-[#F3F6F7]">
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover transition-transform duration-300 ease-out motion-reduce:transition-none group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
          />
        </div>
        <h3 className="mt-5 line-clamp-2 font-['Space_Grotesk'] text-[20px] font-semibold leading-[1.35] tracking-[-0.01em] text-[#0F2233]">
          {post.title}
        </h3>
        <p className="mt-3 line-clamp-2 text-[14px] leading-7 text-[#6B7280]">{post.excerpt}</p>
        <div className="mt-5 flex items-center">
          <span className="text-[13px] font-medium text-[#0F2233]">Learn more</span>
          <span className="ml-6 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#008080] text-white transition-transform duration-200 ease-out motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:transform-none">
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
              <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </button>
    </article>
  );
}

export function BlogPage({ onNavigate, onBookCall }: PageProps) {
  usePageMeta(PAGE_TITLE, PAGE_DESCRIPTION);
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const slides = blogPosts.slice(0, 3);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (reduceMotion || paused || activeArticle) return;
    const id = window.setInterval(() => {
      setActiveSlide((s) => (s + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [reduceMotion, paused, activeArticle, slides.length]);

  const goTo = (index: number) => setActiveSlide((index + slides.length) % slides.length);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(activeSlide + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(activeSlide - 1); }
  };

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current == null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 40) goTo(activeSlide + (delta < 0 ? 1 : -1));
    touchStartX.current = null;
  };

  return (
    <div className="bg-white text-[#0F2233]">
      <section className="mx-auto max-w-[1200px] px-6 pb-0 pt-20 sm:pt-24">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <div>
            <p className="font-['IBM_Plex_Mono'] text-[11px] font-medium uppercase tracking-[0.12em] text-[#008080]">NEXORA INSIGHTS &amp; ENGINEERING MEMOS</p>
            <h1 className="mt-5 font-['Space_Grotesk'] text-[34px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#0F2233] sm:text-[44px] lg:text-[52px]">
              <span className="block">Engineering &amp; Growth</span>
              <span className="block">Insights</span>
            </h1>
          </div>
          <div className="lg:pt-10">
            <p className="max-w-[520px] text-[15px] leading-8 text-[#6B7280]">
              Field notes, architecture teardowns, and empirical benchmarks straight from the engineers and growth leads delivering production systems.
            </p>
            <button
              onClick={() => scrollToId('article-grid')}
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#008080] underline decoration-[#008080]/30 underline-offset-4 transition-colors hover:decoration-[#008080] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008080] focus-visible:ring-offset-2"
            >
              Learn More <span aria-hidden="true">?</span>
            </button>
          </div>
        </div>

        <div className="mt-10" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false); }}>
          <div
            className="relative overflow-hidden rounded-[16px] bg-[#F3F6F7] outline-none focus-visible:ring-2 focus-visible:ring-[#008080] focus-visible:ring-offset-4"
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured articles"
            tabIndex={0}
            onKeyDown={onKeyDown}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div className="relative aspect-[4/3] sm:aspect-[2.25/1]">
              {slides.map((post, index) => (
                <button
                  key={post.id}
                  onClick={() => setActiveArticle(post)}
                  aria-label={post.title}
                  aria-hidden={index !== activeSlide}
                  tabIndex={index === activeSlide ? 0 : -1}
                  className={`absolute inset-0 transition-opacity duration-700 ease-out motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#008080] ${index === activeSlide ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
                >
                  <img src={post.image} alt={post.title} className="h-full w-full object-cover" draggable={false} />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 flex items-center justify-center gap-3" aria-label="Slide navigation">
            {slides.map((post, index) => (
              <button
                key={post.id}
                aria-label={`Go to slide ${index + 1}: ${post.title}`}
                aria-pressed={index === activeSlide}
                onClick={() => goTo(index)}
                className={`h-[14px] w-[14px] rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008080] focus-visible:ring-offset-2 ${index === activeSlide ? 'bg-[#008080]' : 'bg-[#D1D5DB] hover:bg-[#9CA3AF]'}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="article-grid" className="mx-auto max-w-[1200px] scroll-mt-24 px-6 pb-[100px] pt-20 sm:pt-[90px]">
        <div>
          <h2 className="font-['Space_Grotesk'] text-[38px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#0F2233] sm:text-[46px]">Our Trending Articles</h2>
          <p className="mt-5 max-w-[1000px] text-[15px] leading-8 text-[#6B7280]">
            Practical thinking on AI automation, platform engineering, digital growth and technical strategy, written by the teams doing the work.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <ArticleCard key={post.id} post={post} onOpen={setActiveArticle} />
          ))}
        </div>
      </section>

      {activeArticle && (
        <div role="dialog" aria-modal="true" aria-label={activeArticle.title} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-2xl md:p-10">
            <button onClick={() => setActiveArticle(null)} aria-label="Close article" className="absolute right-6 top-6 text-[#6B7280] hover:text-[#0F2233] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008080]">
              <Icon name="close" className="h-6 w-6" />
            </button>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[#008080]/10 px-3 py-1 text-xs font-semibold text-[#008080]">{activeArticle.category}</span>
              <span className="text-xs text-[#6B7280]">? {activeArticle.readTime}</span>
              <span className="text-xs text-[#6B7280]">? {activeArticle.date}</span>
            </div>
            <h2 className="mt-4 font-['Space_Grotesk'] text-3xl font-semibold tracking-[-0.02em] text-[#0F2233] md:text-4xl">{activeArticle.title}</h2>
            <div className="mt-6 flex items-center gap-3 border-y border-[#E5E7EB] py-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0F2233] text-xs font-bold text-white">{activeArticle.author.avatar}</span>
              <div>
                <p className="text-xs font-semibold text-[#0F2233]">{activeArticle.author.name}</p>
                <p className="text-[11px] text-[#6B7280]">{activeArticle.author.role}</p>
              </div>
            </div>
            <div className="mt-8 space-y-5 text-sm leading-relaxed text-[#374151]">
              {activeArticle.content.map((p, idx) => (<p key={idx}>{p}</p>))}
            </div>
            <div className="mt-8 rounded-2xl border border-[#DCEFEA] bg-[#F4FAF9] p-6">
              <h4 className="font-['Space_Grotesk'] text-base font-semibold text-[#0F2233]">Strategic Summary:</h4>
              <ul className="mt-3 space-y-2">
                {activeArticle.takeaways.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs font-medium text-[#0F2233]">
                    <Icon name="check" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#008080]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#E5E7EB] pt-6">
              <button onClick={() => setActiveArticle(null)} className="text-xs font-semibold text-[#6B7280] hover:text-[#0F2233] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008080]">Back to all articles</button>
              <button onClick={() => { setActiveArticle(null); onBookCall(); }} className="rounded-xl bg-[#008080] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#006969] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008080] focus-visible:ring-offset-2">Discuss This Architecture With Our Team</button>
            </div>
          </div>
        </div>
      )}

      <section className="bg-sand py-16 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <h3 className="font-heading text-3xl font-bold text-ink">
            Want to apply these insights to your systems?
          </h3>
          <p className="mt-3 text-sm text-muted">
            Book a strategy discussion with the authors and architects of our engineering memos.
          </p>
          <button
            onClick={onBookCall}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#006969]"
          >
            Schedule Discussion Call
            <Icon name="arrow" className="h-4 w-4 -rotate-45" />
          </button>
        </div>
      </section>
    </div>
  );
}
