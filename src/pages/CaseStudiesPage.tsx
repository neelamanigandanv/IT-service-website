import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Icon } from '../components/icons';
import { PageId, CaseStudy } from '../types';
import { caseStudies } from '../data/content';

interface PageProps {
  slug?: string | null;
  onNavigate: (page: PageId, slug?: string) => void;
  onBookCall: () => void;
}

const heroImg = `${import.meta.env.BASE_URL}images/case-study-ai-partnership.jpg`;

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
        <div className="relative mx-auto w-full max-w-[1240px] pb-14 pt-[112px] sm:pb-16 sm:pt-[120px] lg:pb-20 lg:pt-[128px]">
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

function serviceIcon(service: string) {
  if (service.includes('Tech')) return 'code' as const;
  if (service.includes('AI')) return 'spark' as const;
  if (service.includes('Digital')) return 'chart' as const;
  return 'compass' as const;
}

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setVisible(true); return; }
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(28px)', transition: 'opacity 700ms ease, transform 700ms ease', transitionDelay: visible ? delay + 'ms' : '0ms' }}>
      {children}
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
    <div className="bg-[#f7f6f2] text-[#102a28]">
      <section aria-label="Case studies hero" className="relative isolate overflow-hidden bg-[#06241F] px-6 pb-14 pt-[108px] text-white sm:pb-16 sm:pt-[118px] lg:pb-20 lg:pt-[128px]">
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
          <img src={heroImg} alt="" aria-hidden="true" className="h-full w-full object-cover object-center opacity-55" />
        </div>
        <div className="relative mx-auto w-full max-w-[1720px] lg:px-[5.7vw]">
          <div className="max-w-[700px]">
            <p className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-sand">
              <span aria-hidden="true" className="inline-block h-[2px] w-6 rounded-full bg-sand" />
              CASE STUDIES
            </p>
            <h1 className="mt-5 font-heading text-[38px] font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-[50px] lg:text-[60px]">
              Proven outcomes across{' '}
              <span
                className="font-normal italic tracking-[-0.01em] text-[#F7EAD2]"
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
              >
                software, AI &amp; growth.
              </span>
            </h1>
            <p className="mt-5 max-w-[580px] text-[16px] leading-[1.7] text-[#C5DBD6] sm:text-[17px]">
              Real projects, measurable impact. See how we help businesses modernize systems, automate work, and grow with confidence.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#e5e2d9] bg-[#f7f6f2]">
        <div className="mx-auto w-full max-w-[1720px] px-6 py-6 lg:px-[5.7vw]">
          <div className="flex flex-wrap items-center gap-2.5" role="tablist" aria-label="Filter case studies by service">
            {filters.map((f) => {
              const isActive = selectedFilter === f;
              return (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedFilter(f)}
                  className={`rounded-full px-5 py-2.5 text-[13px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f3d39] focus-visible:ring-offset-2 motion-reduce:transition-none ${
                    isActive
                      ? 'bg-[#0f3d39] text-white shadow-[0_6px_16px_rgba(15,61,57,0.18)]'
                      : 'border border-[#dce4e0] bg-white text-[#4f615e] hover:border-[#0f3d39]/40 hover:text-[#102a28]'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1720px] px-6 pb-20 pt-12 lg:px-[5.7vw] lg:pb-24 lg:pt-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((study, index) => (
            <Reveal key={study.id} delay={(index % 3) * 90} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#dbe7e3] bg-[#f2f8f7] shadow-[0_8px_24px_rgba(16,42,40,0.04)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_24px_50px_rgba(16,42,40,0.10)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <button onClick={() => onNavigate('case-studies', study.id)} className="flex h-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent" aria-label={`Open case study: ${study.title}`}>
                  <div className="p-4 pb-0">
                    <div className="overflow-hidden rounded-[16px] bg-[#e8efe9]">
                      <Img src={coverFor(study.id)} alt={`${study.client} case study visual`} className="aspect-[4/3.15] h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.045] motion-reduce:transition-none" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col px-6 pb-7 pt-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-accent ring-1 ring-[#d4e5e1]">
                        <Icon name={serviceIcon(study.service)} className="h-[18px] w-[18px]" />
                      </span>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5f726f]">{study.service}</p>
                    </div>
                    <h2 className="mt-4 font-heading text-[20px] font-medium leading-[1.34] tracking-[-0.015em] text-[#102a28]">{study.title}</h2>
                    <p className="mt-2.5 line-clamp-2 text-[14px] leading-6 text-[#5f726f]">{study.challenge}</p>
                  </div>
                </button>
              </article>
            </Reveal>
          ))}
        </div>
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
              Ready to build your own{' '}
              <span className="text-[#7ed9cb]">success story?</span>
            </h2>
            <p className="mt-6 max-w-[440px] text-sm leading-7 text-white/75">
              Connect directly with our engineers, AI specialists, and growth leads for clear guidance without pressure.
            </p>
          </div>
          <div className="rounded-[14px] border border-white/12 bg-white/[0.06] p-7 backdrop-blur-sm sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9fe3d6]">Start a project conversation</p>
            <p className="mt-3 text-[15px] leading-7 text-white/85">
              Let&apos;s evaluate your current systems and map a practical plan with measurable outcomes.
            </p>
            <button
              onClick={onBookCall}
              className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[8px] bg-sand px-7 py-3.5 text-[15px] font-semibold text-[#082523] shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand focus-visible:ring-offset-2 focus-visible:ring-offset-[#303635] sm:w-auto"
            >
              Start a Conversation
              <Icon name="arrow" className="h-4 w-4 -rotate-45" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
