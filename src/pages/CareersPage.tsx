import { useState } from 'react';
import { Icon } from '../components/icons';
import { PageId, CareerRole } from '../types';
import { careerRoles } from '../data/content';

interface PageProps {
  onNavigate: (page: PageId) => void;
  onBookCall: () => void;
}

export function CareersPage({ onNavigate }: PageProps) {
  const [selectedRole, setSelectedRole] = useState<CareerRole | null>(null);
  const [applied, setApplied] = useState(false);
  const [departmentFilter, setDepartmentFilter] = useState('All');

  const departments = ['All', 'Engineering', 'AI & Automation', 'Digital Growth', 'Strategy & Consulting'];

  const filteredRoles = careerRoles.filter((r) => {
    if (departmentFilter === 'All') return true;
    return r.department === departmentFilter;
  });

  return (
    <div className="bg-ivory text-ink">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#d6c6aa] bg-[linear-gradient(115deg,#fffaf0_5%,#f4e1c1_100%)] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">
              <span className="h-2 w-2 rounded-full bg-accent animate-ping" />
              WE ARE HIRING ACROSS ALL HUBS
            </span>
            <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-ink md:text-5xl lg:text-6xl">
              Build Systems That Define <span className="text-accent">Enterprise Scale.</span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
              Join a team of senior engineers, AI architects, and growth strategists solving high-concurrency challenges with zero bureaucracy and maximum ownership.
            </p>
          </div>
        </div>
      </section>

      {/* Culture & Perks */}
      <section className="border-b border-line bg-[#f0f2e9] py-14">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <div className="grid gap-6 md:grid-cols-4">
            <div className="p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <Icon name="globe" className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-heading font-semibold text-ink text-base">Remote-First Culture</h3>
              <p className="mt-1 text-xs text-muted leading-relaxed">
                Work from anywhere with flexible asynchronous hours and home office stipends.
              </p>
            </div>

            <div className="p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <Icon name="code" className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-heading font-semibold text-ink text-base">Modern Tech Stack</h3>
              <p className="mt-1 text-xs text-muted leading-relaxed">
                Work with TypeScript, React 19, Go, Python, and private multi-agent LLM systems.
              </p>
            </div>

            <div className="p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <Icon name="star" className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-heading font-semibold text-ink text-base">Transparent Growth</h3>
              <p className="mt-1 text-xs text-muted leading-relaxed">
                Flat hierarchies, clear promotion criteria, and generous performance profit-sharing.
              </p>
            </div>

            <div className="p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <Icon name="briefcase" className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-heading font-semibold text-ink text-base">Health & Rest</h3>
              <p className="mt-1 text-xs text-muted leading-relaxed">
                Comprehensive global health coverage, parental leave, and unlimited paid time off.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Open Roles Listing */}
      <section className="mx-auto max-w-[1320px] px-6 py-20 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-line pb-6">
          <div>
            <h2 className="font-heading text-3xl font-bold text-ink">Open Opportunities</h2>
            <p className="mt-1 text-sm text-muted">Find your next career chapter at Nexora.</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setDepartmentFilter(dept)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  departmentFilter === dept
                    ? 'bg-accent text-white shadow-sm'
                    : 'border border-line bg-ivory text-muted hover:border-accent hover:text-ink'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 space-y-4">
          {filteredRoles.map((role) => (
            <div
              key={role.id}
              className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-line bg-canvas/40 p-6 transition-all hover:border-accent hover:shadow-md"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-heading text-lg font-bold text-ink">{role.title}</h3>
                  <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                    {role.department}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-muted">
                  <span>{role.location}</span>
                  <span>·</span>
                  <span>{role.type}</span>
                  <span>·</span>
                  <span>{role.experience}</span>
                </div>
                <p className="mt-2 text-xs text-muted leading-relaxed max-w-2xl">{role.description}</p>
              </div>

              <button
                onClick={() => {
                  setSelectedRole(role);
                  setApplied(false);
                }}
                className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-accent px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#006969]"
              >
                View Role Details & Apply
                <Icon name="arrow" className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Role Details & Application Modal */}
      {selectedRole && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-[panel-in_200ms_ease-out]"
        >
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-line bg-ivory p-6 md:p-8 shadow-2xl">
            <button
              onClick={() => setSelectedRole(null)}
              aria-label="Close modal"
              className="absolute right-6 top-6 text-muted hover:text-ink"
            >
              <Icon name="close" className="h-5 w-5" />
            </button>

            <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">
              {selectedRole.department}
            </span>

            <h3 className="mt-3 font-heading text-2xl font-bold text-ink">{selectedRole.title}</h3>
            <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted">
              <span>{selectedRole.location}</span>
              <span>·</span>
              <span>{selectedRole.type}</span>
              <span>·</span>
              <span>{selectedRole.experience}</span>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-muted">{selectedRole.description}</p>

            <div className="mt-6 space-y-4">
              <div>
                <h4 className="font-semibold text-xs text-ink uppercase tracking-wider">
                  Key Responsibilities:
                </h4>
                <ul className="mt-2 space-y-1.5 text-xs text-muted">
                  {selectedRole.responsibilities.map((r, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Icon name="check" className="mt-0.5 h-3.5 w-3.5 text-accent shrink-0" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-xs text-ink uppercase tracking-wider">
                  Requirements & Qualifications:
                </h4>
                <ul className="mt-2 space-y-1.5 text-xs text-muted">
                  {selectedRole.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Icon name="check" className="mt-0.5 h-3.5 w-3.5 text-accent shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Application form simulation */}
            <div className="mt-8 border-t border-line pt-6">
              {applied ? (
                <div className="rounded-xl bg-sage p-4 text-center">
                  <p className="text-sm font-semibold text-accent">
                    ✓ Application Received!
                  </p>
                  <p className="text-xs text-muted mt-1">
                    Thank you for applying. Our talent leads will review your portfolio and reply within 48 hours.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setApplied(true);
                  }}
                  className="space-y-3"
                >
                  <p className="text-xs font-semibold text-ink">Submit Quick Application:</p>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      required
                      placeholder="Your Full Name"
                      className="rounded-xl border border-line bg-canvas/40 px-3.5 py-2 text-xs text-ink outline-none focus:border-accent"
                    />
                    <input
                      required
                      type="email"
                      placeholder="Email Address"
                      className="rounded-xl border border-line bg-canvas/40 px-3.5 py-2 text-xs text-ink outline-none focus:border-accent"
                    />
                  </div>
                  <input
                    placeholder="LinkedIn or GitHub Profile URL"
                    className="w-full rounded-xl border border-line bg-canvas/40 px-3.5 py-2 text-xs text-ink outline-none focus:border-accent"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-accent py-2.5 text-xs font-semibold text-white shadow-md hover:bg-[#006969]"
                  >
                    Send Application to Engineering Leads
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
