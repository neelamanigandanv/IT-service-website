import { useEffect, useRef, useState } from 'react';
import { Icon } from '../components/icons';
import { PageId } from '../types';

interface PageProps {
  onNavigate: (page: PageId) => void;
  onBookCall: () => void;
}

type PartnerType = 'Referral partner' | 'Agency partner' | 'Technology partner';

const PARTNER_ENDPOINT = ((import.meta.env.VITE_PARTNER_ENDPOINT as string | undefined) || (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) || '').trim();

const partnerCards: { type: PartnerType; title: string; body: string; tone: string }[] = [
  { type: 'Referral partner', title: 'Referral partners', body: 'Consultants and advisors who introduce businesses that need our help.', tone: 'bg-[#EAF5F1]' },
  { type: 'Agency partner', title: 'Agency partners', body: 'Marketing and design agencies that want an engineering team behind their projects.', tone: 'bg-[#F3EDDD]' },
  { type: 'Technology partner', title: 'Technology partners', body: 'Platforms and tool vendors whose customers need integration and automation.', tone: 'bg-[#F7F5EE]' },
];

const whyCards = [
  { title: 'Deliver more for your clients', body: 'Offer custom software, AI agents and growth systems without building the team yourself.' },
  { title: 'Open new revenue', body: 'Earn from the work you refer or deliver with us.' },
  { title: 'Keep your client relationship', body: 'We agree roles up front, so you stay in the conversation from start to finish.' },
];

const benefits = [
  { title: 'Revenue share', body: 'A clear share for every successful engagement.' },
  { title: 'Co-marketing', body: 'Joint content, case studies and campaigns.' },
  { title: 'Sales support', body: 'Help with scoping calls, proposals and demos.' },
  { title: 'Partner manager', body: 'One named contact who knows your business.' },
  { title: 'Technical support', body: 'Engineers to advise on architecture and integrations.' },
  { title: 'Partner listing', body: 'Your company featured on our website.' },
];

const steps = [
  { n: '01', title: 'Apply', body: 'Tell us about your business using the form.' },
  { n: '02', title: 'Intro call', body: 'We check the fit and agree how to work together.' },
  { n: '03', title: 'Onboard', body: 'Get your partner contact and materials.' },
  { n: '04', title: 'Grow', body: 'Refer or co-deliver projects and earn.' },
];

const faqs = [
  { q: 'Who can become a partner?', a: 'Consultants, agencies and technology companies whose clients need what we build.' },
];

const fieldLabel = 'flex flex-col gap-2 text-[13px] font-semibold text-[#10302D]';
const fieldInput = 'h-12 w-full rounded-[8px] border border-[#7C8B87] bg-white px-[14px] text-[15px] font-normal text-[#10302D] outline-none transition placeholder:text-[#7A8683] focus:border-[#027A7A] focus:ring-2 focus:ring-[#027A7A]/15';

function isEmail(v: string) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
function isUrl(v: string) { try { const u = new URL(v.startsWith('http') ? v : `https://${v}`); return Boolean(u.hostname.includes('.')); } catch { return false; } }

export function PartnersPage({ onNavigate }: PageProps) {
  const [partnerType, setPartnerType] = useState<PartnerType>('Referral partner');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [botField, setBotField] = useState('');
  const formRef = useRef<HTMLDivElement | null>(null);
  const typesRef = useRef<HTMLDivElement | null>(null);
  const startedAt = useRef(Date.now());

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'auto' }); }, []);

  const scrollToForm = (type?: PartnerType) => {
    if (type) setPartnerType(type);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const scrollToTypes = () => typesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const firstName = String(fd.get('firstName') || '').trim();
    const lastName = String(fd.get('lastName') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const company = String(fd.get('company') || '').trim();
    const website = String(fd.get('website') || '').trim();
    const type = String(fd.get('partnerType') || '').trim() as PartnerType;
    const next: Record<string, string> = {};
    if (!firstName) next.firstName = 'First name is required.';
    if (!lastName) next.lastName = 'Last name is required.';
    if (!email) next.email = 'Work email is required.';
    else if (!isEmail(email)) next.email = 'Enter a valid work email.';
    if (!company) next.company = 'Company name is required.';
    if (website && !isUrl(website)) next.website = 'Enter a valid website URL.';
    if (!type) next.partnerType = 'Select a partnership type.';
    if (botField) return;
    if (Date.now() - startedAt.current < 3000) {
      setStatus('error'); setMessage('Please take a moment to complete the form and try again.'); return;
    }
    setErrors(next);
    if (Object.keys(next).length) { setStatus('error'); setMessage('Please fix the highlighted fields.'); return; }

    if (!PARTNER_ENDPOINT) {
      setStatus('error');
      setMessage('Form submission is not configured yet. Please email us directly or configure VITE_PARTNER_ENDPOINT.');
      return;
    }

    setStatus('loading'); setMessage('');
    try {
      const res = await fetch(PARTNER_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ firstName, lastName, email, company, website, partnerType: type, source: 'partners-page', submittedAt: new Date().toISOString() }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      setMessage('Thanks for applying. We received your partner application and will follow up by email.');
      (e.target as HTMLFormElement).reset();
      setPartnerType('Referral partner');
      startedAt.current = Date.now();
    } catch {
      setStatus('error');
      setMessage('Could not submit right now. Please try again later.');
    }
  };

  return (
    <div className="bg-white text-[#10302D] overflow-x-hidden">
      <section className="bg-[#F3EDDD] px-6 pb-16 pt-28 sm:pt-32 lg:pb-[72px]">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
          <div className="flex min-w-0 flex-1 flex-col items-start gap-6">
            <span className="text-[14px] font-semibold text-[#026666]">Partner program</span>
            <h1 className="max-w-[760px] font-['Space_Grotesk'] text-[44px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#10302D] sm:text-[56px]">
              Grow further, together with Nexora.
            </h1>
            <p className="max-w-[620px] text-[18px] leading-[1.7] text-[#46605A]">
              Bring your clients software engineering, AI automation and growth expertise, while you stay the partner they trust.
            </p>
            <div className="flex flex-wrap gap-[14px] pt-1">
              <button type="button" onClick={() => scrollToForm()} className="inline-flex min-h-[52px] items-center justify-center rounded-[8px] bg-[#027A7A] px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#026666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#027A7A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3EDDD]">
                Become a partner
              </button>
              <button type="button" onClick={scrollToTypes} className="inline-flex min-h-[52px] items-center justify-center rounded-[8px] border-[1.5px] border-[#10302D] px-7 py-3.5 text-[15px] font-semibold text-[#10302D] transition-colors hover:bg-[#10302D] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10302D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3EDDD]">
                See partner types
              </button>
            </div>
          </div>

          <div className="w-full min-w-0 flex-1 lg:max-w-[620px]">
            <div className="flex flex-col items-center gap-[14px] rounded-[20px] bg-white p-7 text-center font-semibold text-[#10302D] shadow-[0_8px_30px_rgba(16,48,45,0.06)] sm:p-8">
              <div className="w-full rounded-[12px] bg-[#EAF5F1] px-5 py-[18px] text-[16px] sm:text-[17px]">Your clients and expertise</div>
              <div aria-hidden="true" className="text-[26px] leading-none text-[#027A7A]">+</div>
              <div className="w-full rounded-[12px] bg-[#0F3B38] px-5 py-[18px] text-[16px] text-white sm:text-[17px]">Nexora delivery team</div>
              <div aria-hidden="true" className="text-[26px] leading-none text-[#027A7A]">=</div>
              <div className="w-full rounded-[12px] bg-[#E5C687] px-5 py-[18px] text-[16px] text-[#10302D] sm:text-[17px]">More value and new revenue</div>
            </div>
          </div>
        </div>
      </section>

      <section id="partner-types" ref={typesRef} className="scroll-mt-24 px-6 py-[88px]">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-10">
          <h2 className="text-center font-['Space_Grotesk'] text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#10302D] sm:text-[38px]">Choose how you partner</h2>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {partnerCards.map((card) => (
              <div key={card.type} className={`flex min-w-0 flex-col gap-[14px] rounded-[16px] p-8 ${card.tone}`}>
                <h3 className="font-['Space_Grotesk'] text-[21px] font-semibold leading-[1.2] text-[#10302D]">{card.title}</h3>
                <p className="flex-grow text-[16px] leading-[1.7] text-[#46605A]">{card.body}</p>
                <button type="button" onClick={() => scrollToForm(card.type)} className="inline-flex items-center gap-2 self-start rounded-sm text-[15px] font-semibold text-[#026666] underline-offset-4 transition hover:text-[#10302D] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#027A7A] focus-visible:ring-offset-2">
                  Apply now
                  <Icon name="arrow" className="h-4 w-4 -rotate-45" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F5EE] px-6 py-[88px]">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-10">
          <h2 className="text-center font-['Space_Grotesk'] text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#10302D] sm:text-[38px]">Why partner with us?</h2>
          <div className="grid gap-8 md:grid-cols-3 md:gap-5">
            {whyCards.map((item) => (
              <div key={item.title} className="border-t-[3px] border-[#027A7A] pt-5">
                <h3 className="font-['Space_Grotesk'] text-[21px] font-semibold leading-[1.25] text-[#10302D]">{item.title}</h3>
                <p className="mt-[10px] text-[16px] leading-[1.7] text-[#46605A]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-[88px]">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-10">
          <h2 className="text-center font-['Space_Grotesk'] text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#10302D] sm:text-[38px]">What our partners get</h2>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {benefits.map((item) => (
              <div key={item.title} className="min-w-0 rounded-[16px] border border-[#E3E8E5] bg-white p-7">
                <h3 className="font-['Space_Grotesk'] text-[21px] font-semibold leading-[1.25] text-[#10302D]">{item.title}</h3>
                <p className="mt-3 text-[16px] leading-[1.7] text-[#46605A]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#EAF5F1] px-6 py-[88px]">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-10">
          <h2 className="text-center font-['Space_Grotesk'] text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#10302D] sm:text-[38px]">How it works</h2>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {steps.map((step) => (
              <div key={step.n} className="min-w-0 rounded-[16px] bg-white p-7">
                <p className="font-['Space_Grotesk'] text-[32px] font-semibold leading-none text-[#027A7A]">{step.n}</p>
                <h3 className="mt-4 font-['Space_Grotesk'] text-[21px] font-semibold leading-[1.25] text-[#10302D]">{step.title}</h3>
                <p className="mt-3 text-[16px] leading-[1.7] text-[#46605A]">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="apply" ref={formRef} className="scroll-mt-24 px-6 py-[88px]">
        <div className="mx-auto flex max-w-[980px] flex-col gap-8">
          <div className="text-center">
            <h2 className="font-['Space_Grotesk'] text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#10302D] sm:text-[38px]">Ready to become a partner?</h2>
            <p className="mx-auto mt-4 max-w-[620px] text-[16px] leading-[1.7] text-[#46605A]">Tell us a bit about your business and we?ll follow up to explore the right partnership.</p>
          </div>

          <form onSubmit={submit} noValidate className="rounded-[20px] bg-[#F7F5EE] p-6 sm:p-8">
            <div className="hidden" aria-hidden="true">
              <label>Website <input tabIndex={-1} autoComplete="off" value={botField} onChange={(e) => setBotField(e.target.value)} name="bot-field" /></label>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className={fieldLabel}>
                First name <span className="sr-only">(required)</span>
                <input name="firstName" required autoComplete="given-name" className={fieldInput} aria-invalid={Boolean(errors.firstName)} aria-describedby={errors.firstName ? 'err-firstName' : undefined} />
                {errors.firstName && <span id="err-firstName" className="text-[12px] font-normal text-[#b42318]">{errors.firstName}</span>}
              </label>
              <label className={fieldLabel}>
                Last name <span className="sr-only">(required)</span>
                <input name="lastName" required autoComplete="family-name" className={fieldInput} aria-invalid={Boolean(errors.lastName)} aria-describedby={errors.lastName ? 'err-lastName' : undefined} />
                {errors.lastName && <span id="err-lastName" className="text-[12px] font-normal text-[#b42318]">{errors.lastName}</span>}
              </label>
              <label className={fieldLabel}>
                Work email <span className="sr-only">(required)</span>
                <input name="email" type="email" required autoComplete="email" inputMode="email" placeholder="you@company.com" className={fieldInput} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'err-email' : undefined} />
                {errors.email && <span id="err-email" className="text-[12px] font-normal text-[#b42318]">{errors.email}</span>}
              </label>
              <label className={fieldLabel}>
                Company name <span className="sr-only">(required)</span>
                <input name="company" required autoComplete="organization" className={fieldInput} aria-invalid={Boolean(errors.company)} aria-describedby={errors.company ? 'err-company' : undefined} />
                {errors.company && <span id="err-company" className="text-[12px] font-normal text-[#b42318]">{errors.company}</span>}
              </label>
              <label className={fieldLabel}>
                Company website <span className="font-normal text-[#5f716d]">(optional)</span>
                <input name="website" type="url" autoComplete="url" inputMode="url" placeholder="https://company.com" className={fieldInput} aria-invalid={Boolean(errors.website)} aria-describedby={errors.website ? 'err-website' : undefined} />
                {errors.website && <span id="err-website" className="text-[12px] font-normal text-[#b42318]">{errors.website}</span>}
              </label>
              <label className={fieldLabel}>
                Partnership type <span className="sr-only">(required)</span>
                <select name="partnerType" required value={partnerType} onChange={(e) => setPartnerType(e.target.value as PartnerType)} className={fieldInput} aria-invalid={Boolean(errors.partnerType)} aria-describedby={errors.partnerType ? 'err-partnerType' : undefined}>
                  {partnerCards.map((c) => <option key={c.type} value={c.type}>{c.type}</option>)}
                </select>
                {errors.partnerType && <span id="err-partnerType" className="text-[12px] font-normal text-[#b42318]">{errors.partnerType}</span>}
              </label>
            </div>

            <button type="submit" disabled={status === 'loading'} className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center rounded-[8px] bg-[#027A7A] px-7 py-3.5 text-[16px] font-semibold text-white transition-colors hover:bg-[#026666] disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#027A7A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5EE]">
              {status === 'loading' ? 'Submitting...' : 'Submit application'}
            </button>

            <p className={`mt-4 min-h-[1.25rem] text-[14px] leading-6 ${status === 'success' ? 'text-[#0f6a63]' : status === 'error' ? 'text-[#b42318]' : 'text-transparent'}`} role="status" aria-live="polite">
              {message || 'Status'}
            </p>

            <p className="mt-2 text-[13px] leading-6 text-[#5f716d]">
              By submitting this form, you agree to our{' '}
              <button type="button" onClick={() => onNavigate('privacy')} className="font-semibold text-[#026666] underline decoration-[#026666]/40 underline-offset-4 hover:decoration-[#026666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#027A7A] focus-visible:ring-offset-2 rounded-sm">
                Privacy Policy
              </button>.
            </p>
          </form>
        </div>
      </section>

      <section className="px-6 pb-[88px]">
        <div className="mx-auto flex max-w-[980px] flex-col gap-6">
          <h2 className="text-center font-['Space_Grotesk'] text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#10302D] sm:text-[38px]">Frequently asked questions</h2>
          <div className="border-t border-[#D5DDDA]">
            {faqs.map((faq, i) => {
              const open = openFaq === i;
              return (
                <div key={faq.q} className="border-b border-[#D5DDDA]">
                  <button type="button" aria-expanded={open} aria-controls={`faq-${i}`} onClick={() => setOpenFaq(open ? null : i)} className="flex w-full items-center justify-between gap-4 py-[22px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#027A7A] focus-visible:ring-offset-2">
                    <span className="font-['Space_Grotesk'] text-[18px] font-semibold leading-[1.35] text-[#10302D]">{faq.q}</span>
                    <Icon name="chevron-down" className={`h-5 w-5 shrink-0 text-[#46605A] transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
                  </button>
                  <div id={`faq-${i}`} className={`grid transition-[grid-template-rows] duration-200 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                    <div className="overflow-hidden">
                      <p className="pb-[22px] pr-10 text-[16px] leading-[1.7] text-[#46605A]">{faq.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F3EDDD] px-6 py-[72px]">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-6 text-center">
          <h2 className="max-w-[900px] font-['Space_Grotesk'] text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#10302D] sm:text-[38px]">Let?s build something better together.</h2>
          <button type="button" onClick={() => scrollToForm()} className="inline-flex min-h-[52px] items-center justify-center rounded-[8px] bg-[#10302D] px-8 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#0b2422] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10302D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3EDDD]">
            Become a partner
          </button>
        </div>
      </section>
    </div>
  );
}
