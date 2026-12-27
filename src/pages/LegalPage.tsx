import { PageId } from '../types';

interface PageProps {
  page: 'terms' | 'privacy' | 'cookies';
  onNavigate: (page: PageId) => void;
  onOpenCookieBanner: () => void;
}

type LegalSection = {
  n: string;
  title: string;
  intro?: string;
  body?: string[];
  bullets?: string[];
  outro?: string;
  kind?: 'cards' | 'table';
};

const privacySections: LegalSection[] = [
  { n: '1', title: 'Who We Are', body: ['Nexora ("we", "us", "our") is an [engineering / AI automation / digital growth / consulting] company based at [ADDRESS].', 'For any privacy-related questions or requests, you can contact us at [EMAIL] or [PHONE].'] },
  { n: '2', title: 'What This Policy Covers', body: ['This policy explains how we collect, use, store and share personal information when you visit our website, contact us, apply for a role, or work with us as a client, partner or vendor.', 'It also explains the choices and rights you have over your information.'] },
  { n: '3', title: 'Information We Collect', intro: 'We may collect the following types of information, depending on how you interact with us:', bullets: ['Information you give us: your name, email address, phone number, company name, job title, and anything you include in a message, enquiry, proposal request or job application (such as your CV and cover letter).', 'Information we collect automatically: your IP address, browser type, device information, pages you visit, and how you use our website, collected through cookies and similar technologies.', 'Information from other sources: details shared by a referral, a recruitment platform, or a client who introduces you to us.'] },
  { n: '4', title: 'How We Use Your Information', intro: 'We use your information to:', bullets: ['respond to your enquiries and provide the services you request;', 'send proposals, updates and information you have asked for;', 'process job applications and communicate with candidates;', 'improve our website, services and user experience;', 'keep our website and systems secure; and', 'meet our legal and regulatory obligations.'] },
  { n: '5', title: 'Legal Basis for Processing', intro: 'Where applicable law requires a legal basis (such as the GDPR), we process your information on one or more of the following grounds:', bullets: ['your consent;', 'the performance of a contract or steps taken at your request before entering a contract;', 'our legitimate business interests, such as improving our services and keeping our systems secure; and', 'compliance with a legal obligation.'] },
  { n: '6', title: 'Cookies', body: ['Our website uses cookies and similar technologies to work properly, understand how visitors use the site, and improve your experience.', 'You can control or disable cookies through your browser settings. Please note that some parts of the website may not work correctly if cookies are disabled.'] },
  { n: '7', title: 'How We Share Your Information', intro: 'We do not sell your personal information. We may share it only with:', bullets: ['trusted service providers who help us run our website and business (such as hosting, analytics, email and recruitment tools), under confidentiality obligations;', 'professional advisers such as lawyers, accountants or insurers, where necessary;', 'authorities or regulators when we are legally required to do so; and', 'a buyer or successor in the event of a business merger, acquisition or restructuring.'] },
  { n: '8', title: 'International Transfers', body: ['If we transfer your information outside your country, we take appropriate steps to make sure it is protected in line with applicable data protection laws.'] },
  { n: '9', title: 'How Long We Keep Your Information', body: ['We keep personal information only for as long as it is needed for the purpose it was collected, or as required by law. When it is no longer needed, we securely delete or anonymise it.'] },
  { n: '10', title: 'How We Protect Your Information', body: ['We use reasonable technical and organisational measures to protect your information from loss, misuse, unauthorised access or disclosure. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.'] },
  { n: '11', title: 'Your Rights', intro: 'Depending on where you live, you may have the right to:', bullets: ['access the personal information we hold about you;', 'ask us to correct or update inaccurate information;', 'ask us to delete your information;', 'object to or restrict how we use your information;', 'withdraw your consent at any time, where processing is based on consent; and', 'request a copy of your information in a portable format.'], outro: 'To exercise any of these rights, contact us at [EMAIL]. We may need to verify your identity before responding.' },
  { n: '12', title: 'Links to Other Websites', body: ['Our website may contain links to third-party websites. We are not responsible for their content or privacy practices, and we encourage you to read their privacy policies.'] },
  { n: '13', title: 'Changes to This Policy', body: ['We may update this policy from time to time. When we do, we will update the effective date at the top of this page. We encourage you to review this page periodically.'] },
  { n: '14', title: 'Contact Us', body: ['If you have any questions about this policy or how we handle your information, please contact us:', 'Nexora', '[ADDRESS]', '[EMAIL]', '[PHONE]'] },
];

const termsSections: LegalSection[] = [
  { n: '1', title: 'Acceptance of Terms', body: ['By accessing or using the Nexora website and services, you agree to these Terms & Conditions. If you do not agree, please do not use our website or services.'] },
  { n: '2', title: 'About Nexora', body: ['Nexora provides [engineering / AI automation / digital growth / consulting] services. Our registered office is at [ADDRESS]. You can reach us at [EMAIL] or [PHONE].'] },
  { n: '3', title: 'Using Our Website', intro: 'You may use our website for lawful purposes only. You agree not to:', bullets: ['use the website in any way that breaks the law or harms others;', 'attempt to gain unauthorised access to our systems or data;', 'copy, scrape or reuse our content without permission; or', 'send spam, malware or any harmful material through our website.'] },
  { n: '4', title: 'Services and Proposals', body: ['Information on our website is general and does not form a binding offer. A formal proposal, statement of work or contract will set out the scope, timelines, fees and responsibilities for any services we provide.'] },
  { n: '5', title: 'Intellectual Property', body: ['All content on this website, including text, graphics, logos, designs and code, belongs to Nexora or its licensors and is protected by applicable intellectual property laws. You may not reproduce or distribute it without our written permission.'] },
  { n: '6', title: 'Client Materials', body: ['If you share materials with us (such as briefs, content, data or brand assets), you confirm that you have the right to share them. You keep ownership of your materials, and you grant us a limited licence to use them only to deliver the services you requested.'] },
  { n: '7', title: 'Confidentiality', body: ['Both parties agree to keep confidential information shared during an enquiry or project private, and not to disclose it to third parties except as required to deliver the services or by law.'] },
  { n: '8', title: 'Fees and Payment', body: ['Fees, payment terms and schedules will be set out in the relevant proposal or contract. Unless agreed otherwise, invoices are payable within [NUMBER] days of the invoice date.'] },
  { n: '9', title: 'Third-Party Services and Links', body: ['Our website or services may include links to, or rely on, third-party tools and platforms. We are not responsible for third-party content, availability or practices.'] },
  { n: '10', title: 'No Guarantees', body: ['We work hard to deliver high-quality results, but we do not guarantee specific outcomes, rankings, revenue or results from our services or from the use of our website.'] },
  { n: '11', title: 'Limitation of Liability', body: ['To the fullest extent permitted by law, Nexora will not be liable for any indirect, incidental, special or consequential loss, or loss of profit, data or business, arising from your use of our website or services.', "Our total liability for any claim relating to our services will not exceed the fees you paid to us for the service giving rise to the claim in the [NUMBER] months before the claim."] },
  { n: '12', title: 'Indemnity', body: ['You agree to indemnify Nexora against claims, losses or damages arising from your misuse of our website or your breach of these terms.'] },
  { n: '13', title: 'Termination', body: ['We may suspend or end access to our website at any time. Either party may end a service engagement as set out in the applicable proposal or contract.'] },
  { n: '14', title: 'Privacy', body: ['Your use of our website and services is also governed by our Privacy Policy.'] },
  { n: '15', title: 'Governing Law', body: ['These terms are governed by the laws of [JURISDICTION / COUNTRY / STATE]. Any disputes will be subject to the exclusive jurisdiction of the courts of [JURISDICTION / CITY].'] },
  { n: '16', title: 'Changes to These Terms', body: ['We may update these terms from time to time. The updated version will be posted on this page with a new effective date. Continued use of our website after changes means you accept the updated terms.'] },
  { n: '17', title: 'Severability', body: ['If any part of these terms is found to be unenforceable, the remaining parts will continue in full effect.'] },
  { n: '18', title: 'Entire Agreement', body: ['These terms, together with any proposal or contract, make up the entire agreement between you and Nexora regarding your use of our website and services.'] },
  { n: '19', title: 'Contact Us', body: ['If you have any questions about these terms, please contact us:', 'Nexora', '[ADDRESS]', '[EMAIL]', '[PHONE]'] },
];

const cookieSections: LegalSection[] = [
  { n: '1', title: 'What Are Cookies', body: ['Cookies are small text files placed on your device when you visit a website. They help the site work properly, remember your preferences, and understand how visitors use the site.', 'This Cookie Policy explains how Nexora ("we", "us", "our") uses cookies and similar technologies on [WEBSITE URL].'] },
  { n: '2', title: 'How We Use Cookies', intro: 'We use cookies to:', bullets: ['keep our website secure and working correctly;', 'remember your cookie choices and preferences;', 'understand how visitors use our website so we can improve it; and', 'measure the performance of our content and marketing, where you allow it.'] },
  { n: '3', title: 'Types of Cookies We Use', intro: 'We group the cookies we use into the categories below.', kind: 'cards' },
  { n: '4', title: 'Cookies We Set', intro: 'The table below lists the main cookies used on this website. [UPDATE THIS TABLE TO MATCH YOUR ACTUAL COOKIES.]', kind: 'table' },
  { n: '5', title: 'Third-Party Cookies', body: ['Some cookies are set by third-party services we use, such as analytics or embedded content providers. These third parties may collect information about your online activity over time and across websites. We do not control these cookies, and their use is governed by the third party\'s own policies.', 'Examples may include [GOOGLE ANALYTICS / LINKEDIN / META / YOUTUBE / OTHER TOOLS].'] },
  { n: '6', title: 'How to Manage Cookies', body: ['You can accept, reject or customise non-essential cookies through our cookie banner at any time by selecting "Cookie settings" in the footer.', 'You can also control cookies through your browser settings. Blocking some cookies may affect how the website works.'] },
  { n: '7', title: 'Cookie Consent', body: ['When you first visit our website, we ask for your consent before placing non-essential cookies. You can change or withdraw your consent at any time through the "Cookie settings" link.', 'We store your cookie choice in a cookie called cookie_consent for 12 months, so we can remember your preference.'] },
  { n: '8', title: 'Changes to This Cookie Policy', body: ['We may update this Cookie Policy from time to time. When we do, we will update the effective date at the top of this page.'] },
  { n: '9', title: 'More Information', body: ['For more details about how we handle personal information, please read our Privacy Policy.'] },
  { n: '10', title: 'Contact Us', body: ['If you have questions about our use of cookies, please contact us:', 'Nexora', '[ADDRESS]', '[EMAIL]', '[PHONE]'] },
];

const cookieCards = [
  { title: 'Strictly necessary', status: 'Always on', description: 'Required for the website to function, including security, page loading and remembering your cookie choice. These cannot be switched off.' },
  { title: 'Analytics', status: 'Only if you accept', description: 'Help us understand how visitors use our website so we can improve it, for example which pages are visited and how long people stay.' },
  { title: 'Marketing', status: 'Only if you accept', description: 'Used to measure campaigns and show relevant content or ads. These may be set by us or by our marketing partners.' },
];

const cookieRows = [
  { name: 'cookie_consent', provider: 'Nexora', purpose: 'Stores your cookie consent choice.', type: 'Necessary', duration: '12 months' },
  { name: '[COOKIE NAME]', provider: '[PROVIDER]', purpose: '[PURPOSE]', type: 'Necessary', duration: '[DURATION]' },
  { name: '_ga', provider: 'Google Analytics', purpose: 'Distinguishes visitors and measures website usage.', type: 'Analytics', duration: '2 years' },
  { name: '_ga_[ID]', provider: 'Google Analytics', purpose: 'Maintains session state for analytics.', type: 'Analytics', duration: '2 years' },
  { name: '_fbp', provider: 'Meta', purpose: 'Measures and supports marketing campaigns.', type: 'Marketing', duration: '3 months' },
  { name: '[COOKIE NAME]', provider: '[PROVIDER]', purpose: '[PURPOSE]', type: 'Marketing', duration: '[DURATION]' },
];

function Pill({ type }: { type: string }) {
  const styles: Record<string, string> = {
    Necessary: 'bg-[#e7f5ee] text-[#1f7a55] ring-[#bfe3cf]',
    Analytics: 'bg-[#e8f1ff] text-[#2f67c7] ring-[#bfd4fb]',
    Marketing: 'bg-[#fff4df] text-[#b36a09] ring-[#f2d7a6]',
  };
  return <span className={`inline-flex rounded-full px-3 py-1 text-[12px] font-semibold ring-1 ${styles[type] || 'bg-slate-100 text-slate-700 ring-slate-200'}`}>{type}</span>;
}

function LegalLayout({ title, intro, agreement, sections, onNavigate, onOpenCookieBanner, showCookie }: { title: string; intro: string; agreement: string; sections: LegalSection[]; onNavigate: (page: PageId) => void; onOpenCookieBanner: () => void; showCookie?: boolean; }) {
  return (
    <div className="bg-[#e4ebe9] text-[#1a1a1a]" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <section className="flex min-h-[220px] items-center justify-center bg-accent px-6 py-16 text-center text-white sm:min-h-[300px]">
        <div>
          <h1 className="font-heading text-[40px] font-medium leading-[1.05] tracking-[-0.02em] text-white sm:text-[68px]">{title}</h1>
          <p className="mt-5 font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-white/90 sm:text-[13px]">Effective Date: [INSERT DATE]</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-6 py-12 sm:px-12 sm:py-16">
        <h2 className="font-heading text-[40px] font-medium leading-[1.1] tracking-[-0.02em] text-[#141414] sm:text-[68px]">{title}</h2>
        <p className="mt-8 max-w-[980px] font-sans text-[15.5px] leading-[1.85] text-[#3f3f3f]">{intro}</p>
        <p className="mt-6 font-sans text-[15.5px] font-bold leading-[1.85] text-[#1a1a1a]">{agreement}</p>
        <div className="mt-10 border-t border-dotted border-accent/70" />

        <div className="mt-2">
          {sections.map((section, index) => (
            <div key={section.n}>
              <section className="py-8 sm:py-9">
                <h3 className="font-heading text-[21px] font-semibold leading-[1.35] text-accent">{section.n}. {section.title}</h3>
                {section.intro && <p className="mt-5 font-sans text-[15.5px] leading-[1.85] text-[#3f3f3f]">{section.intro}</p>}
                {section.body?.map((p) => <p key={p} className="mt-5 font-sans text-[15.5px] leading-[1.85] text-[#3f3f3f]">{p}</p>)}

                {section.kind === 'cards' && (
                  <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
                    {cookieCards.map((card) => (
                      <div key={card.title} className="rounded-[14px] border border-[#cfe0dd] bg-white px-6 py-6">
                        <h4 className="font-heading text-[28px] font-medium leading-[1.2] tracking-[-0.01em] text-[#141414]">{card.title}</h4>
                        <p className="mt-4 font-sans text-[15px] leading-[1.8] text-[#4a4a4a]">{card.description}</p>
                        <p className="mt-6 font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#6b7c79]">{card.status}</p>
                      </div>
                    ))}
                  </div>
                )}

                {section.kind === 'table' && (
                  <div className="mt-7 overflow-hidden rounded-[14px] border border-[#d7e5e2] bg-white">
                    <div className="overflow-x-auto">
                      <table className="min-w-[760px] w-full border-collapse text-left">
                        <thead>
                          <tr className="bg-[#0a2624] text-white">
                            {['Name', 'Provider', 'Purpose', 'Type', 'Duration'].map((h) => (
                              <th key={h} className="px-5 py-4 font-sans text-[14px] font-semibold">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {cookieRows.map((row, i) => (
                            <tr key={row.name + i} className="border-t border-[#e3ecea] align-top">
                              <td className="px-5 py-4 font-mono text-[13px] text-[#1f3b38]">{row.name}</td>
                              <td className="px-5 py-4 font-sans text-[15px] text-[#3f3f3f]">{row.provider}</td>
                              <td className="px-5 py-4 font-sans text-[15px] leading-[1.75] text-[#3f3f3f]">{row.purpose}</td>
                              <td className="px-5 py-4"><Pill type={row.type} /></td>
                              <td className="px-5 py-4 font-sans text-[15px] text-[#3f3f3f]">{row.duration}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {section.bullets && (
                  <ul className="mt-5 list-disc space-y-3 pl-7 font-sans text-[15.5px] leading-[1.85] text-[#3f3f3f] marker:text-[#4b4b4b]">
                    {section.bullets.map((item) => <li key={item} className="pl-2">{item}</li>)}
                  </ul>
                )}
                {section.outro && <p className="mt-5 font-sans text-[15.5px] leading-[1.85] text-[#3f3f3f]">{section.outro}</p>}
              </section>
              {index < sections.length - 1 && <div className="border-t border-dotted border-accent/70" />}
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-dotted border-accent/70 pt-8 text-[14px] text-[#3f3f3f]">
          {showCookie && (
            <button onClick={onOpenCookieBanner} className="mb-4 block font-sans text-[14px] font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">
              Cookie settings
            </button>
          )}
          <p className="font-sans">
            See also our{' '}
            <button onClick={() => onNavigate(title === 'Privacy Policy' ? 'terms' : title === 'Terms & Conditions' ? 'privacy' : 'privacy')} className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">
              {title === 'Cookie Policy' ? 'Privacy Policy' : title === 'Privacy Policy' ? 'Terms & Conditions' : 'Privacy Policy'}
            </button>
            {title === 'Cookie Policy' && (
              <>
                {' '}and{' '}
                <button onClick={() => onNavigate('terms')} className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">Terms &amp; Conditions</button>
              </>
            )}.
          </p>
        </div>
      </section>
    </div>
  );
}

export function LegalPage({ page, onNavigate, onOpenCookieBanner }: PageProps) {
  if (page === 'terms') {
    return <LegalLayout title="Terms & Conditions" intro="These Terms & Conditions govern your access to and use of the Nexora website and services. Please read them carefully before using our website or engaging our services." agreement="By accessing our website or using our services, you agree to these Terms & Conditions." sections={termsSections} onNavigate={onNavigate} onOpenCookieBanner={onOpenCookieBanner} />;
  }
  if (page === 'cookies') {
    return <LegalLayout title="Cookie Policy" intro="This Cookie Policy explains how Nexora uses cookies and similar technologies on our website, what they do, and how you can control them." agreement="By continuing to use our website, you agree that we can place cookies on your device as described in this policy, unless you choose to disable them." sections={cookieSections} onNavigate={onNavigate} onOpenCookieBanner={onOpenCookieBanner} showCookie />;
  }
  return <LegalLayout title="Privacy Policy" intro="Nexora (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) cares about your privacy and is committed to being transparent about how we handle your personal information. This Privacy Policy explains what we collect, why we collect it, and how you can manage it." agreement="By using our website or services, you agree to the practices described in this policy." sections={privacySections} onNavigate={onNavigate} onOpenCookieBanner={onOpenCookieBanner} showCookie />;
}
