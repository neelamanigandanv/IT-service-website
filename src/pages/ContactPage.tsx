import { useState } from 'react';
import { Icon } from '../components/icons';
import { PageId } from '../types';

const priorities = [
  'Software & Platform Scale',
  'AI & Workflow Automation',
  'Demand, Conversion & ROI',
  'Strategy, Audits & Roadmaps',
];

const engagementOptions = [
  { value: 'Defined scope' },
  { value: 'Ongoing partnership' },
  { value: 'Outcome based' },
];

interface PageProps {
  onNavigate: (page: PageId) => void;
}

const field =
  'mt-2 min-h-12 w-full rounded-xl border border-[#ccbca3] bg-ivory px-4 py-3 text-sm text-ink transition-[border-color,box-shadow] duration-200 placeholder:text-[#857f74] hover:border-accent/40 focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2';

export function ContactPage({ onNavigate }: PageProps) {
  const [engagement, setEngagement] = useState('Let’s explore together');
  const [submitted, setSubmitted] = useState(false);
  const [saveError, setSaveError] = useState(false);

  return (
    <div className="bg-ivory text-ink">
      <section className="relative overflow-hidden border-b border-[#d6c6aa] bg-[linear-gradient(115deg,#fffaf0_5%,#f4e1c1_100%)] py-16 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full border border-[#cfb990]/50"
        />
        <div className="mx-auto grid max-w-[1320px] gap-10 px-6 lg:grid-cols-[1fr_0.9fr] lg:items-end lg:px-12">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-accent">
              <span className="h-1.5 w-5 rounded-full bg-accent" />
              CONTACT US
            </p>
            <h1 className="mt-4 max-w-[760px] font-heading text-4xl font-bold tracking-tight text-ink md:text-5xl lg:text-6xl">
              Let’s Build Your Next <span className="text-accent">Growth System.</span>
            </h1>
            <p className="mt-6 max-w-[640px] text-base leading-relaxed text-muted md:text-lg">
              Tell us where you want to go. We’ll map the strategy, engineering, and execution plan to get you there.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {[
              { icon: 'clock', title: 'Response within 24 hours', text: 'A real specialist will follow up.' },
              { icon: 'shield', title: 'No-obligation consultation', text: 'Clear guidance, zero pressure.' },
              { icon: 'globe', title: 'Global delivery', text: 'US • UK • Europe • APAC' },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3 rounded-2xl border border-[#e2cfb1] bg-ivory/80 p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Icon name={item.icon as any} className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{item.title}</p>
                  <p className="mt-0.5 text-xs text-muted">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1320px] gap-10 px-6 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:px-12 lg:py-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">START A CONVERSATION</p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight md:text-4xl">
            Book a Strategy & Audit Call
          </h2>
          <p className="mt-4 max-w-[520px] text-sm leading-7 text-muted">
            Share a few details about your goals. We’ll review your context and come prepared with practical next steps.
          </p>

          <div className="mt-8 space-y-4">
            <div className="rounded-2xl border border-line bg-canvas/50 p-5">
              <p className="text-sm font-semibold text-ink">What happens next</p>
              <ul className="mt-3 space-y-3 text-sm text-muted">
                {[
                  'We review your request and business context.',
                  'You get a tailored strategy call with the right experts.',
                  'We outline a clear roadmap, timeline, and priorities.',
                ].map((step, i) => (
                  <li key={step} className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/12 text-xs font-semibold text-accent">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-[#112c29] p-6 text-ivory">
              <p className="text-xs font-semibold uppercase tracking-wider text-sand">Prefer email?</p>
              <p className="mt-2 text-sm text-[#c0d4c8]">Reach our team directly for partnerships or general inquiries.</p>
              <a href="mailto:hello@nexora.io" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-sand">
                hello@nexora.io
                <Icon name="arrow" className="h-4 w-4 -rotate-45" />
              </a>
            </div>
          </div>
        </div>

        <form
          className="rounded-[24px] border border-[#e2cfb1] bg-white p-6 shadow-[0_16px_40px_-20px_#61482530] md:p-8"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            try {
              localStorage.setItem(
                'nexora-call-request',
                JSON.stringify({
                  name: data.get('name'),
                  email: data.get('email'),
                  company: data.get('company'),
                  priority: data.get('priority'),
                  engagement,
                  message: data.get('message'),
                  createdAt: new Date().toISOString(),
                })
              );
              setSaveError(false);
              setSubmitted(true);
            } catch {
              setSaveError(true);
            }
          }}
        >
          <p className="text-xs font-semibold tracking-widest text-accent">LET’S FIND YOUR NEXT MOVE</p>
          <h3 className="mt-3 font-heading text-2xl font-semibold tracking-[-0.7px]">Tell us about your project</h3>
          <p className="mt-2 text-sm text-muted">A focused conversation. No obligation.</p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium">
              Your name
              <input name="name" required autoComplete="name" placeholder="Alex Morgan" className={field} />
            </label>
            <label className="text-sm font-medium">
              Work email
              <input name="email" type="email" required autoComplete="email" placeholder="alex@company.com" className={field} />
            </label>
            <label className="text-sm font-medium sm:col-span-2">
              Company
              <input name="company" autoComplete="organization" placeholder="Your company name" className={field} />
            </label>
            <label className="text-sm font-medium">
              Your biggest priority
              <select name="priority" className={field}>
                {priorities.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
            <label className="text-sm font-medium">
              Preferred engagement
              <select
                name="engagement"
                value={engagement}
                onChange={(e) => {
                  setEngagement(e.target.value);
                  setSubmitted(false);
                }}
                className={field}
              >
                <option>Let’s explore together</option>
                {engagementOptions.map((item) => (
                  <option key={item.value}>{item.value}</option>
                ))}
              </select>
            </label>
            <label className="text-sm font-medium sm:col-span-2">
              Project details (optional)
              <textarea
                name="message"
                rows={4}
                placeholder="Tell us about your goals, challenges, or timeline..."
                className="mt-2 w-full rounded-xl border border-[#ccbca3] bg-ivory px-4 py-3 text-sm text-ink transition-[border-color,box-shadow] duration-200 placeholder:text-[#857f74] hover:border-accent/40 focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              />
            </label>
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-[0_2px_8px_#173b3818] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#006969]"
          >
            {submitted ? 'Request saved' : 'Book Strategy Call'}
            <Icon name="arrow" className="h-4 w-4 -rotate-45" />
          </button>
          <p role="status" className="mt-3 text-xs leading-5 text-muted">
            {saveError
              ? 'Unable to save on this browser. Please enable local storage and try again.'
              : submitted
                ? 'Saved on this device. Our team will follow up via your email.'
                : 'By submitting, you agree to be contacted about your request. No spam.'}
          </p>
        </form>
      </section>

      <section className="border-t border-line bg-[#f8f5ed] py-14">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center lg:px-12">
          <div>
            <h2 className="font-heading text-2xl font-bold text-ink">Not ready for a call yet?</h2>
            <p className="mt-2 text-sm text-muted">Explore our services and case studies to see how we work.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('what-we-do-overview')}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#c9bea9] bg-transparent px-5 py-2.5 text-sm font-semibold text-ink transition-all hover:border-accent hover:text-accent"
            >
              Explore Services
            </button>
            <button
              onClick={() => onNavigate('case-studies')}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#c9bea9] bg-transparent px-5 py-2.5 text-sm font-semibold text-ink transition-all hover:border-accent hover:text-accent"
            >
              View Case Studies
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
