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

function splitCaseTitle(title: string) {
  const parts = title.split(':');
  if (parts.length > 1) return { name: parts[0].trim(), rest: parts.slice(1).join(':').trim() };
  return { name: title, rest: '' };
}

function CaseStudyDetail({ study, onNavigate }: { study: CaseStudy; onNavigate: (page: PageId, slug?: string) => void }) {
  useMeta(`${study.title} | Nexora Case Study`, study.challenge);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'auto' }); }, [study.id]);

  const cover = study.detailHeroImage || coverFor(study.id);
  const heroAlt = study.detailHeroImageAlt || `${study.title} project visual`;
  const title = splitCaseTitle(study.title);
  const intro = study.detailIntro || study.challenge;
  const overview = study.overviewParagraphs?.length ? study.overviewParagraphs : [study.challenge, study.approach].filter(Boolean);
  const overviewSide = study.overviewSideParagraphs?.length ? study.overviewSideParagraphs : (study.solution ? [study.solution] : []);
  const challengeIntro = study.challengeIntro || '';
  const challengePoints = study.challengePoints?.length ? study.challengePoints : [];
  const solutionIntro = study.solutionIntro || '';
  const solutionSteps = study.solutionSteps?.length ? study.solutionSteps : [];
  const solutionExtra = study.solutionExtra?.length ? study.solutionExtra : [];
  const solutionImage = study.solutionImage || coverFor(study.id);
  const solutionImageAlt = study.solutionImageAlt || `${study.title} solution visual`;
  const resultMetrics = [
    study.impactMetrics[2] || study.impactMetrics[0],
    study.impactMetrics[0] && study.impactMetrics[0] !== (study.impactMetrics[2] || study.impactMetrics[0])
      ? study.impactMetrics[0]
      : study.impactMetrics[1],
  ].filter(Boolean);
  const hasStructured = challengePoints.length > 0 || solutionSteps.length > 0;
  const tools = study.techStack?.length ? `Tools used: ${study.techStack.join(', ')}.` : '';

  return (
    <div className="bg-[#f8f9f9] pt-[96px] text-[#23282a] sm:pt-[104px]" style={{ fontFamily: '"Fira Sans", system-ui, sans-serif' }}>
      <div className="mx-auto w-full max-w-[1680px] px-6 sm:px-10 lg:px-16 xl:px-24">
        <article aria-label="Case study overview" className="border-b border-[#d9dddd] pb-12 pt-6 sm:pt-8 lg:pb-16 lg:pt-10">
          <div className="mb-6 flex flex-col gap-3 sm:mb-8">
            <button
              onClick={() => onNavigate('case-studies')}
              className="inline-flex w-fit items-center gap-2 text-[13px] font-medium text-[#5f6769] transition hover:text-[#0d8a8f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d8a8f] focus-visible:ring-offset-2"
            >
              <span aria-hidden="true">←</span>
              Back to Case Studies
            </button>
            <h1 className="max-w-[920px] text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#23282a] sm:text-[36px] lg:text-[42px]">
              {study.title}
            </h1>
          </div>

          <div className="relative lg:py-6">
            <div
              className="pointer-events-none absolute inset-y-2.5 left-5 right-5 z-10 hidden border border-[#23282a] lg:block"
              aria-hidden="true"
            />

            <div className="relative h-[240px] overflow-hidden bg-[#dfe6e6] sm:h-[360px] lg:h-[440px] xl:h-[470px]">
              <Img src={cover} alt={heroAlt} eager className="h-full w-full object-cover object-center" />
            </div>

            <div className="relative z-20 bg-[rgba(11,108,115,0.92)] px-6 py-7 text-white shadow-[0_12px_34px_rgba(16,42,40,0.14)] sm:px-8 sm:py-8 lg:absolute lg:inset-y-0 lg:right-4 lg:flex lg:w-[410px] lg:flex-col lg:justify-center lg:px-9 lg:py-8 xl:w-[440px]">
              <p className="text-[12px] font-medium tracking-[0.02em] text-[#d7f2f2]">
                Case Studies / {study.service}
              </p>
              <p className="mt-3 text-[30px] font-bold uppercase leading-[1.08] tracking-[-0.01em] text-white sm:text-[34px] xl:text-[38px]">
                {title.name}
                <br />
                Case Study
              </p>
              <span className="mt-4 block h-[3px] w-12 bg-[#14e8c4]" aria-hidden="true" />
              <p className="mt-4 max-w-[42ch] text-[14px] leading-[1.68] text-white/95 sm:text-[15px] lg:max-w-none">{intro}</p>

              {(study.client || study.industry || study.service) ? (
                <dl className="mt-7 border-t border-white/20 text-[13px]">
                  {study.client ? (
                    <div className="flex items-center justify-between gap-4 border-b border-white/20 py-2.5">
                      <dt className="text-white/75">Client</dt>
                      <dd className="text-right font-semibold text-white">{study.client}</dd>
                    </div>
                  ) : null}
                  {study.industry ? (
                    <div className="flex items-center justify-between gap-4 border-b border-white/20 py-2.5">
                      <dt className="text-white/75">Industry</dt>
                      <dd className="text-right font-semibold text-white">{study.industry}</dd>
                    </div>
                  ) : null}
                  {study.service ? (
                    <div className="flex items-center justify-between gap-4 border-b border-white/20 py-2.5">
                      <dt className="text-white/75">Service</dt>
                      <dd className="text-right font-semibold text-white">{study.service}</dd>
                    </div>
                  ) : null}
                </dl>
              ) : null}
            </div>
          </div>

          <section className="pt-10 lg:pt-14">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
              <div className="max-w-[760px]">
                <h2 className="text-[34px] font-semibold leading-[1.2] text-[#23282a] sm:text-[40px]">Overview</h2>
                <div className="mt-6 space-y-4 text-[15px] leading-[1.85] text-[#5f6769]">
                  {overview.map((p, i) => <p key={i}>{p}</p>)}
                </div>
              </div>
              <div className="max-w-[760px] lg:pt-16">
                <div className="space-y-4 text-[15px] leading-[1.85] text-[#5f6769]">
                  {overviewSide.map((p, i) => <p key={i}>{p}</p>)}
                </div>
              </div>
            </div>
          </section>
        </article>

        <article aria-label="Case study details" className="py-12 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
            <div className="max-w-[760px]">
              <h2 className="text-[34px] font-semibold leading-[1.2] text-[#23282a] sm:text-[40px]">Challenge</h2>
              {challengeIntro ? <p className="mt-4 text-[15px] leading-[1.85] text-[#5f6769]">{challengeIntro}</p> : null}
              {challengePoints.length > 0 ? (
                <ol className="mt-8 list-none">
                  {challengePoints.map((point, i) => (
                    <li key={point.title} className="flex gap-4 border-b border-[#d5d8d9] py-4 last:border-b-0 sm:gap-5">
                      <span className={`grid h-[84px] w-12 flex-none place-items-center text-[28px] font-semibold text-white ${i === 0 ? 'bg-[#0d8a8f]' : i === 1 ? 'bg-[#3a3f40]' : 'bg-[#a5aaab]'}`}>{i + 1}</span>
                      <div className="pt-1">
                        <h3 className="mb-1.5 text-[20px] font-semibold leading-[1.25] text-[#0d8a8f]">{point.title}</h3>
                        <p className="text-[14px] leading-[1.75] text-[#5f6769]">{point.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-6 text-[15px] leading-[1.85] text-[#5f6769]">{study.challenge}</p>
              )}

              <section className="mt-10 bg-[#0d8a8f] px-6 py-8 text-white sm:px-8 sm:py-9">
                <h2 className="text-[34px] font-semibold leading-[1.2] text-white sm:text-[40px]">Results</h2>
                <p className="mt-5 max-w-[680px] text-[15px] leading-[1.85] text-white/95">{study.outcome}</p>
                {resultMetrics.length > 0 ? (
                  <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    {resultMetrics.map((metric, idx) => (
                      <div key={metric.label} className="flex items-center gap-4 text-white">
                        {idx === 0 ? (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="h-12 w-12 shrink-0 border-2 border-white p-2">
                            <path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H3c0 4 2 5 4 5M17 6h4c0 4-2 5-4 5M12 14v5M8 20h8" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="h-12 w-12 shrink-0 border-2 border-white p-2">
                            <path d="M3 17l6-6 4 4 8-8" />
                            <path d="M15 7h6v6" />
                          </svg>
                        )}
                        <div>
                          <b className="block text-[36px] font-bold leading-none sm:text-[40px]">{metric.stat}</b>
                          <span className="mt-1.5 block text-[14px] font-medium leading-snug text-white/95">{metric.label}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}
              </section>
            </div>

            <div className="max-w-[760px]">
              <figure className="mb-8 overflow-hidden bg-[#dfe6e6]">
                <Img src={solutionImage} alt={solutionImageAlt} className="aspect-[16/8] h-full w-full object-cover" />
              </figure>
              <h2 className="text-[34px] font-semibold leading-[1.2] text-[#23282a] sm:text-[40px]">Solution</h2>
              {solutionIntro ? <p className="mt-4 text-[15px] leading-[1.85] text-[#5f6769]">{solutionIntro}</p> : <p className="mt-4 text-[15px] leading-[1.85] text-[#5f6769]">{study.solution}</p>}
              {solutionSteps.length > 0 ? (
                <ol className="mt-8 list-none">
                  {solutionSteps.map((step, i) => (
                    <li key={step.title} className="flex gap-4 border-b border-[#d5d8d9] py-4 last:border-b-0 sm:gap-5">
                      <span className={`grid h-[84px] w-12 flex-none place-items-center text-[28px] font-semibold text-white ${i === 0 ? 'bg-[#0d8a8f]' : i === 1 ? 'bg-[#3a3f40]' : 'bg-[#a5aaab]'}`}>{i + 1}</span>
                      <div className="pt-1">
                        <h3 className="mb-1.5 text-[20px] font-semibold leading-[1.25] text-[#0d8a8f]">{step.title}</h3>
                        <p className="text-[14px] leading-[1.75] text-[#5f6769]">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              ) : null}
              <div className="mt-6 space-y-4">
                {solutionExtra.map((p, i) => <p key={i} className="text-[15px] leading-[1.85] text-[#5f6769]">{p}</p>)}
                {tools ? <p className="text-[15px] leading-[1.85] text-[#5f6769]">{tools}</p> : null}
                {!hasStructured && study.approach ? <p className="text-[15px] leading-[1.85] text-[#5f6769]"><span className="font-semibold text-[#23282a]">Approach:</span> {study.approach}</p> : null}
              </div>
            </div>
          </div>
        </article>
      </div>

      <div className="border-t border-[#cfd5d5] bg-[#d6d8d9]">
        <div className="mx-auto grid w-full max-w-[1680px] gap-6 px-6 py-8 sm:px-10 md:grid-cols-2 md:items-center lg:px-16 xl:px-24">
          <p className="text-[14px] leading-[1.7] text-[#23282a]">Global Delivery: US · UK · Europe · APAC</p>
          <div className="md:justify-self-end">
            <button onClick={() => onNavigate('contact')} className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d8a8f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#d6d8d9]">
              <span className="block text-[18px] font-semibold text-[#23282a]">Start a conversation</span>
              <span className="mt-1 block text-[24px] font-semibold leading-[1.2] text-[#0d8a8f]">Contact Nexora</span>
            </button>
          </div>
        </div>
      </div>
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
  if (slug && study) return <CaseStudyDetail study={study} onNavigate={onNavigate} />;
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
              <span className="font-normal italic tracking-[-0.01em] text-[#F7EAD2]" style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}>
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


