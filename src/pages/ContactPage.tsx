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

const fieldControl =
  'min-h-12 w-full rounded-[10px] border border-[#d7e1df] bg-white px-4 py-3 text-sm text-ink transition-[border-color,box-shadow] duration-200 placeholder:text-[#858e8b] hover:border-accent/50 focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2';
const field = `mt-2 ${fieldControl}`;
const selectField = `${fieldControl} contact-form-select cursor-pointer appearance-none pr-11`;

export function ContactPage({ onNavigate }: PageProps) {
  const [engagement, setEngagement] = useState('Letâ€™s explore together');
  const [submitted, setSubmitted] = useState(false);
  const [saveError, setSaveError] = useState(false);

  return (
    <div className="bg-ivory text-ink">
      <section
        className="relative isolate flex min-h-[390px] items-end overflow-hidden bg-[#101c2a] text-white sm:min-h-[420px] lg:min-h-[460px]"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 70% 18%, rgba(99, 132, 150, .48), transparent 42%), repeating-linear-gradient(58deg, rgba(218, 234, 243, .1) 0 2px, transparent 2px 78px), linear-gradient(115deg, #081421 0%, #1b2d3e 52%, #0c1b2b 100%)',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[14%] -top-[112%] h-[225%] w-[70%] rounded-[50%] border-[22px] border-white/[0.07] shadow-[inset_0_0_0_24px_rgba(255,255,255,0.025)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[3%] -top-[95%] h-[190%] w-[55%] rounded-[50%] border-[10px] border-white/[0.045]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07121f]/70 via-[#0d1b2a]/25 to-[#07121f]/10"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1720px] px-6 pb-12 pt-32 lg:px-[5.7vw] lg:pb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/75">CONTACT US</p>
          <h1 className="mt-3 font-heading text-[clamp(52px,7vw,84px)] font-bold leading-[0.95] tracking-[-0.06em] text-white">
            LETâ€™S TALK
          </h1>
          <p className="mt-5 max-w-[540px] text-sm leading-6 text-white/80 sm:text-base">
            Weâ€™re here to help and answer any questions you might have.
            <br className="hidden sm:block" /> Feel free to reach out â€” weâ€™d love to hear from you.
          </p>
        </div>
      </section>

      <section className="bg-[#f2f4f3] px-5 py-10 sm:px-10 sm:py-14 lg:px-20 lg:py-16">
        <div className="mx-auto max-w-[1500px] rounded-[28px] border border-white bg-white p-2.5 shadow-[0_20px_60px_rgba(20,40,44,0.1)] sm:p-4">
          <div className="grid gap-3 lg:grid-cols-[1fr_0.98fr]">
            <form
              className="rounded-[21px] bg-[#f8f9f8] p-5 sm:p-8 lg:p-10"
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
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-lg font-bold tracking-[-3px] text-white">
                  n/
                </span>
                <span className="font-heading text-lg font-bold tracking-[-0.7px] text-ink">
                  nexora<span className="text-accent">.</span>
                </span>
              </div>
              <h2 className="mt-7 font-heading text-[30px] font-semibold leading-tight tracking-[-1px] text-[#202b2a] sm:text-[34px]">
                Tell us about your project
              </h2>
              <p className="mt-2 max-w-[460px] text-sm leading-6 text-muted">
                Share a few details and weâ€™ll come prepared with practical next steps.
              </p>

              <div className="mt-7 grid gap-x-4 gap-y-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-[#36413f]">
                  Your name
                  <input name="name" required autoComplete="name" placeholder="Alex Morgan" className={field} />
                </label>
                <label className="text-sm font-medium text-[#36413f]">
                  Work email
                  <input name="email" type="email" required autoComplete="email" placeholder="alex@company.com" className={field} />
                </label>
                <label className="text-sm font-medium text-[#36413f] sm:col-span-2">
                  Company
                  <input name="company" autoComplete="organization" placeholder="Your company name" className={field} />
                </label>
                <label className="text-sm font-medium text-[#36413f]">
                  Your biggest priority
                  <div className="relative mt-2">
                    <select name="priority" className={selectField}>
                      {priorities.map((priority) => (
                        <option key={priority}>{priority}</option>
                      ))}
                    </select>
                    <Icon
                      name="chevron-down"
                      className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#65736f]"
                    />
                  </div>
                </label>
                <label className="text-sm font-medium text-[#36413f]">
                  Preferred engagement
                  <div className="relative mt-2">
                    <select
                      name="engagement"
                      value={engagement}
                      onChange={(event) => {
                        setEngagement(event.target.value);
                        setSubmitted(false);
                      }}
                      className={selectField}
                    >
                      <option>Letâ€™s explore together</option>
                      {engagementOptions.map((option) => (
                        <option key={option.value}>{option.value}</option>
                      ))}
                    </select>
                    <Icon
                      name="chevron-down"
                      className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#65736f]"
                    />
                  </div>
                </label>
                <label className="text-sm font-medium text-[#36413f] sm:col-span-2">
                  Project details (optional)
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Tell us about your goals, challenges, or timeline..."
                    className="mt-2 w-full rounded-[12px] border border-[#d7e1df] bg-white px-4 py-3 text-sm text-ink transition-[border-color,box-shadow] placeholder:text-[#858e8b] hover:border-accent/50 focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  />
                </label>
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-[10px] bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-[0_2px_8px_#173b3818] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#006969] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                {submitted ? 'Request saved' : 'Book Strategy Call'}
                <Icon name="arrow" className="h-4 w-4 -rotate-45" />
              </button>
              <p role="status" className="mt-3 text-xs leading-5 text-muted">
                {saveError
                  ? 'Unable to save on this browser. Please enable local storage and try again.'
                  : submitted
                    ? 'Saved on this device. Our team will follow up via your email.'
                    : 'Your details stay private and are only used to follow up on your request.'}
              </p>
              <p className="mt-4 text-center font-sans text-[12px] leading-[1.7] text-muted">By submitting, you agree to our <button type="button" onClick={() => onNavigate('terms')} className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">Terms &amp; Conditions</button> and <button type="button" onClick={() => onNavigate('privacy')} className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">Privacy Policy</button>.</p>
            </form>

            <aside
              aria-labelledby="contact-panel-title"
              className="relative isolate min-h-[620px] overflow-hidden rounded-[21px] bg-[#4d99a8] text-white lg:min-h-full"
            >
              <img
                src={`${import.meta.env.BASE_URL}images/capability-ai.jpg`}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-gradient-to-b from-[#4ba5b6]/75 via-[#276b7c]/35 to-[#082c3a]/90"
              />
              <div className="relative flex h-full min-h-[620px] flex-col p-6 sm:p-8 lg:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
                  STRATEGY Â· ENGINEERING Â· AI
                </p>
                <h2 id="contact-panel-title" className="mt-4 max-w-[500px] font-heading text-[34px] font-semibold leading-[1.12] tracking-[-1.2px] sm:text-[40px]">
                  Technology that moves your business forward.
                </h2>
                <div className="mt-auto rounded-[22px] border border-white/20 bg-[#123e4b]/55 p-5 shadow-[0_18px_48px_rgba(0,0,0,0.16)] backdrop-blur-md sm:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/70 px-4 py-2 text-sm font-medium">
                      <span className="h-2 w-2 rounded-full bg-[#82e0d1]" />
                      Letâ€™s create a plan
                    </span>
                    <span aria-hidden="true" className="flex gap-2">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/35 text-white/75">
                        <Icon name="arrow" className="h-4 w-4 rotate-[135deg]" />
                      </span>
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/70">
                        <Icon name="arrow" className="h-4 w-4 -rotate-45" />
                      </span>
                    </span>
                  </div>
                  <p className="mt-5 max-w-[440px] text-sm leading-6 text-white/85 sm:text-base">
                    Tell us what youâ€™re working toward. Weâ€™ll help connect the right people, systems, and next steps.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('what-we-do-overview')}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-white/50 underline-offset-4 transition-colors hover:text-[#b9f1e7]"
                  >
                    Explore our services
                    <Icon name="arrow" className="h-4 w-4 -rotate-45" />
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

    </div>
  );
}

