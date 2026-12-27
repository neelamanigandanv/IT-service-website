import { Icon } from './icons';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenCookieBanner: () => void;
  variant?: 'default' | 'services';
}

export function Footer({ onNavigate, onOpenCookieBanner, variant = 'default' }: FooterProps) {
  const handleNav = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (variant === 'services') {
    return (
      <footer className="border-t border-white/10 bg-so-deep text-white">
        <div className="mx-auto max-w-[1176px] px-6 py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
            <div className="space-y-4 lg:col-span-1">
              <button onClick={() => handleNav('home')} className="flex items-center gap-2 font-['Space_Grotesk'] text-2xl font-semibold tracking-[-0.02em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-so-mint">
                <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-so-mint text-base font-bold text-so-ink">n</span>
                nexora
              </button>
              <p className="text-xs leading-6 text-so-text-dark">
                Connected growth systems for forward-looking enterprises. Bridging strategic vision with custom software execution, intelligent AI agents and predictable revenue funnels.
              </p>
              <p className="text-[11px] text-so-text-dark">Global delivery · US · UK · Europe · APAC</p>
            </div>

            <div className="space-y-3">
              <p className="font-['IBM_Plex_Mono'] text-[11px] font-medium uppercase tracking-[0.12em] text-so-mint">WHAT WE DO</p>
              <ul className="space-y-2 text-xs text-so-text-dark">
                <li><button onClick={() => handleNav('what-we-do-overview')} className="text-left transition-colors hover:text-white">Overview & Methodology</button></li>
                <li><button onClick={() => handleNav('business-growth-consulting')} className="text-left transition-colors hover:text-white">Business Growth & Consulting</button></li>
                <li><button onClick={() => handleNav('tech-engineering')} className="text-left transition-colors hover:text-white">Tech & Engineering</button></li>
                <li><button onClick={() => handleNav('ai-automation')} className="text-left transition-colors hover:text-white">AI Automation & Intelligent Solutions</button></li>
                <li><button onClick={() => handleNav('digital-growth')} className="text-left transition-colors hover:text-white">Digital Growth & Experience</button></li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-['IBM_Plex_Mono'] text-[11px] font-medium uppercase tracking-[0.12em] text-so-mint">SOLUTIONS</p>
              <ul className="space-y-2 text-xs text-so-text-dark">
                {['Enterprise Platform Scale', 'Autonomous Workflow Swarms', 'Intelligent Document Extraction', 'High-Converting Demand Funnels', 'Legacy System Modernization'].map((label) => (
                  <li key={label}><button onClick={() => handleNav('solutions')} className="text-left transition-colors hover:text-white">{label}</button></li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-['IBM_Plex_Mono'] text-[11px] font-medium uppercase tracking-[0.12em] text-so-mint">INSIGHTS</p>
              <ul className="space-y-2 text-xs text-so-text-dark">
                <li><button onClick={() => handleNav('blog')} className="text-left transition-colors hover:text-white">Engineering & AI Blog</button></li>
                <li><button onClick={() => handleNav('case-studies')} className="text-left transition-colors hover:text-white">Client Case Studies</button></li>
                <li><button onClick={() => handleNav('blog')} className="text-left transition-colors hover:text-white">Technical Architecture Papers</button></li>
                <li><button onClick={() => handleNav('case-studies')} className="text-left transition-colors hover:text-white">Verified ROI Reports</button></li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-['IBM_Plex_Mono'] text-[11px] font-medium uppercase tracking-[0.12em] text-so-mint">COMPANY</p>
            <ul className="space-y-2 text-xs text-so-text-dark">
              <li><button onClick={() => handleNav('about-us')} className="text-left transition-colors hover:text-white">About Us</button></li>
              <li><button onClick={() => handleNav('contact')} className="text-left transition-colors hover:text-white">Contact Us</button></li>
              <li><button onClick={() => handleNav('careers')} className="text-left transition-colors hover:text-white">Careers</button></li>
              <li><button onClick={() => handleNav('partners')} className="text-left transition-colors hover:text-white">Partners</button></li>
              <li><button onClick={() => handleNav('terms')} className="text-left transition-colors hover:text-white">Terms & Conditions</button></li>
              <li><button onClick={() => handleNav('privacy')} className="text-left transition-colors hover:text-white">Privacy Policy</button></li>
              <li><button onClick={() => handleNav('cookies')} className="text-left transition-colors hover:text-white">Cookie Policy</button></li>
              <li><button onClick={onOpenCookieBanner} className="text-left transition-colors hover:text-white">Cookie settings</button></li>
            </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-so-text-dark md:flex-row">
            <p>© 2026 Nexora Inc. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-6">
              <button onClick={() => handleNav('terms')} className="hover:text-white hover:underline">Terms of Service</button>
              <button onClick={() => handleNav('privacy')} className="hover:text-white hover:underline">Privacy Notice</button>
              <button onClick={() => handleNav('cookies')} className="hover:text-white hover:underline">Cookie Policy</button>
              <button onClick={onOpenCookieBanner} className="hover:text-white hover:underline">Cookie settings</button>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="border-t border-[#dcded0] bg-[#112c29] text-ivory">
      {/* Main footer grid */}
      <div className="w-full px-6 py-14 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Col 1: Brand & Identity */}
          <div className="lg:col-span-1 space-y-4">
            <button
              onClick={() => handleNav('home')}
              className="flex items-center gap-2 font-heading text-2xl font-bold tracking-tight text-white focus-visible:outline-none"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-accent text-lg font-bold text-white">
                n/
              </span>
              nexora<span className="-ml-1 text-accent">.</span>
            </button>
            <p className="text-xs leading-6 text-[#bad0c4]">
              Connected growth systems for forward-looking enterprises. Bridging strategic vision with custom software execution, intelligent AI agents, and predictable revenue funnels.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-sand ring-1 ring-white/10">
                <Icon name="globe" className="h-4 w-4" />
              </span>
              <div className="text-[11px] text-[#c0d4c8]">
                <p className="font-medium text-white">Global Delivery</p>
                <p>US · UK · Europe · APAC</p>
              </div>
            </div>
          </div>

          {/* Col 2: What We Do */}
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-sand">What We Do</p>
            <ul className="space-y-2 text-xs text-[#c0d4c8]">
              <li><button onClick={() => handleNav('what-we-do-overview')} className="transition-colors hover:text-white">Overview & Methodology</button></li>
              <li><button onClick={() => handleNav('business-growth-consulting')} className="text-left transition-colors hover:text-white">Business Growth & Consulting</button></li>
              <li><button onClick={() => handleNav('tech-engineering')} className="text-left transition-colors hover:text-white">Tech & Engineering</button></li>
              <li><button onClick={() => handleNav('ai-automation')} className="text-left transition-colors hover:text-white">AI Automation & Intelligent Solutions</button></li>
              <li><button onClick={() => handleNav('digital-growth')} className="text-left transition-colors hover:text-white">Digital Growth & Experience</button></li>
            </ul>
          </div>

          {/* Col 3: Solutions */}
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-sand">Solutions</p>
            <ul className="space-y-2 text-xs text-[#c0d4c8]">
              {['Enterprise Platform Scale', 'Autonomous Workflow Swarms', 'Intelligent Document Extraction', 'High-Converting Demand Funnels', 'Legacy System Modernization'].map((label) => (
                <li key={label}><button onClick={() => handleNav('solutions')} className="text-left transition-colors hover:text-white">{label}</button></li>
              ))}
            </ul>
          </div>

          {/* Col 4: Insights */}
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-sand">Insights</p>
            <ul className="space-y-2 text-xs text-[#c0d4c8]">
              <li><button onClick={() => handleNav('blog')} className="transition-colors hover:text-white">Engineering & AI Blog</button></li>
              <li><button onClick={() => handleNav('case-studies')} className="transition-colors hover:text-white">Client Case Studies</button></li>
              <li><button onClick={() => handleNav('blog')} className="transition-colors hover:text-white">Technical Architecture Papers</button></li>
              <li><button onClick={() => handleNav('case-studies')} className="transition-colors hover:text-white">Verified ROI Reports</button></li>
            </ul>
          </div>

          {/* Col 5: Company, Careers & Partners */}
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-sand">Company & Ecosystem</p>
            <ul className="space-y-2 text-xs text-[#c0d4c8]">
              <li><button onClick={() => handleNav('about-us')} className="transition-colors hover:text-white">About Us</button></li>
              <li><button onClick={() => handleNav('contact')} className="transition-colors hover:text-white">Contact Us</button></li>
              <li><button onClick={() => handleNav('careers')} className="flex items-center gap-2 transition-colors hover:text-white"><span>Careers</span><span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-white">Hiring</span></button></li>
              <li><button onClick={() => handleNav('partners')} className="flex items-center gap-2 transition-colors hover:text-white"><span>Partners</span><span className="rounded-full bg-sand/20 px-2 py-0.5 text-[10px] font-semibold text-sand">Ecosystem</span></button></li>
              <li><button onClick={() => handleNav('terms')} className="transition-colors hover:text-white">Terms & Conditions</button></li>
              <li><button onClick={() => handleNav('privacy')} className="transition-colors hover:text-white">Privacy Policy</button></li>
              <li><button onClick={() => handleNav('cookies')} className="transition-colors hover:text-white">Cookie Policy</button></li>
              <li><button onClick={onOpenCookieBanner} className="flex items-center gap-1.5 text-sand hover:underline font-medium pt-1"><Icon name="cookie" className="h-3.5 w-3.5" />Cookie settings</button></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#a4baa9] md:flex-row">
          <p>© {new Date().getFullYear()} Nexora Inc. All rights reserved. Enterprise Consulting & Software Engineering.</p>
          <div className="flex flex-wrap items-center gap-6">
            <button onClick={() => handleNav('terms')} className="hover:text-white hover:underline">Terms of Service</button>
            <span className="text-white/20">|</span>
            <button onClick={() => handleNav('privacy')} className="hover:text-white hover:underline">Privacy Notice</button>
            <span className="text-white/20">|</span>
            <button onClick={() => handleNav('cookies')} className="hover:text-white hover:underline">Cookie Policy</button>
            <span className="text-white/20">|</span>
            <button onClick={onOpenCookieBanner} className="hover:text-white hover:underline flex items-center gap-1"><Icon name="cookie" className="h-3 w-3 text-sand" />Cookie settings</button>
            <span className="text-white/20">|</span>
            <button onClick={scrollToTop} className="flex items-center gap-1.5 text-sand transition-colors hover:text-white">Back to top<Icon name="arrow" className="h-3 w-3 -rotate-90" /></button>
          </div>
        </div>
      </div>
    </footer>
  );
}
