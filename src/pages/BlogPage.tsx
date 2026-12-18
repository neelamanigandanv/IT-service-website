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
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <div aria-hidden="true" className="fixed left-0 top-0 z-[60] h-[3px] bg-[#008080] transition-[width] duration-100" style={{ width: `${pct}%` }} />;
}

function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== 'undefined' ? window.location.href : '';
  const enc = encodeURIComponent;
  const items = [
    { label: 'Share on LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`, icon: 'linkedin' as const },
    { label: 'Share on X', href: `https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}`, icon: 'x' as const },
    { label: 'Share on Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`, icon: 'facebook' as const },
    { label: 'Share on WhatsApp', href: `https://wa.me/?text=${enc(title + ' ' + url)}`, icon: 'whatsapp' as const },
  ];
  const copy = async () => { try { await navigator.clipboard.writeText(url); } catch { const t = document.createElement('textarea'); t.value = url; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); } setCopied(true); window.setTimeout(() => setCopied(false), 1800); };
  return (
    <div className="mt-8">
      <p className="text-[12px] font-semibold text-[#0F2233]">Share Article</p>
      <div className="mt-3 flex items-center gap-2">
        {items.map((it) => (<a key={it.label} href={it.href} target="_blank" rel="noopener noreferrer" aria-label={it.label} className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0F2233] text-white transition-colors hover:bg-[#008080] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008080] focus-visible:ring-offset-2"><Icon name={it.icon} className="h-3.5 w-3.5" /></a>))}
        <button onClick={copy} aria-label="Copy link" className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0F2233] text-white transition-colors hover:bg-[#008080] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008080] focus-visible:ring-offset-2"><Icon name="link" className="h-3.5 w-3.5" /></button>
      </div>
      {copied && <p role="status" className="mt-2 text-xs text-[#008080]">Link copied</p>}
    </div>
  );
}

function TableOfContents({ sections, activeId, onNavigate }: { sections: { id: string; heading: string }[]; activeId: string; onNavigate: (id: string) => void }) {
  return (
    <nav aria-label="On this page">
      <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0F2233]">On this page</p>
      <ul className="space-y-3 border-l border-[#E5E7EB]">
        {sections.map((s) => { const active = s.id === activeId; return (
          <li key={s.id}><button onClick={() => onNavigate(s.id)} aria-current={active ? 'true' : undefined} className={`-ml-px block w-full border-l-2 py-0.5 pl-4 text-left text-[13px] leading-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008080] ${active ? 'border-[#008080] font-medium text-[#0F2233]' : 'border-transparent text-[#6B7280] hover:text-[#0F2233]'}`}>{s.heading}</button></li>
        ); })}
      </ul>
    </nav>
  );
}

function MobileSectionBar({ sections, activeId, onNavigate }: { sections: { id: string; heading: string }[]; activeId: string; onNavigate: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const current = sections.find((s) => s.id === activeId) || sections[0];
  return (
    <div className="sticky top-[72px] z-30 -mx-6 mb-8 border-y border-[#E5E7EB] bg-white/95 px-6 backdrop-blur lg:hidden">
      <button onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-toc" className="flex min-h-[48px] w-full items-center justify-between gap-4 py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008080]">
        <span className="min-w-0"><span className="block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#6B7280]">On this page</span><span className="block truncate text-[13px] font-medium text-[#0F2233]">{current?.heading}</span></span>
        <Icon name="chevron-down" className={`h-4 w-4 shrink-0 text-[#6B7280] transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (<div id="mobile-toc" className="border-t border-[#E5E7EB] py-3"><ul className="space-y-1">{sections.map((s) => (<li key={s.id}><button onClick={() => { onNavigate(s.id); setOpen(false); }} aria-current={s.id === activeId ? 'true' : undefined} className={`block w-full rounded-md px-2 py-2 text-left text-[13px] ${s.id === activeId ? 'bg-[#F4FAF9] font-medium text-[#008080]' : 'text-[#6B7280]'}`}>{s.heading}</button></li>))}</ul></div>)}
    </div>
  );
}

function PostBody({ post }: { post: BlogPost }) {
  return (
    <div>
      <p className="text-[16px] leading-[1.75] text-[#4B5563]">{post.intro}</p>
      {post.sections.map((section) => (
        <section key={section.id} id={section.id} className="mt-10 scroll-mt-28">
          <h2 className="font-['Space_Grotesk'] text-[20px] font-semibold leading-[1.35] tracking-[-0.01em] text-[#0F2233]">{section.heading}</h2>
          <div className="mt-4 space-y-4">
            {section.blocks.map((block, i) => {
              if (block.type === 'p') return <p key={i} className="text-[16px] leading-[1.75] text-[#4B5563]">{block.text}</p>;
              if (block.type === 'ul') return (<ul key={i} className="list-disc space-y-2 pl-5 text-[16px] leading-[1.75] text-[#4B5563]">{block.items.map((it, j) => <li key={j}>{it}</li>)}</ul>);
              if (block.type === 'ol') return (<ol key={i} className="list-decimal space-y-2 pl-5 text-[16px] leading-[1.75] text-[#4B5563]">{block.items.map((it, j) => <li key={j}>{it}</li>)}</ol>);
              return (
                <div key={i} className="overflow-x-auto rounded-lg border border-[#E5E7EB]">
                  <table className="min-w-full border-collapse text-left text-[14px]">
                    <thead className="bg-[#F8FAFB]"><tr>{block.headers.map((h, j) => <th key={j} className="border-b border-[#E5E7EB] px-4 py-3 font-semibold text-[#0F2233]">{h}</th>)}</tr></thead>
                    <tbody>{block.rows.map((row, r) => (<tr key={r} className="even:bg-[#FCFDFD]">{row.map((cell, c) => <td key={c} className="border-b border-[#F0F2F4] px-4 py-3 align-top text-[#4B5563]">{cell}</td>)}</tr>))}</tbody>
                  </table>
                </div>
              );
            })}
          </div>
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
    <div className="bg-white text-[#0F2233]">
      <section
        aria-label="Blog hero"
        className="h-[75vh] min-h-[420px] w-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/hero-preview-desktop.png)` }}
      />

      <section className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw] pb-0 pt-14 sm:pt-16">
        {featured && (
          <button onClick={() => onOpen(featured.slug)} className="group block w-full overflow-hidden rounded-[16px] bg-[#F3F6F7] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008080] focus-visible:ring-offset-4" aria-label={`Read featured article: ${featured.title}`}>
            <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
              <div className="aspect-[16/10] overflow-hidden lg:aspect-auto"><BlogImage src={featured.image} alt={featured.imageAlt} eager className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" /></div>
              <div className="flex flex-col justify-center p-7 sm:p-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#008080]">Featured · {featured.category}</p>
                <h2 className="mt-4 font-['Space_Grotesk'] text-[28px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#0F2233] sm:text-[36px]">{featured.title}</h2>
                <p className="mt-4 max-w-[520px] text-[15px] leading-7 text-[#6B7280]">{featured.excerpt}</p>
                <p className="mt-5 text-[13px] text-[#6B7280]">{formatPostDate(featured.date)} · {featured.readTime}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#008080]">Read article <Icon name="arrow" className="h-4 w-4 -rotate-45" /></span>
              </div>
            </div>
          </button>
        )}
      </section>
      <section id="article-grid" className="mx-auto max-w-[1200px] scroll-mt-24 px-6 pb-[100px] pt-16 sm:pt-20">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div><h2 className="font-['Space_Grotesk'] text-[38px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#0F2233] sm:text-[46px]">All articles</h2><p className="mt-4 max-w-[760px] text-[15px] leading-8 text-[#6B7280]">Browse by topic or search for what you need.</p></div>
          <label className="hidden w-full lg:max-w-[320px]"><span className="sr-only">Search articles</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search articles" className="w-full rounded-xl border border-[#D7DFE2] bg-white px-4 py-3 text-sm text-[#0F2233] placeholder:text-[#9CA3AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008080]" /></label>
        </div>
        <div className="mt-8 hidden flex-wrap gap-2" aria-label="Filter by category">{CATEGORIES.map((c) => (<button key={c} onClick={() => setCategory(c)} className={`rounded-full px-4 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008080] focus-visible:ring-offset-2 ${category === c ? 'bg-[#008080] text-white' : 'border border-[#D7DFE2] bg-white text-[#5F6B6B] hover:border-[#008080] hover:text-[#0F2233]'}`}>{c}</button>))}</div>
        {filtered.length === 0 ? <p className="mt-12 rounded-2xl border border-[#E5E7EB] bg-[#FAFBFB] p-8 text-sm text-[#6B7280]">No articles match your search. Try a different keyword or category.</p> : <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">{filtered.map((post) => <ArticleCard key={post.slug} post={post} onOpen={onOpen} />)}</div>}
      </section>
      <section className="bg-sand py-16 text-center"><div className="mx-auto max-w-2xl px-6"><h3 className="font-heading text-3xl font-bold text-ink">Want to apply these insights to your systems?</h3><p className="mt-3 text-sm text-muted">Book a strategy discussion with the authors and architects behind our work.</p><button onClick={onBookCall} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#006969] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008080] focus-visible:ring-offset-2">Schedule Discussion Call <Icon name="arrow" className="h-4 w-4 -rotate-45" /></button></div></section>
    </div>
  );
}

function BlogDetail({ slug, onNavigate, onBookCall }: { slug: string; onNavigate: (page: PageId, slug?: string) => void; onBookCall: () => void }) {
  const post = getPostBySlug(slug);
  const [activeId, setActiveId] = useState(post?.sections[0]?.id || '');
  const sectionIds = useMemo(() => post?.sections.map((s) => s.id) || [], [post]);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'auto' }); }, [slug]);
  useEffect(() => {
    if (!post) return;
    const obs = new IntersectionObserver((entries) => { const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]; if (visible) setActiveId(visible.target.id); }, { rootMargin: '-100px 0px -60% 0px', threshold: 0 });
    sectionIds.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [post, sectionIds]);
  const scrollToSection = (id: string) => { const el = document.getElementById(id); if (!el) return; const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; const top = el.getBoundingClientRect().top + window.scrollY - 96; window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' }); };
  const jsonLd = post ? { '@context': 'https://schema.org', '@type': 'Article', headline: post.title, description: post.metaDescription, image: `${window.location.origin}${post.image}`, datePublished: post.date, dateModified: post.date, author: { '@type': 'Organization', name: post.author.name }, publisher: { '@type': 'Organization', name: SITE }, mainEntityOfPage: `${window.location.origin}/blog/${post.slug}` } : null;
  usePageMeta({ title: post ? `${post.title} | ${SITE}` : `Article not found | ${SITE}`, description: post?.metaDescription || 'The article you are looking for could not be found.', canonical: `${window.location.origin}/blog/${slug}`, type: post ? 'article' : 'website', image: post ? `${window.location.origin}${post.image}` : undefined, jsonLd });
  if (!post) {
    return (<div className="bg-white px-6 py-24 text-[#0F2233]"><div className="mx-auto max-w-[720px] text-center"><p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#008080]">404</p><h1 className="mt-4 font-['Space_Grotesk'] text-4xl font-semibold tracking-[-0.02em]">Article not found</h1><p className="mt-4 text-[15px] leading-7 text-[#6B7280]">The post you’re looking for doesn’t exist or may have moved.</p><button onClick={() => onNavigate('blog')} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#008080] px-5 py-3 text-sm font-semibold text-white hover:bg-[#006969] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008080] focus-visible:ring-offset-2">Back to blog</button></div></div>);
  }
  const related = getRelatedPosts(post.slug, 3);
  const all = getAllPosts();
  const idx = all.findIndex((p) => p.slug === post.slug);
  const prev = idx >= 0 ? all[idx + 1] : undefined;
  const nextPost = idx > 0 ? all[idx - 1] : undefined;
  return (
    <div className="bg-white text-[#0F2233]">
      <ReadingProgress />
      <article className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw] pb-20 pt-6 sm:pt-8">
        <button onClick={() => onNavigate('blog')} className="inline-flex items-center gap-2 text-[14px] text-[#374151] transition-colors hover:text-[#008080] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008080] focus-visible:ring-offset-2"><svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true"><path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>Back</button>
        <div className="mx-auto mt-8 max-w-[700px] text-center">
          <span className="inline-flex rounded-full bg-[#F3F4F6] px-3 py-1 text-[12px] font-medium text-[#4B5563]">{post.category}</span>
          <h1 className="mt-5 font-['Space_Grotesk'] text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#111827] sm:text-[44px] lg:text-[48px]">{post.title}</h1>
          <p className="mt-5 text-[13px] text-[#6B7280]"><span>{post.author.name}</span><span className="mx-2 text-[#9CA3AF]">·</span><time dateTime={post.date}>{formatPostDate(post.date)}</time><span className="mx-2 text-[#9CA3AF]">·</span><span>{post.readTime}</span></p>
        </div>
        <div className="mx-auto mt-10 max-w-[1160px] overflow-hidden rounded-[16px] bg-[#F3F6F7]"><div className="aspect-[16/7] w-full"><BlogImage src={post.image} alt={post.imageAlt} eager className="h-full w-full object-cover" /></div></div>
        <div className="mx-auto mt-12 grid max-w-[1120px] grid-cols-1 gap-10 lg:grid-cols-[240px_minmax(0,720px)] lg:gap-16">
          <aside className="hidden lg:block"><div className="sticky top-24"><TableOfContents sections={post.sections} activeId={activeId || post.sections[0]?.id || ''} onNavigate={scrollToSection} /><ShareButtons title={post.title} /></div></aside>
          <div className="min-w-0">
            <MobileSectionBar sections={post.sections} activeId={activeId || post.sections[0]?.id || ''} onNavigate={scrollToSection} />
            <PostBody post={post} />
            <div className="mt-12 rounded-2xl border border-[#DCEFEA] bg-[#F4FAF9] p-6 sm:p-7">
              <h2 className="font-['Space_Grotesk'] text-[20px] font-semibold text-[#0F2233]">Key takeaways</h2>
              <ul className="mt-4 space-y-3">{post.takeaways.map((item, i) => (<li key={i} className="flex items-start gap-3 text-[14px] leading-7 text-[#374151]"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-[#008080]" /><span>{item}</span></li>))}</ul>
            </div>
            <div className="mt-10 rounded-2xl border border-[#E5E7EB] bg-[#FAFBFB] p-6 sm:p-8">
              <p className="text-[16px] leading-7 text-[#374151]">{post.cta.text}</p>
              <button onClick={onBookCall} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#008080] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#006969] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008080] focus-visible:ring-offset-2">{post.cta.button}<Icon name="arrow" className="h-4 w-4 -rotate-45" /></button>
            </div>
            <div className="mt-10 border-t border-[#E5E7EB] pt-8">
              <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#6B7280]">About the author</p>
              <div className="mt-4 flex items-start gap-4"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0F2233] text-sm font-semibold text-white">N</div><div><p className="text-[15px] font-semibold text-[#0F2233]">{post.author.name}</p><p className="mt-1 text-[14px] leading-7 text-[#6B7280]">{post.author.bio}</p></div></div>
            </div>
            <div className="mt-10 grid gap-4 border-t border-[#E5E7EB] pt-8 sm:grid-cols-2">
              {prev ? (<button onClick={() => onNavigate('blog', prev.slug)} className="rounded-xl border border-[#E5E7EB] p-4 text-left transition hover:border-[#BFDCDC] hover:bg-[#F8FCFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008080]"><span className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6B7280]">Previous</span><span className="mt-2 block text-sm font-medium leading-6 text-[#0F2233]">{prev.title}</span></button>) : <div />}
              {nextPost ? (<button onClick={() => onNavigate('blog', nextPost.slug)} className="rounded-xl border border-[#E5E7EB] p-4 text-left transition hover:border-[#BFDCDC] hover:bg-[#F8FCFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008080] sm:text-right"><span className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6B7280]">Next</span><span className="mt-2 block text-sm font-medium leading-6 text-[#0F2233]">{nextPost.title}</span></button>) : <div />}
            </div>
            <div className="mt-10 border-t border-[#E5E7EB] pt-8 lg:hidden"><ShareButtons title={post.title} /></div>
          </div>
        </div>
      </article>
      <section className="border-t border-[#EDF0F2] bg-white py-16"><div className="mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]"><div className="flex items-end justify-between gap-4"><div><p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#008080]">Keep reading</p><h2 className="mt-3 font-['Space_Grotesk'] text-[32px] font-semibold tracking-[-0.02em] text-[#0F2233]">Related articles</h2></div></div><div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">{related.map((p) => <ArticleCard key={p.slug} post={p} onOpen={(s) => onNavigate('blog', s)} />)}</div></div></section>
    </div>
  );
}

export function BlogPage({ slug, onNavigate, onBookCall }: PageProps) {
  if (slug) return <BlogDetail slug={slug} onNavigate={onNavigate} onBookCall={onBookCall} />;
  return <BlogListing onOpen={(s) => onNavigate('blog', s)} onBookCall={onBookCall} />;
}


