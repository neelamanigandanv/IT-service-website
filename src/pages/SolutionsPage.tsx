import { Icon } from '../components/icons';
import { PageId } from '../types';

interface PageProps {
  onNavigate: (page: PageId) => void;
  onBookCall: () => void;
}

export function SolutionsPage({ onNavigate, onBookCall }: PageProps) {
  const guarantees = [
    {
      icon: 'shield' as const,
      title: 'Guaranteed Scope & SLAs',
      description:
        'Clear milestones and sprint objectives backed by priority enterprise service level agreements.',
    },
    {
      icon: 'check-circle' as const,
      title: 'Full Intellectual Property Ownership',
      description:
        'All source code, models, and custom workflows belong 100% to your organization from day one.',
    },
    {
      icon: 'compass' as const,
      title: 'Senior Embedded Specialists',
      description:
        'No junior staffing or bait-and-switch. You collaborate directly with principal architects and consultants.',
    },
  ];

  const tracks: Array<{
    number: string;
    icon: 'code' | 'spark' | 'chart' | 'compass';
    tag: string;
    title: string;
    description: string;
    pageId: PageId;
    cta: string;
  }> = [
    {
      number: '01',
      icon: 'code',
      tag: 'ENGINEERING & PLATFORMS',
      title: 'Tech & Custom Software Engineering',
      description:
        'Custom web apps, corporate platforms, eCommerce, CRM systems, AI-led products, API/legacy modernization, and cloud/DevOps/SLA support.',
      pageId: 'tech-engineering',
      cta: 'Explore Tech & Engineering',
    },
    {
      number: '02',
      icon: 'spark',
      tag: 'AUTOMATION & AI AGENTS',
      title: 'AI Automation & Intelligent Solutions',
      description:
        'Process automation, web/WhatsApp AI agents, intelligent document processing, knowledge search/copilots, smart reporting/alerts, and safe AI rollout.',
      pageId: 'ai-automation',
      cta: 'Explore AI Automation',
    },
    {
      number: '03',
      icon: 'chart',
      tag: 'DEMAND & CONVERSION',
      title: 'Digital Growth & Experience',
      description:
        'Technical SEO, performance marketing (Google, LinkedIn, Meta), conversion rate optimization (CRO), and GA4/HubSpot analytics & automation.',
      pageId: 'digital-growth',
      cta: 'Explore Digital Growth',
    },
    {
      number: '04',
      icon: 'compass',
      tag: 'STRATEGY & ROADMAPS',
      title: 'Business & Growth Consulting',
      description:
        '90-day to annual growth roadmaps, operational/bottleneck audits, and GTM & pricing strategy.',
      pageId: 'business-growth-consulting',
      cta: 'Explore Business Consulting',
    },
  ];

  const scenarios: Array<{
    number: string;
    problem: string;
    solution: string;
    pageId: PageId;
    icon: 'code' | 'spark' | 'chart' | 'compass';
  }> = [
    {
      number: '01',
      problem: 'Legacy systems, slow releases, or custom build needs',
      solution: 'Tech & Custom Software Engineering',
      pageId: 'tech-engineering',
      icon: 'code',
    },
    {
      number: '02',
      problem: 'Manual data entry, document handling, or repetitive support',
      solution: 'AI Automation & Intelligent Solutions',
      pageId: 'ai-automation',
      icon: 'spark',
    },
    {
      number: '03',
      problem: 'Low lead quality, weak conversion rates, or unclear ROI',
      solution: 'Digital Growth & Experience',
      pageId: 'digital-growth',
      icon: 'chart',
    },
    {
      number: '04',
      problem: 'Unclear priorities, pricing, or scaling plan',
      solution: 'Business & Growth Consulting',
      pageId: 'business-growth-consulting',
      icon: 'compass',
    },
  ];

  const startingOptions = [
    {
      number: '01',
      badge: 'FAST CLARITY',
      title: '14-Day Audits & Scoping',
      description: 'Clarify tech, funnels, or MVPs before committing full budget.',
    },
    {
      number: '02',
      badge: 'MILESTONE DELIVERY',
      title: 'Fixed-Scope Builds',
      description:
        'Milestone-driven delivery with clear timelines and dedicated project management.',
    },
    {
      number: '03',
      badge: 'ONGOING EXECUTION',
      title: 'Dedicated Teams & Retainers',
      description:
        'Ongoing engineering, AI, or growth execution aligned with your team.',
    },
  ];

  const scrollToAreas = () => {
    const el = document.getElementById('solution-areas');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-ivory text-ink">
      {/* =========================================================
          01 — HERO
          ========================================================= */}
      <section className="relative overflow-hidden border-b border-line bg-[linear-gradient(125deg,#fffdf7_0%,#f4e1c1_58%,#e7eee4_100%)] py-16 lg:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#173b38_0.75px,transparent_0.75px)] [background-size:28px_28px] opacity-[0.08]" />

        <div className="relative mx-auto max-w-[1320px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
                <span className="h-1.5 w-5 rounded-full bg-accent" />
                SOLUTIONS
              </p>

              <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-ink md:text-5xl lg:text-[52px] leading-[1.08]">
                Practical Solutions for Software, Automation, and Growth
              </h1>

              <p className="mt-6 text-base leading-relaxed text-muted md:text-lg max-w-2xl">
                Choose the solution area that matches your business bottleneck—from custom engineering and AI workflows to demand capture and roadmaps.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  onClick={onBookCall}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition hover:bg-[#006969]"
                >
                  Start a Conversation
                  <Icon name="arrow" className="h-4 w-4 -rotate-45" />
                </button>
                <button
                  onClick={scrollToAreas}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line bg-ivory/90 px-6 py-3.5 text-sm font-semibold text-ink transition hover:border-accent hover:bg-sage"
                >
                  See Solution Areas
                  <Icon name="arrow-down" className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right: Dark Problem-to-Track Routing Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#23433e] bg-[#102421] p-6 text-white shadow-2xl">
                <p className="text-[11px] font-mono uppercase tracking-widest text-emerald-300 mb-4">
                  SOLUTIONS ROUTER · 4 CORE TRACKS
                </p>
                <div className="space-y-3">
                  {tracks.map((track) => (
                    <button
                      key={track.number}
                      onClick={() => onNavigate(track.pageId)}
                      className="group w-full text-left flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition hover:border-emerald-400/50 hover:bg-white/10"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/25 text-emerald-300">
                          <Icon name={track.icon} className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white truncate group-hover:text-emerald-300 transition-colors">
                            {track.title}
                          </p>
                          <p className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
                            {track.tag}
                          </p>
                        </div>
                      </div>
                      <Icon
                        name="chevron-right"
                        className="h-4 w-4 shrink-0 text-zinc-400 group-hover:translate-x-0.5 group-hover:text-emerald-300 transition-all"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          3-POINT ENTERPRISE ASSURANCE STRIP (One Row Below Hero)
          ========================================================= */}
      <section className="border-b border-line bg-[#f0f2e9] py-10">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {guarantees.map((item, idx) => (
              <div
                key={item.title}
                className={`flex items-start gap-4 ${
                  idx < guarantees.length - 1 ? 'md:border-r md:border-line md:pr-6' : ''
                }`}
              >
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-heading text-base font-bold text-ink">{item.title}</h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          02 — SOLUTION AREAS (4 Core Tracks)
          ========================================================= */}
      <section id="solution-areas" className="border-b border-line bg-canvas py-16 lg:py-24 scroll-mt-20">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
              <span className="h-1.5 w-5 rounded-full bg-accent" />
              WHAT WE SOLVE
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-[42px] leading-tight">
              Core Solution Areas
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Four focused tracks designed to address distinct operational and growth goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tracks.map((track) => (
              <article
                key={track.number}
                className="group rounded-2xl border border-line bg-ivory p-8 shadow-sm transition-all hover:border-accent hover:shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                      <Icon name={track.icon} className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-line bg-canvas px-3 py-1 font-mono text-[11px] font-bold text-muted">
                      TRACK {track.number}
                    </span>
                  </div>

                  <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                    {track.tag}
                  </p>
                  <h3 className="mt-1.5 font-heading text-2xl font-bold text-ink group-hover:text-accent transition-colors">
                    {track.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{track.description}</p>
                </div>

                <div className="mt-8 pt-5 border-t border-line flex items-center justify-between">
                  <button
                    onClick={() => onNavigate(track.pageId)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
                  >
                    <span>{track.cta}</span>
                    <Icon name="arrow" className="h-4 w-4 -rotate-45 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </button>
                  <button
                    onClick={onBookCall}
                    className="text-xs font-medium text-muted hover:text-ink"
                  >
                    Scope this track
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          03 — COMMON BUSINESS SCENARIOS (Problem-to-Solution Match)
          ========================================================= */}
      <section className="border-b border-line bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
              <span className="h-1.5 w-5 rounded-full bg-accent" />
              BY SCENARIO
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-ink md:text-4xl lg:text-[42px] leading-tight">
              Start With the Problem You Need Solved
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Match what is slowing your team down today to the right solution track.
            </p>
          </div>

          <div className="space-y-4">
            {scenarios.map((item) => (
              <button
                key={item.number}
                onClick={() => onNavigate(item.pageId)}
                className="group w-full text-left rounded-2xl border border-line bg-canvas/60 p-6 transition-all hover:border-accent hover:bg-ivory hover:shadow-md flex flex-col md:flex-row md:items-center md:justify-between gap-4"
              >
                <div className="flex items-start md:items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted">
                      SCENARIO {item.number}
                    </span>
                    <p className="mt-0.5 font-heading text-base font-bold text-ink md:text-lg">
                      {item.problem}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 md:shrink-0 pl-14 md:pl-0">
                  <span className="inline-flex items-center gap-2 rounded-xl border border-accent/25 bg-accent/10 px-4 py-2 text-xs font-bold text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                    <span>→ {item.solution}</span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          04 — HOW ENGAGEMENTS TYPICALLY START
          ========================================================= */}
      <section className="bg-ink py-16 lg:py-24 text-ivory">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-sand">
              <span className="h-1.5 w-5 rounded-full bg-sand" />
              STARTING OPTIONS
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-[42px] leading-tight">
              Flexible Ways to Move Forward
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#c0d4c8]">
              Begin with a focused assessment or step straight into structured delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {startingOptions.map((opt) => (
              <div
                key={opt.number}
                className="rounded-2xl border border-[#2c534c] bg-[#132e2a] p-7 flex flex-col justify-between transition-all hover:border-sand/70"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-sand/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-sand">
                      {opt.badge}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#89a99d]">
                      {opt.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-bold text-white">
                    {opt.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#c0d4c8]">
                    {opt.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          05 — FOOTER CTA
          ========================================================= */}
      <section className="relative overflow-hidden bg-[#112c29] py-16 text-white lg:py-20 border-t border-white/10">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 -bottom-32 h-96 w-96 rounded-full bg-[#18534f]/30 blur-3xl" />

        <div className="relative mx-auto max-w-[1320px] px-6 lg:px-12 text-center">
          <div className="max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-400">
              NEXT STEP
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-white md:text-4xl leading-tight">
              Need Help Picking the Right Solution?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-300">
              Share your current goals and challenges in a short call with our team.
            </p>
            <div className="mt-8 flex justify-center">
              <button
                onClick={onBookCall}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:bg-[#006969] hover:shadow-xl"
              >
                Book a Discovery Call
                <Icon name="arrow" className="h-4 w-4 -rotate-45" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
