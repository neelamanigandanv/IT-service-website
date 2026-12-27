import { useState, useRef, useEffect } from 'react';
import { Icon } from './icons';
import { PageId } from '../types';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onBookCall: () => void;
  hasDarkHero?: boolean;
}

export function Navbar({ currentPage, onNavigate, onBookCall, hasDarkHero = false }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [whatWeDoOpen, setWhatWeDoOpen] = useState(false);
  const [insightsOpen, setInsightsOpen] = useState(false);
  const [mobileWhatWeDoOpen, setMobileWhatWeDoOpen] = useState(true);
  const [mobileInsightsOpen, setMobileInsightsOpen] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  const whatWeDoRef = useRef<HTMLDivElement>(null);
  const insightsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      setScrolled(y > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (whatWeDoRef.current && !whatWeDoRef.current.contains(event.target as Node)) {
        setWhatWeDoOpen(false);
      }
      if (insightsRef.current && !insightsRef.current.contains(event.target as Node)) {
        setInsightsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLinkClick = (page: PageId) => {
    onNavigate(page);
    setWhatWeDoOpen(false);
    setInsightsOpen(false);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isWhatWeDoActive = [
    'what-we-do-overview',
    'business-growth-consulting',
    'tech-engineering',
    'ai-automation',
    'digital-growth',
  ].includes(currentPage);
  const isInsightsActive = ['blog', 'case-studies'].includes(currentPage);
  const useLightHeaderContent = (hasDarkHero || currentPage === 'home' || currentPage === 'what-we-do-overview' || currentPage === 'tech-engineering' || currentPage === 'ai-automation' || currentPage === 'digital-growth' || currentPage === 'business-growth-consulting' || currentPage === 'case-studies' || currentPage === 'careers' || currentPage === 'about-us') && !scrolled;
  const isAboutHero = currentPage === 'about-us' && !scrolled;
  const activeNavLink = isAboutHero ? 'text-[#2de0c4]' : useLightHeaderContent ? 'text-[#12E6C8]' : 'text-accent';
  const inactiveNavLink = isAboutHero ? 'text-white hover:text-[#2de0c4]' : useLightHeaderContent ? 'text-white/90 hover:text-[#12E6C8]' : 'text-ink hover:text-accent';
  const headerBackground =
    isAboutHero
      ? 'border-transparent bg-transparent'
      : (currentPage === 'careers') && !scrolled
        ? 'border-transparent bg-[#5b7f99]'
        : useLightHeaderContent
          ? 'border-transparent bg-transparent'
          : scrolled
            ? 'border-line/70 bg-ivory/95 backdrop-blur-md shadow-[0_4px_20px_rgba(35,38,38,0.05)]'
            : 'border-transparent bg-ivory';

  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-all duration-300 ${headerBackground}`}>
      <div className="flex w-full items-center justify-between gap-5 px-6 py-4 lg:px-10">
        <button
          onClick={() => handleLinkClick('home')}
          aria-label="Nexora home"
          className={`flex min-h-11 items-center gap-2.5 font-heading text-[27px] font-bold tracking-[-1.3px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${useLightHeaderContent ? 'text-white' : 'text-[#14403A]'}`}
        >
          <span className={`flex h-8 w-8 items-center justify-center rounded-md text-xl tracking-[-3px] ${isAboutHero ? 'bg-[#2de0c4] text-[#0a3b3a]' : useLightHeaderContent ? 'bg-[#12E6C8] text-[#042522]' : 'bg-accent text-white'}`}>n/</span>
          nexora<span className={`-ml-2 ${isAboutHero ? 'text-[#2de0c4]' : useLightHeaderContent ? 'text-[#12E6C8]' : 'text-accent'}`}>.</span>
        </button>

        <nav aria-label="Main navigation" className="hidden flex-1 items-center justify-center gap-6 xl:gap-8 lg:flex">
          <button onClick={() => handleLinkClick('home')} className={`flex min-h-11 items-center text-[18px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${currentPage === 'home' ? activeNavLink : inactiveNavLink}`}>Home</button>
          <div ref={whatWeDoRef} className="relative" onMouseEnter={() => setWhatWeDoOpen(true)} onMouseLeave={() => setWhatWeDoOpen(false)}>
            <button onClick={() => setWhatWeDoOpen(!whatWeDoOpen)} aria-expanded={whatWeDoOpen} aria-haspopup="true" className={`flex min-h-11 items-center gap-1.5 text-[18px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${isWhatWeDoActive ? activeNavLink : inactiveNavLink}`}>
              <span>What We Do</span>
              <Icon name="chevron-down" className={`h-4 w-4 transition-transform duration-200 ${whatWeDoOpen ? 'rotate-180 text-accent' : ''}`} />
            </button>
            {whatWeDoOpen && (
              <div className="absolute left-1/2 top-full w-[580px] -translate-x-1/2 animate-[panel-in_180ms_ease-out] pt-2">
                <div className="overflow-hidden rounded-2xl border border-line bg-ivory p-4 shadow-xl ring-1 ring-ink/5">
                  <div className="mb-3 flex items-center justify-between border-b border-line px-3 pb-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-accent">Capabilities & Delivery</p>
                      <p className="text-xs text-muted">Integrated cross-discipline practice areas</p>
                    </div>
                    <button onClick={() => handleLinkClick('what-we-do-overview')} className="flex items-center gap-1 text-xs font-medium text-accent hover:underline">View All Overview <Icon name="arrow" className="h-3 w-3" /></button>
                  </div>
                  <div className="grid grid-cols-1 gap-1">
                    {[
                      { page: 'business-growth-consulting' as PageId, icon: 'compass' as const, title: 'Business Growth & Consulting', desc: 'Strategic direction, operational bottleneck audits, GTM & scaling roadmaps.' },
                      { page: 'tech-engineering' as PageId, icon: 'code' as const, title: 'Tech & Engineering', desc: 'Custom software, web applications, cloud modernizations & 99.99% uptime.' },
                      { page: 'ai-automation' as PageId, icon: 'spark' as const, title: 'AI Automation & Intelligent Solutions', desc: 'Autonomous agent swarms, document processing, RAG copilots & zero data leaks.' },
                      { page: 'digital-growth' as PageId, icon: 'chart' as const, title: 'Digital Growth & Experience', desc: 'High-intent SEO, performance paid acquisition, CRO & multi-touch CRM attribution.' },
                    ].map((item) => (
                      <button key={item.page} onClick={() => handleLinkClick(item.page)} className={`group flex items-start gap-3.5 rounded-xl p-3 text-left transition-colors hover:bg-sage/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${currentPage === item.page ? 'bg-sage' : ''}`}>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white"><Icon name={item.icon} className="h-4.5 w-4.5" /></span>
                        <div>
                          <p className="text-sm font-semibold text-ink group-hover:text-accent">{item.title}</p>
                          <p className="line-clamp-1 text-xs text-muted">{item.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
          <button onClick={() => handleLinkClick('solutions')} className={`flex min-h-11 items-center text-[18px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${currentPage === 'solutions' ? activeNavLink : inactiveNavLink}`}>Solutions</button>
          <div ref={insightsRef} className="relative" onMouseEnter={() => setInsightsOpen(true)} onMouseLeave={() => setInsightsOpen(false)}>
            <button onClick={() => setInsightsOpen(!insightsOpen)} aria-expanded={insightsOpen} aria-haspopup="true" className={`flex min-h-11 items-center gap-1.5 text-[18px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${isInsightsActive ? activeNavLink : inactiveNavLink}`}>
              <span>Insights</span>
              <Icon name="chevron-down" className={`h-4 w-4 transition-transform duration-200 ${insightsOpen ? 'rotate-180 text-accent' : ''}`} />
            </button>
            {insightsOpen && (
              <div className="absolute left-1/2 top-full w-[340px] -translate-x-1/2 animate-[panel-in_180ms_ease-out] pt-2">
                <div className="overflow-hidden rounded-2xl border border-line bg-ivory p-3 shadow-xl ring-1 ring-ink/5">
                  <button onClick={() => handleLinkClick('blog')} className={`group flex w-full items-start gap-3.5 rounded-xl p-3 text-left transition-colors hover:bg-sage/70 ${currentPage === 'blog' ? 'bg-sage' : ''}`}>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white"><Icon name="pencil" className="h-4 w-4" /></span>
                    <div><p className="text-sm font-semibold text-ink group-hover:text-accent">Blog</p><p className="text-xs text-muted">Technical deep dives and thought leadership.</p></div>
                  </button>
                  <button onClick={() => handleLinkClick('case-studies')} className={`group mt-1 flex w-full items-start gap-3.5 rounded-xl p-3 text-left transition-colors hover:bg-sage/70 ${currentPage === 'case-studies' ? 'bg-sage' : ''}`}>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white"><Icon name="chart" className="h-4 w-4" /></span>
                    <div><p className="text-sm font-semibold text-ink group-hover:text-accent">Case Studies</p><p className="text-xs text-muted">Verified ROI and outcome reports.</p></div>
                  </button>
                </div>
              </div>
            )}
          </div>
          <button onClick={() => handleLinkClick('about-us')} className={`flex min-h-11 items-center text-[18px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${currentPage === 'about-us' ? activeNavLink : inactiveNavLink}`}>About Us</button>
        </nav>

        <div className="hidden lg:block">
          <button onClick={onBookCall} className="btn-shine group relative inline-flex h-[56px] min-w-[196px] items-center justify-center overflow-hidden whitespace-nowrap rounded-[8px] bg-[#008080] px-8 font-sans text-[16px] font-medium tracking-[0.01em] text-white shadow-[0_10px_24px_rgba(0,128,128,0.2)] transition-[background-color,box-shadow] duration-300 hover:bg-[#006a6a] hover:shadow-[0_14px_30px_rgba(0,128,128,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 active:scale-[0.99]">
            <span className="relative z-10">Book a strategy call</span>
          </button>
        </div>

        <button onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors lg:hidden ${useLightHeaderContent ? 'border-white/20 text-white hover:border-white/40' : 'border-line text-ink hover:border-accent/40'}`}>
          <Icon name={mobileOpen ? 'close' : 'menu'} className="h-5 w-5" />
        </button>
      </div>

      {mobileOpen && (
        <nav aria-label="Mobile navigation" className="max-h-[85vh] overflow-y-auto border-t border-line bg-ivory px-6 pb-6 pt-3 lg:hidden">
          <div className="space-y-1">
            <button onClick={() => handleLinkClick('home')} className={`flex min-h-12 w-full items-center justify-between border-b border-line text-sm font-medium ${currentPage === 'home' ? 'text-accent font-semibold' : 'text-ink'}`}><span>Home</span></button>
            <div className="border-b border-line py-2">
              <button onClick={() => setMobileWhatWeDoOpen(!mobileWhatWeDoOpen)} className="flex min-h-11 w-full items-center justify-between text-sm font-semibold text-ink">
                <span className="flex items-center gap-2"><Icon name="layers" className="h-4 w-4 text-accent" />What We Do</span>
                <Icon name="chevron-down" className={`h-4 w-4 transition-transform ${mobileWhatWeDoOpen ? 'rotate-180' : ''}`} />
              </button>
              {mobileWhatWeDoOpen && (
                <div className="mt-1 space-y-1 border-l-2 border-accent/20 pl-4">
                  <button onClick={() => handleLinkClick('what-we-do-overview')} className={`flex min-h-10 w-full items-center text-left text-xs font-medium ${currentPage === 'what-we-do-overview' ? 'text-accent font-semibold' : 'text-muted'}`}>• View All Overview</button>
                  <button onClick={() => handleLinkClick('business-growth-consulting')} className={`flex min-h-10 w-full items-center text-left text-xs font-medium ${currentPage === 'business-growth-consulting' ? 'text-accent font-semibold' : 'text-muted'}`}>• Business Growth & Consulting</button>
                  <button onClick={() => handleLinkClick('tech-engineering')} className={`flex min-h-10 w-full items-center text-left text-xs font-medium ${currentPage === 'tech-engineering' ? 'text-accent font-semibold' : 'text-muted'}`}>• Tech & Engineering</button>
                  <button onClick={() => handleLinkClick('ai-automation')} className={`flex min-h-10 w-full items-center text-left text-xs font-medium ${currentPage === 'ai-automation' ? 'text-accent font-semibold' : 'text-muted'}`}>• AI Automation & Intelligent Solutions</button>
                  <button onClick={() => handleLinkClick('digital-growth')} className={`flex min-h-10 w-full items-center text-left text-xs font-medium ${currentPage === 'digital-growth' ? 'text-accent font-semibold' : 'text-muted'}`}>• Digital Growth & Experience</button>
                </div>
              )}
            </div>
            <button onClick={() => handleLinkClick('solutions')} className={`flex min-h-12 w-full items-center justify-between border-b border-line text-sm font-medium ${currentPage === 'solutions' ? 'text-accent font-semibold' : 'text-ink'}`}><span>Solutions</span></button>
            <div className="border-b border-line py-2">
              <button onClick={() => setMobileInsightsOpen(!mobileInsightsOpen)} className="flex min-h-11 w-full items-center justify-between text-sm font-semibold text-ink">
                <span className="flex items-center gap-2"><Icon name="chart" className="h-4 w-4 text-accent" />Insights</span>
                <Icon name="chevron-down" className={`h-4 w-4 transition-transform ${mobileInsightsOpen ? 'rotate-180' : ''}`} />
              </button>
              {mobileInsightsOpen && (
                <div className="mt-1 space-y-1 border-l-2 border-accent/20 pl-4">
                  <button onClick={() => handleLinkClick('blog')} className={`flex min-h-10 w-full items-center text-left text-xs font-medium ${currentPage === 'blog' ? 'text-accent font-semibold' : 'text-muted'}`}> Blog</button>
                  <button onClick={() => handleLinkClick('case-studies')} className={`flex min-h-10 w-full items-center text-left text-xs font-medium ${currentPage === 'case-studies' ? 'text-accent font-semibold' : 'text-muted'}`}> Case Studies</button>
                </div>
              )}
            </div>
            <button onClick={() => handleLinkClick('about-us')} className={`flex min-h-12 w-full items-center justify-between border-b border-line text-sm font-medium ${currentPage === 'about-us' ? 'text-accent font-semibold' : 'text-ink'}`}><span>About Us</span></button>
            <div className="pt-5">
              <button onClick={() => { onBookCall(); setMobileOpen(false); }} className="btn-shine group relative inline-flex h-[52px] w-full items-center justify-center overflow-hidden whitespace-nowrap rounded-[8px] bg-[#008080] px-8 font-sans text-[15px] font-medium tracking-[0.01em] text-white shadow-[0_10px_24px_rgba(0,128,128,0.2)] transition-[background-color,box-shadow] duration-300 hover:bg-[#006a6a] active:scale-[0.99]"><span className="relative z-10">Book a strategy call</span></button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

