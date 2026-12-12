import { Icon } from '../components/icons';
import { PageId } from '../types';

interface PageProps {
  page: 'terms' | 'privacy';
  onNavigate: (page: PageId) => void;
  onOpenCookieBanner: () => void;
}

export function LegalPage({ page, onNavigate, onOpenCookieBanner }: PageProps) {
  const isTerms = page === 'terms';

  return (
    <div className="bg-ivory text-ink">
      {/* Header */}
      <section className="border-b border-[#d6c6aa] bg-[linear-gradient(115deg,#fffaf0_5%,#f4e1c1_100%)] py-14">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <h1 className="font-heading text-4xl font-bold tracking-tight text-ink md:text-5xl">
            {isTerms ? 'Terms & Conditions of Service' : 'Privacy Notice & Cookie Authorization'}
          </h1>
          <p className="mt-3 text-xs text-muted">
            Last Updated: March 2026 · Governing Entity: Nexora Inc. Global Enterprise Services
          </p>

          {/* Toggle between Terms and Privacy */}
          <div className="mt-6 flex gap-2">
            <button
              onClick={() => onNavigate('terms')}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                isTerms
                  ? 'bg-accent text-white shadow-sm'
                  : 'border border-line bg-ivory text-muted hover:border-accent hover:text-ink'
              }`}
            >
              Terms & Conditions
            </button>
            <button
              onClick={() => onNavigate('privacy')}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                !isTerms
                  ? 'bg-accent text-white shadow-sm'
                  : 'border border-line bg-ivory text-muted hover:border-accent hover:text-ink'
              }`}
            >
              Privacy & Cookie Notice
            </button>
          </div>
        </div>
      </section>

      {/* Main Legal Content */}
      <section className="mx-auto max-w-4xl px-6 py-16 text-sm leading-relaxed text-ink/90">
        {isTerms ? (
          <div className="space-y-8">
            <div>
              <h2 className="font-heading text-xl font-bold text-ink">1. Master Services Agreement Scope</h2>
              <p className="mt-2 text-muted">
                These Terms and Conditions govern all enterprise consulting engagements, technical audits, custom software engineering sprints, AI model integrations, and retainer services executed by Nexora Inc. ("Nexora") for client organizations ("Client").
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-ink">2. Intellectual Property (IP) Ownership</h2>
              <p className="mt-2 text-muted">
                Upon satisfaction of milestone invoicing, 100% of all custom software source code, bespoke algorithms, specialized prompt templates, database schemas, and written deliverables engineered specifically for Client transfer entirely to Client. Nexora retains ownership only of general pre-existing proprietary developer tooling, libraries, and foundational open-source primitives.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-ink">3. Confidentiality and Data Protection</h2>
              <p className="mt-2 text-muted">
                Both parties commit to mutual non-disclosure covenants governing proprietary source code, commercial strategies, unit economics, and customer records. Under no circumstances will Client proprietary business documents or data be used by Nexora to train, fine-tune, or calibrate public AI foundation models.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-ink">4. Service Level Agreements (SLAs) & Milestones</h2>
              <p className="mt-2 text-muted">
                All production engagements operate under defined Statement of Work (SOW) milestone schedules. Production cloud systems under Nexora SLA retainers adhere to 99.99% core infrastructure availability standards with guaranteed 1-hour critical response windows.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-ink">5. Warranty & Limitation of Liability</h2>
              <p className="mt-2 text-muted">
                Nexora warrants that all custom deliverables will perform substantially in accordance with documented SOW specifications for a warranty period of ninety (90) days following commercial production cutover.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div>
              <h2 className="font-heading text-xl font-bold text-ink">1. Privacy Notice & Data Stewardship</h2>
              <p className="mt-2 text-muted">
                Nexora respects your privacy rights and adheres strictly to the General Data Protection Regulation (GDPR), the California Consumer Privacy Act (CCPA), and global data privacy standards.
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-sage/50 p-6">
              <h3 className="font-heading text-lg font-bold text-ink">Cookie Authorization & Telemetry</h3>
              <p className="mt-2 text-xs text-muted leading-relaxed">
                We use strictly necessary cookies to ensure site security, route balancing, and authentication integrity. Additionally, with your authorization, we utilize analytics and performance cookies to gauge user journeys and improve technical documentation.
              </p>
              <div className="mt-4">
                <button
                  onClick={onOpenCookieBanner}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#006969]"
                >
                  <Icon name="cookie" className="h-3.5 w-3.5" />
                  Open Cookie Authorization Preferences
                </button>
              </div>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-ink">2. Categories of Authorized Data Collected</h2>
              <p className="mt-2 text-muted">
                • <strong>Direct Contact Inputs:</strong> Work email, executive name, project specifications, and preferred engagement models submitted through our strategy audit booking forms.
                <br />
                • <strong>Diagnostic Telemetry:</strong> Aggregated anonymous browser metadata, screen dimensions, and page response latency to ensure optimal performance across devices.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-ink">3. Zero Model Training Covenant</h2>
              <p className="mt-2 text-muted">
                When enterprise clients engage with our AI Automation & Intelligent Solutions practices, all API invocations utilize enterprise privacy tiers that forbid foundation models from storing, logging, or incorporating customer training data.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-ink">4. Your Statutory Data Rights</h2>
              <p className="mt-2 text-muted">
                You have the right to request access, rectification, portability, or complete erasure of any personal records maintained by Nexora by contacting privacy@nexora.io.
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
