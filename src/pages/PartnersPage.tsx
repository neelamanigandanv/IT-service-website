import { useState } from 'react';
import { Icon } from '../components/icons';
import { PageId } from '../types';
import { partnerTiers } from '../data/content';

interface PageProps {
  onNavigate: (page: PageId) => void;
  onBookCall: () => void;
}

export function PartnersPage({ onNavigate }: PageProps) {
  const [registered, setRegistered] = useState(false);

  return (
    <div className="bg-ivory text-ink">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#d6c6aa] bg-[linear-gradient(115deg,#fffaf0_5%,#f4e1c1_100%)] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">
              TECHNOLOGY & ALLIANCE NETWORK
            </span>
            <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-ink md:text-5xl lg:text-6xl">
              Collaborating with the Worldâ€™s <span className="text-accent">Leading Platforms.</span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
              Nexora partners with industry-defining cloud infrastructure providers, AI research institutes, and CRM leaders to engineer seamless, best-of-breed enterprise solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Partner Tiers */}
      <section className="mx-auto max-w-[1320px] px-6 py-20 lg:px-12 space-y-16">
        {partnerTiers.map((tier) => (
          <div key={tier.category}>
            <div className="border-b border-line pb-4">
              <h2 className="font-heading text-2xl font-bold text-ink">{tier.category}</h2>
              <p className="mt-1 text-xs text-muted">{tier.description}</p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {tier.partners.map((partner) => (
                <div
                  key={partner.name}
                  className="rounded-2xl border border-line bg-canvas/40 p-6 transition hover:border-accent hover:shadow-md flex flex-col justify-between"
                >
                  <div>
                    <span className="rounded-full bg-sage px-2.5 py-0.5 text-[10px] font-semibold text-ink">
                      {partner.tag}
                    </span>
                    <h3 className="mt-3 font-heading text-xl font-bold text-ink">{partner.name}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted">{partner.description}</p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-line/70 flex items-center justify-between text-xs text-accent font-semibold">
                    <span>Certified Integration</span>
                    <Icon name="check" className="h-4 w-4" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Become a Partner Form */}
      <section className="border-t border-line bg-[#f8f5ed] py-20">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                ECOSYSTEM ALLIANCES
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-ink md:text-4xl">
                Become a Nexora Solutions or Co-Sell Partner
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Are you an enterprise technology provider, private equity operating group, or specialized software vendor? Join our alliance network to build joint solutions and expand enterprise reach.
              </p>

              <div className="mt-8 space-y-3 text-xs text-ink font-medium">
                <div className="flex items-center gap-2">
                  <Icon name="check" className="h-4 w-4 text-accent" />
                  <span>Joint technical solution roadmaps and certified integrations</span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="check" className="h-4 w-4 text-accent" />
                  <span>Referral fee structures and co-selling opportunities</span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="check" className="h-4 w-4 text-accent" />
                  <span>Dedicated partner architect support and quarterly reviews</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-line bg-ivory p-8 shadow-xl">
              {registered ? (
                <div className="py-12 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 text-accent mx-auto">
                    <Icon name="check" className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-bold text-ink">
                    Partner Inquiry Received
                  </h3>
                  <p className="mt-2 text-xs text-muted max-w-sm mx-auto">
                    Our Alliance Director will review your ecosystem proposal and get in touch within 2 business days.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setRegistered(true);
                  }}
                  className="space-y-4"
                >
                  <h3 className="font-heading text-xl font-bold text-ink">
                    Apply for Partner Alliance
                  </h3>
                  <p className="text-xs text-muted">Submit your company details for review.</p>

                  <div className="grid grid-cols-2 gap-3">
                    <label className="text-xs font-medium text-ink">
                      Organization Name
                      <input
                        required
                        placeholder="Company Inc."
                        className="mt-1 w-full rounded-xl border border-line bg-canvas/40 px-3.5 py-2 text-xs outline-none focus:border-accent"
                      />
                    </label>
                    <label className="text-xs font-medium text-ink">
                      Website URL
                      <input
                        required
                        placeholder="company.com"
                        className="mt-1 w-full rounded-xl border border-line bg-canvas/40 px-3.5 py-2 text-xs outline-none focus:border-accent"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <label className="text-xs font-medium text-ink">
                      Contact Name
                      <input
                        required
                        placeholder="Jordan Lee"
                        className="mt-1 w-full rounded-xl border border-line bg-canvas/40 px-3.5 py-2 text-xs outline-none focus:border-accent"
                      />
                    </label>
                    <label className="text-xs font-medium text-ink">
                      Work Email
                      <input
                        required
                        type="email"
                        placeholder="jordan@company.com"
                        className="mt-1 w-full rounded-xl border border-line bg-canvas/40 px-3.5 py-2 text-xs outline-none focus:border-accent"
                      />
                    </label>
                  </div>

                  <label className="block text-xs font-medium text-ink">
                    Alliance Category
                    <select className="mt-1 w-full rounded-xl border border-line bg-canvas/40 px-3 py-2 text-xs outline-none focus:border-accent">
                      <option>Cloud & Infrastructure Platform</option>
                      <option>Artificial Intelligence & Data Provider</option>
                      <option>Enterprise SaaS & CRM Ecosystem</option>
                      <option>Private Equity / Advisory Partner</option>
                    </select>
                  </label>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-accent py-3 text-xs font-semibold text-white shadow-md transition hover:bg-[#006969]"
                  >
                    Submit Alliance Application
                  </button>
              <p className="mt-4 text-center font-sans text-[12px] leading-[1.7] text-muted">By submitting, you agree to our <button type="button" onClick={() => onNavigate('terms')} className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">Terms &amp; Conditions</button> and <button type="button" onClick={() => onNavigate('privacy')} className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">Privacy Policy</button>.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

