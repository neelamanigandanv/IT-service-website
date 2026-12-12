import { useState } from 'react';
import { Icon } from '../components/icons';
import { PageId, CaseStudy } from '../types';
import { caseStudies } from '../data/content';

interface PageProps {
  onNavigate: (page: PageId) => void;
  onBookCall: () => void;
}

export function CaseStudiesPage({ onNavigate, onBookCall }: PageProps) {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeModal, setActiveModal] = useState<CaseStudy | null>(null);

  const filters = [
    'All',
    'Tech & Engineering',
    'AI Automation & Intelligent Solutions',
    'Digital Growth & Experience',
    'Business Growth & Consulting',
  ];

  const filtered = caseStudies.filter((c) => {
    if (selectedFilter === 'All') return true;
    return c.service === selectedFilter;
  });

  return (
    <div className="bg-ivory text-ink">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#d6c6aa] bg-[linear-gradient(115deg,#fffaf0_5%,#f4e1c1_100%)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-accent">
              <span className="h-1.5 w-5 rounded-full bg-accent" />
              VERIFIED IMPACT & TRANSFORMATION STORIES
            </p>
            <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-ink md:text-5xl lg:text-6xl">
              Proven Outcomes Across <span className="text-accent">Software, AI & Growth.</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
              Empirical evidence over speculative promises. Explore how forward-looking enterprises partner with Nexora to engineer lasting competitive advantages.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="border-b border-line bg-canvas/60 py-6">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12 flex flex-wrap items-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setSelectedFilter(f)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                selectedFilter === f
                  ? 'bg-accent text-white shadow-sm'
                  : 'border border-line bg-ivory text-muted hover:border-accent hover:text-ink'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      {/* Case Study Cards */}
      <section className="mx-auto max-w-[1320px] px-6 py-16 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-2">
          {filtered.map((study) => (
            <article
              key={study.id}
              className="rounded-3xl border border-line bg-canvas/40 p-8 transition-all hover:border-accent hover:shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                      {study.service}
                    </span>
                    <p className="text-xs text-muted mt-0.5">{study.industry}</p>
                  </div>
                  <span className="rounded-full bg-sage px-3 py-1 text-xs font-semibold text-ink">
                    {study.client}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-2xl font-bold text-ink">{study.title}</h3>

                {/* Metrics Grid */}
                <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-line bg-ivory p-5">
                  {study.impactMetrics.slice(0, 4).map((m) => (
                    <div key={m.label}>
                      <span className="font-heading text-3xl font-bold text-accent">{m.stat}</span>
                      <p className="mt-1 text-xs text-muted leading-tight">{m.label}</p>
                    </div>
                  ))}
                </div>

                {/* Challenge & Solution snippets */}
                <div className="mt-6 space-y-3 text-xs leading-relaxed">
                  <div>
                    <span className="font-semibold text-clay uppercase">THE CHALLENGE:</span>
                    <p className="text-muted mt-0.5">{study.challenge}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-accent uppercase">THE SOLUTION:</span>
                    <p className="text-muted mt-0.5">{study.solution}</p>
                  </div>
                </div>

                {/* Quote block */}
                <blockquote className="mt-6 border-l-2 border-accent pl-4 text-xs italic text-ink/80">
                  “{study.quote.text}”
                  <footer className="mt-1 font-semibold not-italic text-ink">
                    — {study.quote.author}, <span className="font-normal text-muted">{study.quote.role}</span>
                  </footer>
                </blockquote>
              </div>

              <div className="mt-8 border-t border-line pt-5 flex items-center justify-between">
                <button
                  onClick={() => setActiveModal(study)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                >
                  View full case study <Icon name="arrow" className="h-3 w-3" />
                </button>

                <button
                  onClick={onBookCall}
                  className="rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white hover:bg-[#006969]"
                >
                  Achieve Similar Results
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Case Study Modal */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-[panel-in_200ms_ease-out]"
        >
          <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-line bg-ivory p-6 md:p-10 shadow-2xl">
            <button
              onClick={() => setActiveModal(null)}
              aria-label="Close modal"
              className="absolute right-6 top-6 text-muted hover:text-ink"
            >
              <Icon name="close" className="h-6 w-6" />
            </button>

            <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">
              {activeModal.service}
            </span>

            <h2 className="mt-4 font-heading text-3xl font-bold text-ink">
              {activeModal.title}
            </h2>
            <p className="mt-1 text-xs text-muted">
              Client: <span className="font-semibold text-ink">{activeModal.client}</span> · {activeModal.industry}
            </p>

            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 border-y border-line py-5">
              {activeModal.impactMetrics.map((m) => (
                <div key={m.label}>
                  <span className="font-heading text-2xl font-bold text-accent">{m.stat}</span>
                  <p className="text-[11px] text-muted mt-0.5">{m.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-6 text-sm leading-relaxed text-ink/90">
              <div>
                <h4 className="font-heading font-semibold text-base text-clay">
                  The Enterprise Challenge:
                </h4>
                <p className="mt-2 text-muted">{activeModal.challenge}</p>
              </div>

              <div>
                <h4 className="font-heading font-semibold text-base text-accent">
                  The Nexora Engineering & Strategy Blueprint:
                </h4>
                <p className="mt-2 text-muted">{activeModal.solution}</p>
              </div>

              <div>
                <h4 className="font-heading font-semibold text-base text-ink">
                  Long-Term Commercial Outcome:
                </h4>
                <p className="mt-2 text-muted">{activeModal.outcome}</p>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-line bg-sage/60 p-6">
              <blockquote className="text-sm font-medium italic text-ink">
                “{activeModal.quote.text}”
              </blockquote>
              <p className="mt-3 text-xs font-semibold text-ink">
                {activeModal.quote.author} — <span className="font-normal text-muted">{activeModal.quote.role}</span>
              </p>
            </div>

            <div className="mt-8 flex justify-between items-center border-t border-line pt-6">
              <button
                onClick={() => setActiveModal(null)}
                className="text-xs font-semibold text-muted hover:text-ink"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setActiveModal(null);
                  onBookCall();
                }}
                className="rounded-xl bg-accent px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#006969]"
              >
                Book a Scoping Call for Your Project
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CTA Footer */}
      <section className="bg-sand py-16 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <h3 className="font-heading text-3xl font-bold text-ink">
            Ready to build your own success story?
          </h3>
          <p className="mt-3 text-sm text-muted">
            Let us evaluate your systems and prepare a clear timeline with defined deliverables and performance benchmarks.
          </p>
          <button
            onClick={onBookCall}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#006969]"
          >
            Start Your Project Conversation
            <Icon name="arrow" className="h-4 w-4 -rotate-45" />
          </button>
        </div>
      </section>
    </div>
  );
}
