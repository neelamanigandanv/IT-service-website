import { useEffect, useMemo, useState } from 'react';
import { Icon } from '../components/icons';
import { PageId, CaseStudy } from '../types';
import { caseStudies } from '../data/content';

interface PageProps {
  slug?: string | null;
  onNavigate: (page: PageId, slug?: string) => void;
  onBookCall: () => void;
}

const heroImg = `${import.meta.env.BASE_URL}images/case-studies-hero-professional-v2.jpg`;

function Img({ src, alt, className, eager }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [broken, setBroken] = useState(false);
  if (broken) return <div className={`bg-[#e8efe9] ${className || ''}`} role="img" aria-label={alt} />;
  return <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setBroken(true)} className={className} />;
}

function useMeta(title: string, description: string) {
  useEffect(() => {
    const prev = document.title;
    document.title = title;
    let meta = document.head.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    const made = !meta;
    if (!meta) { meta = document.createElement('meta'); meta.name = 'description'; document.head.appendChild(meta); }
    const prevDesc = meta.content;
    meta.content = description;
    return () => { document.title = prev; if (meta) { if (made) meta.remove(); else meta.content = prevDesc; } };
  }, [title, description]);
}

function coverFor(id: string) {
  const b = import.meta.env.BASE_URL;
  const map: Record<string, string> = {
    'finledger-core': `${b}images/capability-engineering.jpg`,
    'cargoflow-ai': `${b}images/capability-ai.jpg`,
    'shoppulse-growth': `${b}images/capability-growth.jpg`,
    'vanguard-consulting': `${b}images/capability-strategy.jpg`,
    'mediconnect-ops': `${b}images/businesswoman-interacting-with-ai-hologram-office.jpg`,
    'summit-saas-platform': `${b}images/industrial-designers-working-office-medium-shot.jpg`,
  };
  return map[id] || `${b}images/business-strategy-corporation-enterprise-startup-concept.jpg`;
}

function CaseStudyDetail({ study, onNavigate, onBookCall }: { study: CaseStudy; onNavigate: (page: PageId, slug?: string) => void; onBookCall: () => void }) {
  useMeta(`${study.title} | Nexora Case Study`, study.challenge);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'auto' }); }, [study.id]);
  const related = caseStudies.filter((c) => c.id !== study.id).slice(0, 3);
  const cover = coverFor(study.id);

  return (
    <div className="bg-white text-[#102a28]">
      <section className="relative overflow-hidden bg-[#0f3d39] px-6">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-20 right-[8%] h-72 w-72 rounded-full bg-[#1e7a70]/35 blur-3xl" />
          <div className="absolute bottom-0 left-[10%] h-56 w-56 rounded-full bg-[#9fe3d6]/10 blur-3xl" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-white/10" />
        </div>
        <div className="relative mx-auto w-full max-w-[1240px] py-14 sm:py-16 lg:py-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] text-[#b9d8d3]">
            <button onClick={() => onNavigate('case-studies')} className="rounded-sm transition hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9fe3d6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f3d39]">Case Studies</button>
            <span aria-hidden="true" className="text-[#7fb5ad]">/</span>
            <span className="text-[#e6f2f0]" aria-current="page">{study.service}</span>
          </nav>
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
            <div>
              <span className="inline-flex rounded-full bg-white/10 px-3.5 py-1.5 text-[12px] font-semibold tracking-[0.01em] text-[#cfeee8] ring-1 ring-white/15">{study.service}</span>
              <h1 className="mt-5 max-w-[920px] font-['Space_Grotesk'] text-[36px] font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-[50px]">{study.title}</h1>
              <p className="mt-5 max-w-[760px] text-[16px] leading-[1.85] text-[#d3e7e3] sm:text-[17px]">{study.challenge}</p>
            </div>
            <div className="rounded-[14px] border border-white/12 bg-white/[0.06] p-5 backdrop-blur-sm">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9fe3d6]">Project details</p>
              <dl className="mt-4 space-y-3 text-[14px]">
                <div className="flex justify-between gap-4 border-b border-white/10 pb-3"><dt className="text-[#b9d8d3]">Client</dt><dd className="text-right font-medium text-white">{study.client}</dd></div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-3"><dt className="text-[#b9d8d3]">Industry</dt><dd className="text-right font-medium text-white">{study.industry}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-[#b9d8d3]">Service</dt><dd className="text-right font-medium text-white">{study.service}</dd></div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1240px] px-6 py-12 lg:py-16">
        <div className="overflow-hidden rounded-[16px] border border-[#e7e2d8] bg-[#f3f1ec]">
          <div className="aspect-[16/7] w-full"><Img src={cover} alt={`${study.title} project visual`} eager className="h-full w-full object-cover" /></div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {study.impactMetrics.map((m) => (
            <div key={m.label} className="rounded-[14px] border border-[#e7dfcb] bg-[#f6f3ea] p-6">
              <p className="font-['Space_Grotesk'] text-[34px] font-semibold leading-none tracking-[-0.03em] text-[#0f3d39]">{m.stat}</p>
              <p className="mt-3 text-[14px] leading-[1.7] text-[#4f615e]">{m.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
          <div className="space-y-12">
            <section>
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#0f7a73]">01 / Challenge</p>
              <h2 className="mt-3 font-['Space_Grotesk'] text-[30px] font-semibold tracking-[-0.02em] text-[#102a28]">The challenge</h2>
              <p className="mt-5 max-w-[760px] text-[17px] leading-[1.85] text-[#344a46]">{study.challenge}</p>
            </section>
            <section className="border-t border-[#ece8df] pt-10">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#0f7a73]">02 / Solution</p>
              <h2 className="mt-3 font-['Space_Grotesk'] text-[30px] font-semibold tracking-[-0.02em] text-[#102a28]">The solution</h2>
              <p className="mt-5 max-w-[760px] text-[17px] leading-[1.85] text-[#344a46]">{study.solution}</p>
            </section>
            <section className="border-t border-[#ece8df] pt-10">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#0f7a73]">03 / Approach</p>
              <h2 className="mt-3 font-['Space_Grotesk'] text-[30px] font-semibold tracking-[-0.02em] text-[#102a28]">Our approach</h2>
              <p className="mt-5 max-w-[760px] text-[17px] leading-[1.85] text-[#344a46]">{study.approach}</p>
            </section>
            <section className="border-t border-[#ece8df] pt-10">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#0f7a73]">04 / Result</p>
              <h2 className="mt-3 font-['Space_Grotesk'] text-[30px] font-semibold tracking-[-0.02em] text-[#102a28]">The result</h2>
              <p className="mt-5 max-w-[760px] text-[17px] leading-[1.85] text-[#344a46]">{study.outcome}</p>
            </section>
            <section className="border-t border-[#ece8df] pt-10">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#0f7a73]">05 / Technology stack</p>
              <h2 className="mt-3 font-['Space_Grotesk'] text-[30px] font-semibold tracking-[-0.02em] text-[#102a28]">Technology stack</h2>
              <p className="mt-4 max-w-[760px] text-[15px] leading-[1.8] text-[#5a6a67]">The tools and platforms used to deliver this solution.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {study.techStack.map((t) => (
                  <span key={t} className="inline-flex items-center rounded-full border border-[#d9e6e1] bg-[#f6f3ea] px-4 py-2 text-[13px] font-medium text-[#1f3a36]">{t}</span>
                ))}
              </div>
            </section>

            <figure className="rounded-[14px] border border-[#e7dfcb] bg-[#f6f3ea] px-6 py-8 sm:px-8">
              <div className="text-[#0f7a73]" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="h-8 w-8" fill="currentColor"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
              </div>
              <blockquote className="mt-4 text-[22px] leading-[1.65] tracking-[-0.01em] text-[#102a28]">“{study.quote.text}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0f3d39] text-[12px] font-semibold text-white">{study.quote.author.split(' ').map((n) => n[0]).slice(0, 2).join('')}</span>
                <span>
                  <span className="block text-[14px] font-semibold text-[#102a28]">{study.quote.author}</span>
                  <span className="block text-[13px] text-[#5a6a67]">{study.quote.role}</span>
                </span>
              </figcaption>
            </figure>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-6">
            <div className="rounded-[14px] border border-[#e7dfcb] bg-[#f6f3ea] p-[22px]">
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#344a46]">At a glance</p>
              <dl className="mt-4 space-y-3 text-[14px]">
                <div className="flex justify-between gap-4 border-b border-[#e7dfcb] pb-3"><dt className="text-[#5a6a67]">Client</dt><dd className="text-right font-medium text-[#102a28]">{study.client}</dd></div>
                <div className="flex justify-between gap-4 border-b border-[#e7dfcb] pb-3"><dt className="text-[#5a6a67]">Industry</dt><dd className="text-right font-medium text-[#102a28]">{study.industry}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-[#5a6a67]">Service</dt><dd className="text-right font-medium text-[#102a28]">{study.service}</dd></div>
              </dl>
            </div>
            <div className="overflow-hidden rounded-[14px] border border-[#0f3d39] bg-[#0f3d39] text-white">
              <div className="h-[130px] w-full overflow-hidden bg-[#1a4f4a]"><Img src={`${import.meta.env.BASE_URL}images/team-collaboration.jpg`} alt="Nexora team collaborating on strategy" className="h-full w-full object-cover opacity-90" /></div>
              <div className="p-[22px]">
                <p className="font-['Space_Grotesk'] text-[24px] font-semibold leading-[1.2] tracking-[-0.01em] text-white">Want results like this?</p>
                <p className="mt-3 text-[14px] leading-[1.75] text-[#d7e7e4]">Let&apos;s map the right strategy, system, and growth plan for your business.</p>
                <button onClick={onBookCall} className="mt-5 inline-flex items-center justify-center rounded-[10px] bg-[#e3c88f] px-5 py-3 text-[14px] font-semibold text-[#1f2a1f] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ead59f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e3c88f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f3d39] motion-reduce:transition-none motion-reduce:hover:translate-y-0">Book a strategy call</button>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <section className="border-t border-[#ece8df] bg-white py-16">
        <div className="mx-auto w-full max-w-[1240px] px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#00514f]">More work</p>
              <h2 className="mt-3 font-['Space_Grotesk'] text-[32px] font-semibold tracking-[-0.02em] text-[#102a28]">Related case studies</h2>
            </div>
            <button onClick={() => onNavigate('case-studies')} className="inline-flex items-center gap-2 rounded-sm text-[14px] font-semibold text-[#0f3d39] underline decoration-[#b9d7cf] underline-offset-4 hover:decoration-[#0f3d39] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f3d39] focus-visible:ring-offset-2">View all</button>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {related.map((r) => (
              <button key={r.id} onClick={() => onNavigate('case-studies', r.id)} className="group overflow-hidden rounded-[16px] border border-[#e7dfcb] bg-[#fbfaf7] text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(16,42,40,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f3d39] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <div className="aspect-[4/3] overflow-hidden bg-[#e8efe9]">
                  <Img src={coverFor(r.id)} alt={`${r.title} visual`} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" />
                </div>
                <div className="p-5">
                  <h3 className="font-['Space_Grotesk'] text-[22px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#102a28] group-hover:text-[#0f3d39]">{r.title}</h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function CaseStudiesPage({ slug, onNavigate, onBookCall }: PageProps) {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const filters = ['All', 'Tech & Engineering', 'AI Automation & Intelligent Solutions', 'Digital Growth & Experience', 'Business Growth & Consulting'];
  const filtered = useMemo(() => caseStudies.filter((c) => selectedFilter === 'All' || c.service === selectedFilter), [selectedFilter]);
  useMeta(slug ? 'Case Study | Nexora' : 'Case Studies | Nexora', 'Proven outcomes across software, AI, and growth. Explore Nexora case studies.');
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'auto' }); }, [slug]);

  const study = slug ? caseStudies.find((c) => c.id === slug) : null;
  if (slug && study) return <CaseStudyDetail study={study} onNavigate={onNavigate} onBookCall={onBookCall} />;
  if (slug && !study) {
    return (
      <div className="bg-white px-6 py-24 text-[#102a28]"><div className="mx-auto max-w-[720px] text-center"><p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#00514f]">404</p><h1 className="mt-4 font-['Space_Grotesk'] text-4xl font-semibold tracking-[-0.02em]">Case study not found</h1><p className="mt-4 text-[15px] leading-7 text-[#5a6a67]">The case study you&apos;re looking for doesn&apos;t exist or may have moved.</p><button onClick={() => onNavigate('case-studies')} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#0f3d39] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0b2f2c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f3d39] focus-visible:ring-offset-2">Back to case studies</button></div></div>
    );
  }

  return (
    <div className="bg-white text-[#102a28]">
      <section aria-label="Case studies hero" className="relative overflow-hidden bg-[#0f3d39] px-6">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-y-0 right-0 hidden w-[45%] lg:block">
            <Img src={heroImg} alt="Team reviewing growth strategy" eager className="h-full w-full object-cover opacity-25" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0f3d39] via-[#0f3d39]/70 to-transparent" />
          </div>
          <div className="absolute -top-20 left-1/3 h-72 w-72 rounded-full bg-[#1e7a70]/35 blur-3xl" />
          <div className="absolute bottom-0 right-[10%] h-56 w-56 rounded-full bg-[#9fe3d6]/10 blur-3xl" />
        </div>
        <div className="relative mx-auto flex min-h-[360px] w-full max-w-[1240px] flex-col justify-center py-20 sm:min-h-[420px] sm:py-24">
          <p className="inline-flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.18em] text-[#9fe3d6]">
            <span className="inline-block h-[2px] w-5 rounded-full bg-[#9fe3d6]" aria-hidden="true" />
            Case Studies
          </p>
          <h1 className="mt-5 max-w-[820px] font-['Space_Grotesk'] text-[40px] font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-[56px] lg:text-[64px]">
            Proven outcomes across <span className="text-[#9fe3d6]">software, AI &amp; growth.</span>
          </h1>
          <p className="mt-6 max-w-[680px] text-[16px] leading-[1.85] text-[#cfe5e1] sm:text-[18px]">
            Real projects, measurable impact. See how we help businesses modernize systems, automate work, and grow with confidence.
          </p>
        </div>
      </section>

      <section className="border-b border-[#ece8df] bg-[#fbfaf7] py-5">
        <div className="mx-auto flex w-full max-w-[1240px] flex-wrap items-center gap-2 px-6">
          {filters.map((f) => (
            <button key={f} onClick={() => setSelectedFilter(f)} className={`rounded-full px-4 py-2 text-[12px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f3d39] focus-visible:ring-offset-2 ${selectedFilter === f ? 'bg-[#0f3d39] text-white shadow-sm' : 'border border-[#e0d6bd] bg-white text-[#4f615e] hover:-translate-y-0.5 hover:bg-[#f6f3ea] hover:text-[#102a28] motion-reduce:hover:translate-y-0'}`}>
              {f}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-6 py-14 lg:py-16">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((study) => (
            <article key={study.id} className="group flex h-full flex-col overflow-hidden rounded-[16px] border border-[#e7dfcb] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(16,42,40,0.08)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
              <button onClick={() => onNavigate('case-studies', study.id)} className="block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0f3d39]" aria-label={`Open case study: ${study.title}`}>
                <div className="relative aspect-[16/9] overflow-hidden bg-[#e8efe9]">
                  <Img src={coverFor(study.id)} alt={`${study.client} case study visual`} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102a28]/35 to-transparent" aria-hidden="true" />
                  <span className="absolute left-4 top-4 inline-flex rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0f3d39] shadow-sm">{study.service}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#5a6a67]">
                    <span className="font-medium text-[#344a46]">{study.client}</span>
                    <span aria-hidden="true" className="text-[#c9c9c2]">·</span>
                    <span>{study.industry}</span>
                  </div>
                  <h2 className="mt-4 font-['Space_Grotesk'] text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#102a28] group-hover:text-[#0f3d39]">{study.title}</h2>
                  <p className="mt-3 line-clamp-2 text-[15px] leading-[1.75] text-[#5a6a67]">{study.challenge}</p>

                  <div className="mt-6 grid grid-cols-2 gap-4 rounded-[12px] border border-[#ece8df] bg-[#fbfaf7] p-4">
                    {study.impactMetrics.slice(0, 4).map((m) => (
                      <div key={m.label}>
                        <p className="font-['Space_Grotesk'] text-[22px] font-semibold leading-none tracking-[-0.02em] text-[#0f7a73]">{m.stat}</p>
                        <p className="mt-1.5 text-[12px] leading-[1.5] text-[#5a6a67]">{m.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#ece8df] pt-5">
                    <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0f3d39]">
                      Read case study
                      <Icon name="arrow" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
                    </span>
                    <span className="text-[12px] text-[#7a8683]">Verified outcome</span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#0f3d39] py-16 text-center text-white">
        <div className="mx-auto max-w-[720px] px-6">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#9fe3d6]">Ready to start?</p>
          <h2 className="mt-4 font-['Space_Grotesk'] text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] sm:text-[40px]">Ready to build your own success story?</h2>
          <p className="mx-auto mt-4 max-w-[560px] text-[16px] leading-[1.85] text-[#d3e7e3]">Let&apos;s evaluate your systems and map a clear plan with measurable outcomes.</p>
          <button onClick={onBookCall} className="mt-8 inline-flex items-center gap-2 rounded-[10px] bg-[#e3c88f] px-7 py-3.5 text-[14px] font-semibold text-[#1f2a1f] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ead59f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e3c88f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f3d39] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
            Start your project conversation
            <Icon name="arrow" className="h-4 w-4 -rotate-45" />
          </button>
        </div>
      </section>
    </div>
  );
}
