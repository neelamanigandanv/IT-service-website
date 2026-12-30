import { useEffect, useMemo, useState } from 'react';
import { Icon } from '../components/icons';
import { PageId, BlogPost } from '../types';
import { getAllPosts, getPostBySlug, getRelatedPosts, formatPostDate } from '../data/blogPosts';

interface PageProps {
  slug?: string | null;
  onNavigate: (page: PageId, slug?: string) => void;
  onBookCall: () => void;
}

const SUBSCRIBE_ENDPOINT = (import.meta.env.VITE_SUBSCRIBE_ENDPOINT as string | undefined)?.trim() || '';
const CATEGORY_NOTES: Partial<Record<BlogPost['category'], string>> = {
  'Business Growth & Consulting': 'We help companies find the bottlenecks holding back growth and build practical plans to remove them.',
  'Tech & Engineering': 'We design and build reliable digital platforms that scale with your business.',
  'AI Automation & Intelligent Solutions': 'We build secure AI systems that work with your real business data and workflows.',
  'Digital Growth & Experience': 'We connect product, marketing, and experience design to turn attention into measurable growth.',
};

const SITE = 'Nexora';
const CATEGORIES = ['All', 'Business Growth & Consulting', 'Tech & Engineering', 'AI Automation & Intelligent Solutions', 'Digital Growth & Experience'] as const;

function usePageMeta(opts: { title: string; description: string; canonical?: string; type?: string; image?: string; jsonLd?: object | null }) {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = opts.title;
    const setMeta = (attr: 'name' | 'property', key: string, value: string) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      const created = !el;
      if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
      const prev = el.content;
      el.content = value;
      return { el, created, prev };
    };
    const desc = setMeta('name', 'description', opts.description);
    const ogTitle = setMeta('property', 'og:title', opts.title);
    const ogDesc = setMeta('property', 'og:description', opts.description);
    const ogType = setMeta('property', 'og:type', opts.type || 'website');
    const ogUrl = setMeta('property', 'og:url', opts.canonical || window.location.href);
    const ogImage = setMeta('property', 'og:image', opts.image || '');
    const twCard = setMeta('name', 'twitter:card', opts.image ? 'summary_large_image' : 'summary');
    const twTitle = setMeta('name', 'twitter:title', opts.title);
    const twDesc = setMeta('name', 'twitter:description', opts.description);
    let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    const linkCreated = !link;
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
    const prevHref = link.href;
    link.href = opts.canonical || window.location.href;
    let ld: HTMLScriptElement | null = null;
    if (opts.jsonLd) {
      ld = document.createElement('script');
      ld.type = 'application/ld+json';
      ld.text = JSON.stringify(opts.jsonLd);
      document.head.appendChild(ld);
    }
    return () => {
      document.title = prevTitle;
      const restore = (r: { el: HTMLMetaElement; created: boolean; prev: string }) => { if (r.created) r.el.remove(); else r.el.content = r.prev; };
      [desc, ogTitle, ogDesc, ogType, ogUrl, ogImage, twCard, twTitle, twDesc].forEach(restore);
      if (link) { if (linkCreated) link.remove(); else link.href = prevHref; }
      if (ld) ld.remove();
    };
  }, [opts.title, opts.description, opts.canonical, opts.type, opts.image, opts.jsonLd]);
}

function BlogImage({ src, alt, className, eager }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [broken, setBroken] = useState(false);
  if (broken) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-[#173b38] via-[#1f5a56] to-[#008080] p-6 text-center ${className || ''}`} role="img" aria-label={alt}>
        <div>
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white/90"><Icon name="pencil" className="h-5 w-5" /></div>
          <p className="font-['Space_Grotesk'] text-sm font-semibold text-white/95 sm:text-base">{alt}</p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-white/70">Nexora Insights</p>
        </div>
      </div>
    );
  }
  return <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setBroken(true)} className={className} />;
}

function ArticleCard({ post, onOpen }: { post: BlogPost; onOpen: (slug: string) => void }) {
  return (
    <article>
      <button onClick={() => onOpen(post.slug)} className="group block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008080] focus-visible:ring-offset-4" aria-label={`Read more: ${post.title}`}>
        <div className="overflow-hidden rounded-[8px] bg-[#F3F6F7]">
          <BlogImage src={post.image} alt={post.imageAlt} className="aspect-[4/3] w-full object-cover transition-transform duration-300 ease-out motion-reduce:transition-none group-hover:scale-[1.04] motion-reduce:group-hover:scale-100" />
        </div>
        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#008080]">{post.category}</p>
        <h3 className="mt-2 line-clamp-2 font-['Space_Grotesk'] text-[20px] font-semibold leading-[1.35] tracking-[-0.01em] text-[#0F2233]">{post.title}</h3>
        <p className="mt-3 line-clamp-2 text-[14px] leading-7 text-[#6B7280]">{post.excerpt}</p>
        <div className="mt-5 flex items-center">
          <span className="text-[13px] font-medium text-[#0F2233]">Read more</span>
          <span className="ml-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#008080] text-white transition-transform duration-200 ease-out motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:transform-none">
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </div>
      </button>
    </article>
  );
}

function ReadingProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => { const h = document.documentElement; const max = h.scrollHeight - h.clientHeight; setPct(max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <div aria-hidden="true" className="fixed left-0 top-0 z-[60] h-[2px] bg-[#0f3d39]" style={{ width: `${pct}%`, transition: 'width 80ms linear' }} />;
}

function ShareRow({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== 'undefined' ? window.location.href : '';
  const enc = encodeURIComponent;
  const items = [
    { label: 'Share on LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`, text: 'LinkedIn' },
    { label: 'Share on X', href: `https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}`, text: 'X' },
    { label: 'Share by email', href: `mailto:?subject=${enc(title)}&body=${enc(`${title}\n\n${url}`)}`, text: 'Email' },
  ];
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); }
    catch { const t = document.createElement('textarea'); t.value = url; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
    setCopied(true); window.setTimeout(() => setCopied(false), 1800);
  };
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px]">
      <span className="mr-1 text-[#344a46]">Share article:</span>
      {items.map((it) => (
        <a key={it.text} href={it.href} target={it.text === 'Email' ? undefined : '_blank'} rel={it.text === 'Email' ? undefined : 'noopener noreferrer'} aria-label={it.label} className="rounded-sm px-2 py-2 font-semibold text-[#10302D] underline-offset-4 transition-colors hover:text-[#027A7A] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3B38] focus-visible:ring-offset-2">
          {it.text}
        </a>
      ))}
      <button type="button" onClick={copy} aria-label="Copy article link" className="rounded-sm px-2 py-2 font-semibold text-[#10302D] underline-offset-4 transition-colors hover:text-[#027A7A] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3B38] focus-visible:ring-offset-2">
        {copied ? 'Copied' : 'Copy link'}
      </button>
      <span className="sr-only" aria-live="polite">{copied ? 'Link copied to clipboard' : ''}</span>
    </div>
  );
}

function SubscribeCard() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus('error');
      setMessage('Enter a valid email address.');
      return;
    }
    if (!SUBSCRIBE_ENDPOINT) {
      setStatus('error');
      setMessage('Subscription is not configured yet. Please contact Nexora to subscribe.');
      return;
    }
    setStatus('loading');
    setMessage('');
    try {
      const res = await fetch(SUBSCRIBE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email: value, source: 'blog-detail' }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      setMessage('Thanks for subscribing.');
      setEmail('');
    } catch {
      setStatus('error');
      setMessage('Could not subscribe right now. Please try again later.');
    }
  };

  return (
    <div className="rounded-[16px] bg-[#F3EDDD] p-7 text-[#10302D]">
      <h2 className="font-['Space_Grotesk'] text-[21px] font-semibold leading-[1.3]">Subscribe to Nexora Insights</h2>
      <p className="mt-3 text-[14px] leading-[1.7] text-[#52645F]">Practical articles on growth, tech and AI. No spam.</p>
      <form className="mt-4 flex flex-col gap-3" onSubmit={onSubmit} noValidate>
        <label className="block">
          <span className="sr-only">Email address</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => { setEmail(e.target.value); if (status !== 'idle') { setStatus('idle'); setMessage(''); } }}
            aria-invalid={status === 'error'}
            aria-describedby="subscribe-status"
            className="w-full rounded-[8px] border border-[#C8D4CF] bg-white px-4 py-3.5 text-[15px] text-[#10302D] outline-none transition placeholder:text-[#7A8683] focus:border-[#027A7A] focus:ring-2 focus:ring-[#027A7A]/15"
          />
        </label>
        <button type="submit" disabled={status === 'loading'} className="rounded-[8px] bg-[#10302D] px-5 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#0b2422] disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10302D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3EDDD]">
          {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
        </button>
        <p id="subscribe-status" className={`min-h-[1.25rem] text-[13px] leading-5 ${status === 'success' ? 'text-[#0f6a63]' : status === 'error' ? 'text-[#a23a2f]' : 'text-transparent'}`} aria-live="polite">
          {message || 'Status'}
        </p>
      </form>
    </div>
  );
}

function PostBody({ post, onBookCall }: { post: BlogPost; onBookCall: () => void }) {
  const talkLabel = post.talkLinkLabel?.trim();
  return (
    <div>
      <p className="text-[17px] leading-[1.75] text-[#1F2A2E]">{post.intro}</p>
      {post.sections.map((section) => (
        <section key={section.id} id={section.id} className="mt-8 scroll-mt-24">
          <h2 className="font-['Space_Grotesk'] text-[34px] font-medium leading-[1.2] tracking-[-0.01em] text-[#10302D]">{section.heading}</h2>
          <div className="mt-5 space-y-5">
            {section.blocks.map((block, i) => {
              if (block.type === 'p') return <p key={i} className="text-[17px] leading-[1.75] text-[#1F2A2E]">{block.text}</p>;
              if (block.type === 'ul') return <ul key={i} className="list-disc space-y-2 pl-[22px] text-[17px] leading-[1.75] text-[#1F2A2E]">{block.items.map((it, j) => <li key={j}>{it}</li>)}</ul>;
              if (block.type === 'ol') return <ol key={i} className="list-decimal space-y-2.5 pl-[22px] text-[17px] leading-[1.75] text-[#1F2A2E]">{block.items.map((it, j) => <li key={j}>{it}</li>)}</ol>;
              if (block.type === 'images') return (
                <div key={i} className="my-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {block.items.slice(0, 2).map((img, j) => (
                    <figure key={j} className="overflow-hidden rounded-[12px] bg-[#F3F6F7]">
                      <BlogImage src={img.src} alt={img.alt} className="aspect-[4/3] w-full object-cover" />
                    </figure>
                  ))}
                </div>
              );
              if (block.type === 'table') return (
                <div key={i} className="overflow-x-auto rounded-[12px] border border-[#D6E2DE] bg-white">
                  <table className="min-w-full border-collapse text-left text-[15px]">
                    <thead className="bg-[#F5F3EC]"><tr>{block.headers.map((h, j) => <th key={j} className="border-b border-[#D6E2DE] px-4 py-3 font-semibold text-[#10302D]">{h}</th>)}</tr></thead>
                    <tbody>{block.rows.map((row, r) => <tr key={r} className="even:bg-[#FBFAF7]">{row.map((cell, c) => <td key={c} className="border-b border-[#E7ECEA] px-4 py-3 align-top text-[#344a46]">{cell}</td>)}</tr>)}</tbody>
                  </table>
                </div>
              );
              return null;
            })}
          </div>
        </section>
      ))}
      {talkLabel && (
        <div className="mt-8 border-t border-[#CBD6D2] pt-7">
          <button type="button" onClick={onBookCall} className="rounded-sm text-left text-[17px] font-semibold text-[#10302D] underline underline-offset-4 transition-colors hover:text-[#027A7A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3B38] focus-visible:ring-offset-2">
            {talkLabel}
          </button>
        </div>
      )}
    </div>
  );
}

function BlogListing({ onOpen, onBookCall }: { onOpen: (slug: string) => void; onBookCall: () => void }) {
  const posts = getAllPosts();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const featured = posts[0];
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const matchCat = category === 'All' || p.category === category;
      const hay = `${p.title} ${p.excerpt} ${p.category} ${p.intro}`.toLowerCase();
      return matchCat && (!q || hay.includes(q));
    });
  }, [posts, query, category]);
  usePageMeta({ title: `Engineering & Growth Insights | ${SITE}`, description: 'Practical articles on business growth, engineering, AI automation and digital marketing from the Nexora team.', canonical: `${window.location.origin}/blog`, type: 'website', image: featured ? `${window.location.origin}${featured.image}` : undefined });
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'auto' }); }, []);
  return (
    <div className="bg-[#f7f6f2] text-[#0F2233]">
      <section aria-label="Blog hero" className="relative isolate overflow-hidden bg-[#06241F] px-6 pb-14 pt-[108px] text-white sm:pb-16 sm:pt-[118px] lg:pb-20 lg:pt-[128px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_75%_65%_at_18%_28%,rgba(22,86,72,0.55)_0%,rgba(6,36,31,0)_70%),linear-gradient(125deg,#0C312A_0%,#082620_48%,#051A17_100%)]"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[52%] overflow-hidden lg:block"
          style={{
            WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.4) 22%, #000 56%)',
            maskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.4) 22%, #000 56%)',
          }}
        >
          <img
            src={`${import.meta.env.BASE_URL}images/capability-growth.jpg`}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center opacity-50"
          />
        </div>
        <div className="relative mx-auto w-full max-w-[1720px] lg:px-[5.7vw]">
          <div className="max-w-[700px]">
            <p className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-sand">
              <span aria-hidden="true" className="inline-block h-[2px] w-6 rounded-full bg-sand" />
              OUR BLOG
            </p>
            <h1 className="mt-5 font-heading text-[38px] font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-[50px] lg:text-[60px]">
              Ideas for{' '}
              <span
                className="font-normal italic tracking-[-0.01em] text-[#F7EAD2]"
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
              >
                Growing Businesses
              </span>
            </h1>
            <p className="mt-5 max-w-[580px] text-[16px] leading-[1.7] text-[#C5DBD6] sm:text-[17px]">
              Practical insights on growth, technology and consulting to help your team plan smarter and build better.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#e5e2d9] bg-[#f7f6f2]">
        <div className="mx-auto flex w-full max-w-[1720px] flex-col gap-4 px-6 py-6 lg:flex-row lg:items-center lg:justify-between lg:px-[5.7vw]">
          <div className="flex flex-wrap items-center gap-2.5" role="tablist" aria-label="Filter by category">
            {CATEGORIES.map((c) => {
              const isActive = category === c;
              return (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCategory(c)}
                  className={`rounded-full px-5 py-2.5 text-[13px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f3d39] focus-visible:ring-offset-2 motion-reduce:transition-none ${
                    isActive
                      ? 'bg-[#0f3d39] text-white shadow-[0_6px_16px_rgba(15,61,57,0.18)]'
                      : 'border border-[#dce4e0] bg-white text-[#4f615e] hover:border-[#0f3d39]/40 hover:text-[#102a28]'
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
          <label className="w-full lg:max-w-[300px]">
            <span className="sr-only">Search articles</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full rounded-full border border-[#dce4e0] bg-white px-5 py-2.5 text-[13px] text-[#0F2233] placeholder:text-[#7c8c89] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f3d39]"
            />
          </label>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw] pb-0 pt-14 sm:pt-16">
        {featured && (
          <button onClick={() => onOpen(featured.slug)} className="group block w-full overflow-hidden rounded-[16px] bg-[#F3F6F7] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008080] focus-visible:ring-offset-4" aria-label={`Read featured article: ${featured.title}`}>
            <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
              <div className="aspect-[16/10] overflow-hidden lg:aspect-auto"><BlogImage src={`${import.meta.env.BASE_URL}images/Glass%20Funnel%20Operational%20Bottleneck.png`} alt="Glass funnel operational bottleneck illustration" eager className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" /></div>
              <div className="flex flex-col justify-center p-7 sm:p-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#008080]">Featured ? {featured.category}</p>
                <h2 className="mt-4 font-['Space_Grotesk'] text-[28px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#0F2233] sm:text-[36px]">{featured.title}</h2>
                <p className="mt-4 max-w-[520px] text-[15px] leading-7 text-[#6B7280]">{featured.excerpt}</p>
                <p className="mt-5 text-[13px] text-[#6B7280]">{formatPostDate(featured.date)} ? {featured.readTime}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#008080]">Read article <Icon name="arrow" className="h-4 w-4 -rotate-45" /></span>
              </div>
            </div>
          </button>
        )}
      </section>
      <section id="article-grid" className="mx-auto w-full max-w-[1720px] scroll-mt-24 px-6 lg:px-[5.7vw] pb-[100px] pt-14 sm:pt-16">
        <div><h2 className="font-['Space_Grotesk'] text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#0F2233] sm:text-[42px]">All articles</h2></div>
        {filtered.length === 0 ? <p className="mt-10 rounded-2xl border border-[#E5E7EB] bg-white p-8 text-sm text-[#6B7280]">No articles match your search. Try a different keyword or category.</p> : <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">{filtered.map((post) => <ArticleCard key={post.slug} post={post} onOpen={onOpen} />)}</div>}
      </section>
      <section className="relative isolate overflow-hidden border-t border-white/10 bg-[#303635] py-20 text-white lg:py-24">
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
              Want to apply these insights to{' '}
              <span className="text-[#7ed9cb]">your systems?</span>
            </h2>
            <p className="mt-6 max-w-[440px] text-sm leading-7 text-white/75">
              Book a strategy discussion with the authors, engineers, and growth leads behind our work.
            </p>
          </div>
          <div className="rounded-[14px] border border-white/12 bg-white/[0.06] p-7 backdrop-blur-sm sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9fe3d6]">Start a discussion</p>
            <p className="mt-3 text-[15px] leading-7 text-white/85">
              Get practical guidance on your architecture, AI workflows, and growth roadmap without pressure.
            </p>
            <button
              onClick={onBookCall}
              className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[8px] bg-sand px-7 py-3.5 text-[15px] font-semibold text-[#082523] shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand focus-visible:ring-offset-2 focus-visible:ring-offset-[#303635] sm:w-auto"
            >
              Schedule Discussion Call
              <Icon name="arrow" className="h-4 w-4 -rotate-45" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function BlogDetail({ slug, onNavigate, onBookCall }: { slug: string; onNavigate: (page: PageId, slug?: string) => void; onBookCall: () => void }) {
  const post = getPostBySlug(slug);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'auto' }); }, [slug]);
  const jsonLd = post ? { '@context': 'https://schema.org', '@type': 'Article', headline: post.title, description: post.metaDescription, image: `${window.location.origin}${post.image}`, datePublished: post.date, dateModified: post.date, author: { '@type': 'Organization', name: post.author.name }, publisher: { '@type': 'Organization', name: SITE }, mainEntityOfPage: `${window.location.origin}/blog/${post.slug}` } : null;
  usePageMeta({ title: post ? `${post.title} | ${SITE}` : `Article not found | ${SITE}`, description: post?.metaDescription || 'The article you are looking for could not be found.', canonical: `${window.location.origin}/blog/${slug}`, type: post ? 'article' : 'website', image: post ? `${window.location.origin}${post.image}` : undefined, jsonLd });
  if (!post) {
    return (<div className="bg-white px-6 py-24 text-[#102a28]"><div className="mx-auto max-w-[720px] text-center"><p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#00514f]">404</p><h1 className="mt-4 font-['Space_Grotesk'] text-4xl font-semibold tracking-[-0.02em]">Article not found</h1><p className="mt-4 text-[15px] leading-7 text-[#5a6a67]">The post you&apos;re looking for doesn&apos;t exist or may have moved.</p><button onClick={() => onNavigate('blog')} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#0f3d39] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0b2f2c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f3d39] focus-visible:ring-offset-2">Back to blog</button></div></div>);
  }

  const related = getRelatedPosts(post.slug, 3);
  const topicTags = Array.from(new Set([post.category, ...post.sections.map((s) => s.heading)])).slice(0, 4);
  const sidebarNote = post.sidebarNote?.trim() || CATEGORY_NOTES[post.category];

  return (
    <div className="bg-white text-[#10302D]">
      <ReadingProgress />

      <section className="bg-[#F7F6F2] px-6 pb-10 pt-24 text-[#10302D] sm:pb-12 sm:pt-28 lg:pb-14">
        <div className="mx-auto max-w-[1400px]">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[13px] text-[#52645F]">
            <button onClick={() => onNavigate('home')} className="rounded-sm underline-offset-4 transition hover:text-[#10302D] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3B38] focus-visible:ring-offset-2">Home</button>
            <span aria-hidden="true" className="text-[#8A9A96]">/</span>
            <button onClick={() => onNavigate('blog')} className="rounded-sm underline-offset-4 transition hover:text-[#10302D] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3B38] focus-visible:ring-offset-2">Blog</button>
            <span aria-hidden="true" className="text-[#8A9A96]">/</span>
            <span className="text-[#10302D]" aria-current="page">{post.category}</span>
          </nav>

          <div className="overflow-hidden rounded-[18px] bg-[#F3EDDD] text-[#10302D] min-[900px]:flex min-[900px]:items-stretch">
            <div className="flex min-w-0 flex-col justify-between gap-6 p-8 sm:p-10 min-[900px]:flex-[1_1_520px]">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#027A7A]">{post.category}</p>
                <h1 className="mt-4 max-w-[700px] font-['Space_Grotesk'] text-[40px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#10302D] sm:text-[48px]">{post.title}</h1>
                <p className="mt-5 max-w-[620px] text-[17px] leading-[1.75] text-[#35514D]">{post.excerpt}</p>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px] text-[#52645F]">
                <span>By {post.author.name}</span>
                <span aria-hidden="true" className="text-[#8A9A96]">/</span>
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                <span aria-hidden="true" className="text-[#8A9A96]">/</span>
                <span>{post.readTime}</span>
              </div>
            </div>

            <div className="min-h-[280px] bg-[#E8EFE9] min-[900px]:min-h-[420px] min-[900px]:flex-[1_1_480px]">
              <BlogImage src={post.image} alt={post.imageAlt} eager className="h-full min-h-[280px] w-full object-cover min-[900px]:min-h-[420px]" />
            </div>
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-[1400px] px-6 py-8 sm:py-10">
        <div className="flex flex-wrap items-center gap-3 border-b border-[#D6E2DE] pb-7">
          <div className="flex flex-wrap gap-2" aria-label="Article topics">
            {topicTags.map((tag) => (
              <span key={tag} className="inline-flex rounded-full bg-[#F5F3EC] px-5 py-3 text-[14px] text-[#10302D]">{tag}</span>
            ))}
          </div>
          <div className="min-[900px]:ml-auto">
            <ShareRow title={post.title} />
          </div>
        </div>

        <div className="mt-10 grid gap-10 min-[900px]:grid-cols-[minmax(0,1fr)_340px] min-[900px]:items-start min-[900px]:gap-14">
          <div className="min-w-0 max-w-[920px]">
            <PostBody post={post} onBookCall={onBookCall} />
          </div>

          <aside className="min-w-0 min-[900px]:sticky min-[900px]:top-24">
            <div className="flex flex-col gap-5">
              {sidebarNote && (
                <div className="rounded-[16px] bg-[#EAF5F1] p-7 text-[#10302D]">
                  <h2 className="font-['Space_Grotesk'] text-[21px] font-semibold leading-[1.3]">Want to learn more about Nexora?</h2>
                  <p className="mt-3 text-[14px] leading-[1.75] text-[#35514D]">{sidebarNote}</p>
                </div>
              )}
              <SubscribeCard />
            </div>
          </aside>
        </div>
      </article>

      <section className="bg-[#F5F3EC] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="text-center font-['Space_Grotesk'] text-[38px] font-normal tracking-[-0.02em] text-[#10302D] sm:text-[46px]">Explore related insights.</h2>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {related.map((p) => (
              <button key={p.slug} onClick={() => onNavigate('blog', p.slug)} className="group flex h-full flex-col overflow-hidden rounded-[16px] bg-white text-left shadow-[0_1px_2px_rgba(16,48,45,0.04)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3B38] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F3EC] motion-reduce:transition-none motion-reduce:hover:translate-y-0" aria-label={`Read more: ${p.title}`}>
                <div className="aspect-[4/3] overflow-hidden bg-[#E8EFE9]">
                  <BlogImage src={p.image} alt={p.imageAlt} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <span className="text-[13px] text-[#027A7A]">{p.category}</span>
                  <h3 className="text-[18px] leading-[1.4] text-[#10302D]">{p.title}</h3>
                  <p className="flex-1 text-[14px] leading-[1.6] text-[#52645F]">{p.excerpt}</p>
                  <span className="mt-2 inline-flex items-center gap-2 text-[14px] font-semibold text-[#027A7A]">
                    Read more
                    <Icon name="arrow" className="h-4 w-4 -rotate-45 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
                  </span>
                </div>
              </button>
            ))}
          </div>

        </div>
      </section>

      <section className="bg-[#F5F3EC] px-6 py-[72px] text-[#10302D] border-t border-[#D7D9D2]">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-7 text-center">
          <h2 className="font-['Space_Grotesk'] text-[36px] font-normal leading-[1.1] tracking-[-0.02em] text-[#10302D] sm:text-[44px]">
            Want to learn <span className="italic" style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}>more</span> about Nexora?
          </h2>
          <button onClick={onBookCall} className="inline-flex items-center justify-center rounded-full border border-[#10302D] px-8 py-3.5 text-[17px] text-[#10302D] transition-colors hover:bg-[#10302D] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10302D] focus-visible:ring-offset-2">
            Book a strategy call
          </button>
        </div>
      </section>
    </div>
  );
}

export function BlogPage({ slug, onNavigate, onBookCall }: PageProps) {
  if (slug) return <BlogDetail slug={slug} onNavigate={onNavigate} onBookCall={onBookCall} />;
  return <BlogListing onOpen={(s) => onNavigate('blog', s)} onBookCall={onBookCall} />;
}
