import { Icon } from '../components/icons';
import type { PageId } from '../types';
import { getBusinessGrowthCaseStudy } from '../data/businessGrowthCaseStudies';

interface Props {
  slug: string;
  onNavigate: (page: PageId, slug?: string) => void;
}

const articleSections = [
  { id: 'challenge', n: '1', label: 'Challenge', key: 'challenge' as const },
  { id: 'approach', n: '2', label: 'Approach', key: 'approach' as const },
  { id: 'solution', n: '3', label: 'Solution', key: 'solution' as const },
  { id: 'results', n: '4', label: 'Results', key: 'results' as const },
  { id: 'next-steps', n: '5', label: 'Next steps', key: 'nextSteps' as const },
];

export function BusinessGrowthCaseStudyPage({ slug, onNavigate }: Props) {
  const cs = getBusinessGrowthCaseStudy(slug);

  if (!cs) {
    return (
      <div className="bg-white px-6 py-24 text-[#102a28]">
        <div className="mx-auto max-w-[720px] text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-accent">Case study</p>
          <h1 className="mt-4 font-heading text-4xl font-bold tracking-[-0.02em]">Case study not found</h1>
          <button
            onClick={() => onNavigate('business-growth-consulting')}
            className="mt-8 inline-flex items-center gap-2 rounded-[10px] bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-[#006a6a]"
          >
            Back to Business Growth &amp; Consulting
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white text-[#102a28]">
      <section className="border-b border-[#e7e2d8] bg-[#fbfaf7]">
        <div className="mx-auto w-full max-w-[1280px] px-6 py-10 lg:px-10 lg:py-14">
          <button
            onClick={() => onNavigate('business-growth-consulting')}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#3f5653] transition hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <span aria-hidden="true">←</span>
            Back to Business Growth &amp; Consulting
          </button>

          <p className="mt-10 text-[12px] font-bold uppercase tracking-[0.18em] text-accent">
            Case study <span className="mx-2 text-[#b8c8c4]">·</span> Illustrative example
          </p>
          <h1 className="mt-5 max-w-[980px] font-heading text-[38px] font-bold leading-[1.08] tracking-[-0.03em] text-[#102a28] sm:text-[52px] lg:text-[60px]">
            {cs.title}
          </h1>

          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start lg:gap-14">
            <div className="overflow-hidden rounded-[14px] border border-[#e7e2d8] bg-[#efece6]">
              <img
                src={cs.image}
                alt={cs.imageAlt}
                loading="eager"
                decoding="async"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>

            <div className="lg:pt-2">
              <p className="max-w-[560px] text-[18px] leading-[1.85] text-[#344a46] sm:text-[20px]">{cs.intro}</p>
              <div className="mt-10 grid gap-8 sm:grid-cols-2 sm:gap-10">
                {cs.highlights.map((h) => (
                  <div key={h.label} className="border-t border-[#dcd6c8] pt-5">
                    <p className="font-heading text-[40px] font-bold leading-none tracking-[-0.03em] text-[#102a28] sm:text-[46px]">{h.value}</p>
                    <p className="mt-3 text-[15px] leading-[1.7] text-[#5a6a67]">{h.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1280px] px-6 py-12 lg:px-10 lg:py-16">
        <div className="h-px w-full bg-[#e7e2d8]" />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="border-b border-[#e7e2d8] pb-8">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#6a7a76]">In this article</p>
              <nav aria-label="Article sections" className="mt-5 space-y-1">
                {articleSections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="group flex items-start gap-4 rounded-md px-1 py-2 text-[15px] text-[#344a46] transition hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span className="w-5 shrink-0 font-mono text-[12px] text-[#8a9894] group-hover:text-accent">{s.n}.</span>
                    <span className="leading-6">{s.label}</span>
                  </a>
                ))}
              </nav>
            </div>

            <dl className="space-y-6 pt-8">
              <div>
                <dt className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#6a7a76]">Client</dt>
                <dd className="mt-2 text-[16px] leading-7 text-[#102a28]">{cs.client}</dd>
              </div>
              <div>
                <dt className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#6a7a76]">Industry</dt>
                <dd className="mt-2 text-[16px] leading-7 text-[#102a28]">{cs.industry}</dd>
              </div>
              <div>
                <dt className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#6a7a76]">Services</dt>
                <dd className="mt-2 text-[16px] leading-7 text-[#102a28]">{cs.services}</dd>
              </div>
            </dl>
          </aside>

          <article className="min-w-0">
            <div className="space-y-12">
              {articleSections.map((s) => (
                <section key={s.id} id={s.id} className="scroll-mt-28 border-b border-[#ece8df] pb-10 last:border-b-0 last:pb-0">
                  <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-accent">0{s.n} / {s.label}</p>
                  <h2 className="mt-3 font-heading text-[30px] font-bold tracking-[-0.02em] text-[#102a28] sm:text-[34px]">{s.label}</h2>
                  <p className="mt-5 max-w-[760px] text-[17px] leading-[1.9] text-[#344a46]">{cs[s.key]}</p>
                </section>
              ))}
            </div>

            <section className="mt-14 border-t border-[#ece8df] pt-12">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-accent">Before &amp; after</p>
              <h2 className="mt-3 font-heading text-[30px] font-bold tracking-[-0.02em] text-[#102a28]">What changed</h2>
              <div className="mt-6 overflow-x-auto rounded-[12px] border border-[#e7e2d8]">
                <table className="w-full min-w-[520px] border-collapse text-left">
                  <thead>
                    <tr className="bg-[#f6f3ea] text-[13px] font-semibold uppercase tracking-[0.08em] text-[#344a46]">
                      <th className="px-5 py-4">Before</th>
                      <th className="px-5 py-4">After</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cs.beforeAfter.map((row) => (
                      <tr key={row.before} className="border-t border-[#e7e2d8] text-[15px] text-[#344a46]">
                        <td className="px-5 py-4 leading-7">{row.before}</td>
                        <td className="px-5 py-4 leading-7 font-medium text-[#102a28]">{row.after}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-10 rounded-[14px] border border-[#d7e7e1] bg-[#f3f8f6] px-6 py-7 sm:px-8">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-accent">Key takeaway</p>
              <p className="mt-3 max-w-[760px] text-[20px] leading-[1.7] text-[#102a28]">{cs.takeaway}</p>
            </section>

            <section className="mt-12 rounded-[16px] border border-[#e7e2d8] bg-[#fbfaf7] px-6 py-8 sm:px-8 sm:py-10">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-accent">Next step</p>
              <h2 className="mt-3 font-heading text-[30px] font-bold tracking-[-0.02em] text-[#102a28] sm:text-[34px]">Planning something similar?</h2>
              <p className="mt-4 max-w-[620px] text-[16px] leading-[1.8] text-[#4f615e]">
                Tell us what you’re working on. We’ll help you find a practical next step.
              </p>
              <button
                onClick={() => onNavigate('contact')}
                className="mt-7 inline-flex items-center gap-2 rounded-[10px] bg-accent px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(0,128,128,0.18)] transition hover:bg-[#006a6a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                Talk to us
                <Icon name="arrow" className="h-4 w-4 -rotate-45" />
              </button>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
