import { useEffect, useMemo, useState } from 'react';
import { Icon } from '../components/icons';
import { PageId, BlogPost } from '../types';
import { getAllPosts, getPostBySlug, getRelatedPosts, formatPostDate } from '../data/blogPosts';

interface PageProps {
  slug?: string | null;
  onNavigate: (page: PageId, slug?: string) => void;
  onBookCall: () => void;
}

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

function ShareButtons({ title, showLabel = true, className = '' }: { title: string; showLabel?: boolean; className?: string }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== 'undefined' ? window.location.href : '';
  const enc = encodeURIComponent;
  const items = [
    { label: 'Share on LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`, icon: 'linkedin' as const, text: 'LinkedIn' },
    { label: 'Share on X', href: `https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}`, icon: 'x' as const, text: 'X' },
  ];
  const copy = async () => { try { await navigator.clipboard.writeText(url); } catch { const t = document.createElement('textarea'); t.value = url; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); } setCopied(true); window.setTimeout(() => setCopied(false), 1800); };
  return (
    <div className={className}>
      {showLabel && <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#344a46]">Share</p>}
      <div className={`${showLabel ? 'mt-3' : ''} flex flex-wrap items-center gap-3`}>
        {items.map((it) => (
          <a key={it.label} href={it.href} target="_blank" rel="noopener noreferrer" aria-label={it.label} className="inline-flex items-center gap-2 rounded-full border border-[#e0d6bd] bg-white px-4 py-2 text-[13px] font-medium text-[#0f3d39] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f6f3ea] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f3d39] focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
            <Icon name={it.icon} className="h-3.5 w-3.5" />
            <span>{it.text}</span>
          </a>
        ))}
        <button onClick={copy} aria-label="Copy link" className="inline-flex items-center gap-2 rounded-full border border-[#e0d6bd] bg-white px-4 py-2 text-[13px] font-medium text-[#0f3d39] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f6f3ea] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f3d39] focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
          <Icon name="link" className="h-3.5 w-3.5" />
          <span>{copied ? 'Copied' : 'Copy link'}</span>
        </button>
      </div>
    </div>
  );
}

function PostBody({ post }: { post: BlogPost }) {
  return (
    <div>
      <p className="text-[17px] leading-[1.85] text-[#344a46]">{post.intro}</p>
      {post.excerpt && (
        <figure className="my-8 rounded-[14px] border border-[#e7dfcb] bg-[#f6f3ea] px-6 py-7 sm:px-8">
          <blockquote className="text-[22px] leading-[1.65] tracking-[-0.01em] text-[#102a28]">&ldquo;{post.excerpt}&rdquo;</blockquote>
          <figcaption className="mt-4 text-[14px] font-medium text-[#5a6a67]">{post.author.name}</figcaption>
        </figure>
      )}
      {post.sections.map((section, sIdx) => (
        <section key={section.id} id={section.id} className="mt-10 scroll-mt-24">
          <h2 className="group font-['Space_Grotesk'] text-[26px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#102a28]">
            <a href={`#${section.id}`} className="inline-flex items-baseline gap-2 text-inherit no-underline hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f3d39] focus-visible:ring-offset-2 rounded-sm">
              <span>{section.heading}</span>
              <span aria-hidden="true" className="text-[14px] text-[#8a8a84] opacity-0 transition-opacity group-hover:opacity-100 motion-reduce:transition-none">#</span>
            </a>
          </h2>
          <div className="mt-4 space-y-5">
            {section.blocks.map((block, i) => {
              if (block.type === 'p') return <p key={i} className="text-[17px] leading-[1.85] text-[#344a46]">{block.text}</p>;
              if (block.type === 'ul') return (<ul key={i} className="list-disc space-y-2 pl-6 text-[17px] leading-[1.85] text-[#344a46]">{block.items.map((it, j) => <li key={j}>{it}</li>)}</ul>);
              if (block.type === 'ol') return (<ol key={i} className="list-decimal space-y-2 pl-6 text-[17px] leading-[1.85] text-[#344a46]">{block.items.map((it, j) => <li key={j}>{it}</li>)}</ol>);
              if (block.type === 'quote') return (
                <figure key={i} className="my-8 rounded-[14px] border border-[#e7dfcb] bg-[#f6f3ea] px-6 py-7 sm:px-8">
                  <blockquote className="text-[22px] leading-[1.65] tracking-[-0.01em] text-[#102a28]">?{block.text}?</blockquote>
                  {block.by && <figcaption className="mt-4 text-[14px] font-medium text-[#5a6a67]">{block.by}</figcaption>}
                </figure>
              );
              if (block.type === 'images') return (
                <div key={i} className="my-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-[16px]">
                  {block.items.slice(0, 2).map((img, j) => (
                    <figure key={j} className="overflow-hidden rounded-[12px] bg-[#f3f1ec]">
                      <BlogImage src={img.src} alt={img.alt} className="aspect-[4/3] w-full object-cover" />
                    </figure>
                  ))}
                </div>
              );
              return (
                <div key={i} className="overflow-x-auto rounded-[12px] border border-[#e7dfcb] bg-white">
                  <table className="min-w-full border-collapse text-left text-[15px]">
                    <thead className="bg-[#f6f3ea]"><tr>{block.headers.map((h, j) => <th key={j} className="border-b border-[#e7dfcb] px-4 py-3 font-semibold text-[#102a28]">{h}</th>)}</tr></thead>
                    <tbody>{block.rows.map((row, r) => (<tr key={r} className="even:bg-[#fbfaf7]">{row.map((cell, c) => <td key={c} className="border-b border-[#efe9db] px-4 py-3 align-top text-[#344a46]">{cell}</td>)}</tr>))}</tbody>
                  </table>
                </div>
              );
            })}
          </div>
          {sIdx === 0 && post.takeaways[0] && (
            <figure className="my-8 rounded-[14px] border border-[#e7dfcb] bg-[#f6f3ea] px-6 py-7 sm:px-8">
              <blockquote className="text-[22px] leading-[1.65] tracking-[-0.01em] text-[#102a28]">?{post.takeaways[0]}?</blockquote>
              <figcaption className="mt-4 text-[14px] font-medium text-[#5a6a67]">{post.author.name}</figcaption>
            </figure>
          )}
        </section>
      ))}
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
  const [q, setQ] = useState('');
  const allPosts = getAllPosts();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'auto' }); }, [slug]);
  const jsonLd = post ? { '@context': 'https://schema.org', '@type': 'Article', headline: post.title, description: post.metaDescription, image: `${window.location.origin}${post.image}`, datePublished: post.date, dateModified: post.date, author: { '@type': 'Organization', name: post.author.name }, publisher: { '@type': 'Organization', name: SITE }, mainEntityOfPage: `${window.location.origin}/blog/${post.slug}` } : null;
  usePageMeta({ title: post ? `${post.title} | ${SITE}` : `Article not found | ${SITE}`, description: post?.metaDescription || 'The article you are looking for could not be found.', canonical: `${window.location.origin}/blog/${slug}`, type: post ? 'article' : 'website', image: post ? `${window.location.origin}${post.image}` : undefined, jsonLd });
  if (!post) {
    return (<div className="bg-white px-6 py-24 text-[#102a28]"><div className="mx-auto max-w-[720px] text-center"><p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#00514f]">404</p><h1 className="mt-4 font-['Space_Grotesk'] text-4xl font-semibold tracking-[-0.02em]">Article not found</h1><p className="mt-4 text-[15px] leading-7 text-[#5a6a67]">The post you&apos;re looking for doesn&apos;t exist or may have moved.</p><button onClick={() => onNavigate('blog')} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#0f3d39] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0b2f2c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f3d39] focus-visible:ring-offset-2">Back to blog</button></div></div>);
  }
  const related = getRelatedPosts(post.slug, 3);
  const idx = allPosts.findIndex((p) => p.slug === post.slug);
  const prev = idx >= 0 ? allPosts[idx + 1] : undefined;
  const nextPost = idx > 0 ? allPosts[idx - 1] : undefined;
  const cats = CATEGORIES.filter((c) => c !== 'All');
  const catCount = (c: string) => allPosts.filter((p) => p.category === c).length;
  const recent = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const tags = Array.from(new Set([post.category, ...post.sections.flatMap((s) => s.heading.split(/\s+/).filter((w) => w.length > 4).slice(0, 2))])).slice(0, 6);
  const searchResults = q.trim() ? allPosts.filter((p) => `${p.title} ${p.category} ${p.excerpt}`.toLowerCase().includes(q.toLowerCase())).slice(0, 4) : [];

  const card = 'rounded-[14px] border border-[#e7dfcb] bg-[#f6f3ea] overflow-hidden';
  const pill = 'inline-flex items-center gap-2 rounded-full border border-[#e0d6bd] bg-white px-3 py-1.5 text-[12px] font-medium text-[#344a46] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fcfaf6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f3d39] focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0';

  return (
    <div className="bg-white text-[#102a28]">
      <ReadingProgress />
      <article className="mx-auto w-full max-w-[1240px] px-6 pb-20 pt-6 sm:pt-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] text-[#5a6a67]">
          <button onClick={() => onNavigate('blog')} className="rounded-sm transition-colors hover:text-[#0f3d39] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f3d39] focus-visible:ring-offset-2">Blog</button>
          <span aria-hidden="true" className="text-[#9a9a94]">/</span>
          <span className="text-[#344a46]" aria-current="page">{post.category}</span>
        </nav>

        <div className="mt-10 grid grid-cols-1 items-start gap-10 min-[960px]:grid-cols-[minmax(0,1fr)_340px] min-[960px]:gap-12">
          <div className="min-w-0">
            <span className="inline-flex rounded-full bg-[#d9efe9] px-3.5 py-1.5 text-[12px] font-semibold tracking-[0.01em] text-[#00514f]">{post.category}</span>
            <h1 className="mt-5 max-w-[860px] font-['Space_Grotesk'] text-[38px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#102a28] sm:text-[46px]">{post.title}</h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px] text-[#5a6a67]">
              <span className="inline-flex items-center gap-2.5 font-medium text-[#344a46]">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0f3d39] text-[11px] font-semibold text-white" aria-hidden="true">{post.author.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}</span>
                {post.author.name}
              </span>
              <span aria-hidden="true" className="text-[#b5b5ae]">·</span>
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span aria-hidden="true" className="text-[#b5b5ae]">·</span>
              <span>{post.readTime}</span>
            </div>

            <div className="mt-8 overflow-hidden rounded-[14px] border border-[#ece8df] bg-[#f3f1ec]">
              <div className="aspect-[16/8] w-full">
                <BlogImage src={post.image} alt={post.imageAlt} eager className="h-full w-full object-cover" />
              </div>
            </div>

            <div className="mt-10 max-w-[760px]">
              <PostBody post={post} />

              <div className="mt-12 rounded-[14px] border border-[#dce9e6] bg-[#f4f9f8] p-6 sm:p-7">
                <h2 id="key-takeaways" className="font-['Space_Grotesk'] text-[22px] font-semibold text-[#102a28] scroll-mt-24">Key takeaways</h2>
                <ul className="mt-4 space-y-3">{post.takeaways.map((item, i) => (<li key={i} className="flex items-start gap-3 text-[16px] leading-[1.8] text-[#344a46]"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-[#0f7a73]" /><span>{item}</span></li>))}</ul>
              </div>

              <div className="mt-10 border-t border-[#e7e2d8] pt-8">
                <ShareButtons title={post.title} />
              </div>

              <div className="mt-10 grid gap-4 border-t border-[#e7e2d8] pt-8 sm:grid-cols-2">
                {prev ? (<button onClick={() => onNavigate('blog', prev.slug)} className="group rounded-[14px] border border-[#e7dfcb] bg-[#fbfaf7] p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f6f3ea] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f3d39] motion-reduce:transition-none motion-reduce:hover:translate-y-0"><span className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6b7a77]">Previous</span><span className="mt-2 block text-[15px] font-medium leading-6 text-[#102a28] group-hover:underline">{prev.title}</span></button>) : <div />}
                {nextPost ? (<button onClick={() => onNavigate('blog', nextPost.slug)} className="group rounded-[14px] border border-[#e7dfcb] bg-[#fbfaf7] p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f6f3ea] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f3d39] sm:text-right motion-reduce:transition-none motion-reduce:hover:translate-y-0"><span className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6b7a77]">Next</span><span className="mt-2 block text-[15px] font-medium leading-6 text-[#102a28] group-hover:underline">{nextPost.title}</span></button>) : <div />}
              </div>
            </div>
          </div>

          <aside className="min-[960px]:sticky min-[960px]:top-6">
            <div className="space-y-5">
              <div className={`${card} p-[22px]`}>
                <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#344a46]">Search</p>
                <label className="mt-3 block">
                  <span className="sr-only">Search articles</span>
                  <div className="relative">
                    <Icon name="search" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7a8683]" />
                    <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles" className="w-full rounded-[10px] border border-[#e7dfcb] bg-[#fbf8f2] py-3 pl-10 pr-4 text-[14px] text-[#102a28] placeholder:text-[#8a8f8d] outline-none transition focus:border-[#c9b98f] focus:ring-2 focus:ring-[#0f3d39]/10" />
                  </div>
                </label>
                {q.trim() && (
                  <ul className="mt-4 space-y-2">
                    {searchResults.length ? searchResults.map((r) => (
                      <li key={r.slug}><button onClick={() => onNavigate('blog', r.slug)} className="block w-full rounded-lg px-2 py-2 text-left text-[13px] leading-5 text-[#344a46] transition hover:bg-white hover:text-[#0f3d39] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f3d39]">{r.title}</button></li>
                    )) : <li className="px-2 py-2 text-[13px] text-[#6b7a77]">No matching articles.</li>}
                  </ul>
                )}
              </div>

              <div className={card}>
                <div className="h-[150px] w-full overflow-hidden bg-[#e8efe9]">
                  <BlogImage src={`${import.meta.env.BASE_URL}images/growth-iamge.jpg`} alt={`Portrait representing ${post.author.name}`} className="h-full w-full object-cover" />
                </div>
                <div className="p-[22px]">
                  <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#344a46]">About the author</p>
                  <div className="mt-4 flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0f3d39] text-[13px] font-semibold text-white">{post.author.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}</span>
                    <div>
                      <p className="text-[15px] font-semibold text-[#102a28]">{post.author.name}</p>
                      <p className="text-[13px] text-[#5a6a67]">Strategy, engineering &amp; growth</p>
                    </div>
                  </div>
                  <p className="mt-4 text-[14px] leading-[1.75] text-[#4f615e]">{post.author.bio}</p>
                </div>
              </div>

              <div className={`${card} p-[22px]`}>
                <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#344a46]">Categories</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {cats.map((c) => (
                    <button key={c} onClick={() => onNavigate('blog')} className={`${pill} ${c === post.category ? '!border-[#b9d7cf] !bg-[#eef7f4] !text-[#00514f]' : ''}`}>
                      <span>{c}</span>
                      <span className="text-[11px] text-[#7a8683]">{catCount(c)}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className={`${card} p-[22px]`}>
                <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#344a46]">Recent posts</p>
                <div className="mt-4 space-y-4">
                  {recent.map((r) => (
                    <button key={r.slug} onClick={() => onNavigate('blog', r.slug)} className="group flex w-full items-start gap-3 rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f3d39] focus-visible:ring-offset-2">
                      <div className="h-[64px] w-[84px] shrink-0 overflow-hidden rounded-[8px] bg-[#ece8df]">
                        <BlogImage src={r.image} alt={r.imageAlt} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none" />
                      </div>
                      <div className="min-w-0 pt-0.5">
                        <p className="text-[11px] uppercase tracking-[0.06em] text-[#7a8683]">{formatPostDate(r.date)}</p>
                        <p className="mt-1 line-clamp-2 text-[14px] font-medium leading-[1.45] text-[#102a28] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:text-[#0f3d39] group-hover:underline motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">{r.title}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className={`${card} p-[22px]`}>
                <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#344a46]">Tags</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {tags.map((t) => (
                    <span key={t} className="inline-flex rounded-[6px] border border-[#e0d6bd] bg-white px-3 py-1.5 text-[12px] text-[#344a46] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fcfaf6] motion-reduce:transition-none motion-reduce:hover:translate-y-0">{t}</span>
                  ))}
                </div>
              </div>

              <div className="overflow-hidden rounded-[14px] border border-[#0f3d39] bg-[#0f3d39] text-white">
                <div className="h-[130px] w-full overflow-hidden bg-[#1a4f4a]">
                  <BlogImage src={`${import.meta.env.BASE_URL}images/team-collaboration.jpg`} alt="Nexora team collaborating on strategy" className="h-full w-full object-cover opacity-90" />
                </div>
                <div className="p-[22px]">
                  <p className="font-['Space_Grotesk'] text-[24px] font-semibold leading-[1.2] tracking-[-0.01em] text-white">Turn more traffic into pipeline</p>
                  <p className="mt-3 text-[14px] leading-[1.75] text-[#d7e7e4]">Get a practical growth plan tailored to your business goals.</p>
                  <button onClick={onBookCall} className="mt-5 inline-flex items-center justify-center rounded-[10px] bg-[#e3c88f] px-5 py-3 text-[14px] font-semibold text-[#1f2a1f] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ead59f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e3c88f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f3d39] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                    Book a strategy call
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </article>

      <section className="border-t border-[#ece8df] bg-white py-16">
        <div className="mx-auto w-full max-w-[1240px] px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#00514f]">Keep reading</p>
              <h2 className="mt-3 font-['Space_Grotesk'] text-[32px] font-semibold tracking-[-0.02em] text-[#102a28]">Related articles</h2>
            </div>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">{related.map((p) => <ArticleCard key={p.slug} post={p} onOpen={(s) => onNavigate('blog', s)} />)}</div>
        </div>
      </section>
    </div>
  );
}

export function BlogPage({ slug, onNavigate, onBookCall }: PageProps) {
  if (slug) return <BlogDetail slug={slug} onNavigate={onNavigate} onBookCall={onBookCall} />;
  return <BlogListing onOpen={(s) => onNavigate('blog', s)} onBookCall={onBookCall} />;
}



