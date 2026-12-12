import { useState, useRef, useEffect } from 'react';
import { Icon } from './icons';
import { PageId } from '../types';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onBookCall: () => void;
}

export function Navbar({ currentPage, onNavigate, onBookCall }: NavbarProps) {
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

  // Close dropdowns when clicking outside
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

  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-all duration-300 ${scrolled ? 'border-white/10 bg-black/95 shadow-[0_8px_24px_rgba(0,0,0,0.28)] backdrop-blur-md' : 'border-transparent bg-transparent'}`}>
      <div className="flex w-full items-center justify-between gap-5 px-6 py-4 lg:px-10">
        {/* Logo */}
        <button
          onClick={() => handleLinkClick('home')}
          aria-label="Nexora home"
          className={`flex min-h-11 items-center gap-2.5 font-heading text-[27px] font-bold tracking-[-1.3px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${scrolled ? 'text-white' : 'text-[#14403A]'}`}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent text-xl tracking-[-3px] text-white">
            n/
          </span>
          nexora<span className="-ml-2 text-accent">.</span>
        </button>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden flex-1 items-center justify-center gap-6 xl:gap-8 lg:flex">
          {/* Home link */}
          <button
            onClick={() => handleLinkClick('home')}
            className={`flex min-h-11 items-center text-[17px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${currentPage === 'home' ? (scrolled ? 'text-[#7fd6cf] font-semibold' : 'text-accent font-semibold') : (scrolled ? 'text-white/90 hover:text-white' : 'text-[#14403A] hover:text-accent')}`}
          >
            Home
          </button>

          {/* WHAT WE DO DROPDOWN */}
          <div
            ref={whatWeDoRef}
            className="relative"
            onMouseEnter={() => setWhatWeDoOpen(true)}
            onMouseLeave={() => setWhatWeDoOpen(false)}
          >
            <button
              onClick={() => setWhatWeDoOpen(!whatWeDoOpen)}
              aria-expanded={whatWeDoOpen}
              aria-haspopup="true"
              className={`flex min-h-11 items-center gap-1.5 text-[17px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${isWhatWeDoActive ? (scrolled ? 'text-[#7fd6cf] font-semibold' : 'text-accent font-semibold') : (scrolled ? 'text-white/90 hover:text-white' : 'text-[#14403A] hover:text-accent')}`}
            >
              <span>What We Do</span>
              <Icon
                name="chevron-down"
                className={`h-4 w-4 transition-transform duration-200 ${whatWeDoOpen ? 'rotate-180 text-accent' : ''
                  }`}
              />
            </button>

            {whatWeDoOpen && (
              <div className="absolute left-1/2 top-full -translate-x-1/2 pt-2 w-[580px] animate-[panel-in_180ms_ease-out]">
                <div className="overflow-hidden rounded-2xl border border-line bg-ivory p-4 shadow-xl ring-1 ring-ink/5">
                  <div className="border-b border-line pb-3 mb-3 px-3 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                        Capabilities & Delivery
                      </p>
                      <p className="text-xs text-muted">Integrated cross-discipline practice areas</p>
                    </div>
                    <button
                      onClick={() => handleLinkClick('what-we-do-overview')}
                      className="text-xs font-medium text-accent hover:underline flex items-center gap-1"
                    >
                      View All Overview <Icon name="arrow" className="h-3 w-3" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-1">
                    {/* 1. Overview */}
                    <button
                      onClick={() => handleLinkClick('what-we-do-overview')}
                      className={`group flex items-start gap-3.5 rounded-xl p-3 text-left transition-colors hover:bg-sage/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${currentPage === 'what-we-do-overview' ? 'bg-sage' : ''
                        }`}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                        <Icon name="layers" className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold text-ink group-hover:text-accent">
                            Overview
                          </p>
                          <span className="rounded bg-accent/15 px-1.5 py-0.5 text-[10px] font-semibold text-accent">
                            Full Scope
                          </span>
                        </div>
                        <p className="text-xs text-muted line-clamp-1">
                          Comprehensive index of all 4 service disciplines & integrated framework.
                        </p>
                      </div>
                    </button>

                    {/* 2. Business Growth & Consulting */}
                    <button
                      onClick={() => handleLinkClick('business-growth-consulting')}
                      className={`group flex items-start gap-3.5 rounded-xl p-3 text-left transition-colors hover:bg-sage/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${currentPage === 'business-growth-consulting' ? 'bg-sage' : ''
                        }`}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                        <Icon name="compass" className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-ink group-hover:text-accent">
                          Business Growth & Consulting
                        </p>
                        <p className="text-xs text-muted line-clamp-1">
                          Strategic direction, operational bottleneck audits, GTM & scaling roadmaps.
                        </p>
                      </div>
                    </button>

                    {/* 3. Tech & Engineering */}
                    <button
                      onClick={() => handleLinkClick('tech-engineering')}
                      className={`group flex items-start gap-3.5 rounded-xl p-3 text-left transition-colors hover:bg-sage/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${currentPage === 'tech-engineering' ? 'bg-sage' : ''
                        }`}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                        <Icon name="code" className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-ink group-hover:text-accent">
                          Tech & Engineering
                        </p>
                        <p className="text-xs text-muted line-clamp-1">
                          Custom software, web applications, cloud modernizations & 99.99% uptime.
                        </p>
                      </div>
                    </button>

                    {/* 4. AI Automation & Intelligent Solutions */}
                    <button
                      onClick={() => handleLinkClick('ai-automation')}
                      className={`group flex items-start gap-3.5 rounded-xl p-3 text-left transition-colors hover:bg-sage/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${currentPage === 'ai-automation' ? 'bg-sage' : ''
                        }`}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                        <Icon name="spark" className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-ink group-hover:text-accent">
                          AI Automation & Intelligent Solutions
                        </p>
                        <p className="text-xs text-muted line-clamp-1">
                          Autonomous agent swarms, document processing, RAG copilots & zero data leaks.
                        </p>
                      </div>
                    </button>

                    {/* 5. Digital Growth & Experience */}
                    <button
                      onClick={() => handleLinkClick('digital-growth')}
                      className={`group flex items-start gap-3.5 rounded-xl p-3 text-left transition-colors hover:bg-sage/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${currentPage === 'digital-growth' ? 'bg-sage' : ''
                        }`}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                        <Icon name="chart" className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-ink group-hover:text-accent">
                          Digital Growth & Experience
                        </p>
                        <p className="text-xs text-muted line-clamp-1">
                          High-intent SEO, performance paid acquisition, CRO & multi-touch CRM attribution.
                        </p>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* SOLUTIONS PAGE LINK */}
          <button
            onClick={() => handleLinkClick('solutions')}
            className={`flex min-h-11 items-center text-[17px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${currentPage === 'solutions' ? (scrolled ? 'text-[#7fd6cf] font-semibold' : 'text-accent font-semibold') : (scrolled ? 'text-white/90 hover:text-white' : 'text-[#14403A] hover:text-accent')}`}
          >
            Solutions
          </button>

          {/* INSIGHTS DROPDOWN */}
          <div
            ref={insightsRef}
            className="relative"
            onMouseEnter={() => setInsightsOpen(true)}
            onMouseLeave={() => setInsightsOpen(false)}
          >
            <button
              onClick={() => setInsightsOpen(!insightsOpen)}
              aria-expanded={insightsOpen}
              aria-haspopup="true"
              className={`flex min-h-11 items-center gap-1.5 text-[17px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${isInsightsActive ? (scrolled ? 'text-[#7fd6cf] font-semibold' : 'text-accent font-semibold') : (scrolled ? 'text-white/90 hover:text-white' : 'text-[#14403A] hover:text-accent')}`}
            >
              <span>Insights</span>
              <Icon
                name="chevron-down"
                className={`h-4 w-4 transition-transform duration-200 ${insightsOpen ? 'rotate-180 text-accent' : ''
                  }`}
              />
            </button>

            {insightsOpen && (
              <div className="absolute left-1/2 top-full -translate-x-1/2 pt-2 w-80 animate-[panel-in_180ms_ease-out]">
                <div className="overflow-hidden rounded-2xl border border-line bg-ivory p-3 shadow-xl ring-1 ring-ink/5">
                  <div className="border-b border-line pb-2 mb-2 px-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                      Knowledge & Evidence
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-1">
                    {/* Blog Page */}
                    <button
                      onClick={() => handleLinkClick('blog')}
                      className={`group flex items-start gap-3 rounded-xl p-2.5 text-left transition-colors hover:bg-sage/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${currentPage === 'blog' ? 'bg-sage' : ''
                        }`}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white">
                        <Icon name="book-open" className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-ink group-hover:text-accent">
                          Blog
                        </p>
                        <p className="text-xs text-muted">
                          Deep dives on engineering, AI and B2B growth.
                        </p>
                      </div>
                    </button>

                    {/* Case Studies Page */}
                    <button
                      onClick={() => handleLinkClick('case-studies')}
                      className={`group flex items-start gap-3 rounded-xl p-2.5 text-left transition-colors hover:bg-sage/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${currentPage === 'case-studies' ? 'bg-sage' : ''
                        }`}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white">
                        <Icon name="star" className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-ink group-hover:text-accent">
                          Case Studies
                        </p>
                        <p className="text-xs text-muted">
                          Verified results, metrics & enterprise launches.
                        </p>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ABOUT US LINK */}
          <button
            onClick={() => handleLinkClick('about-us')}
            className={`flex min-h-11 items-center text-[17px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${currentPage === 'about-us' ? (scrolled ? 'text-[#7fd6cf] font-semibold' : 'text-accent font-semibold') : (scrolled ? 'text-white/90 hover:text-white' : 'text-[#14403A] hover:text-accent')}`}
          >
            About Us
          </button>
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onBookCall}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2.5 rounded-[12px] bg-accent px-6 py-2.5 text-[15px] font-semibold leading-none text-white shadow-[0_8px_24px_rgba(0,128,128,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#006969] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <span>Book Strategy Call</span>
            <Icon name="arrow" className="h-4 w-4 -rotate-45" />
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${scrolled ? 'border-white/20 text-white' : 'border-[#d8cfbf] text-[#14403A]'}`}
        >
          <Icon name={mobileOpen ? 'close' : 'menu'} />
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-line bg-ivory px-6 pb-6 pt-3 lg:hidden max-h-[85vh] overflow-y-auto"
        >
          <div className="space-y-1">
            {/* Home */}
            <button
              onClick={() => handleLinkClick('home')}
              className={`flex min-h-12 w-full items-center justify-between border-b border-line text-sm font-medium ${currentPage === 'home' ? 'text-accent font-semibold' : 'text-ink'
                }`}
            >
              <span>Home</span>
            </button>

            {/* WHAT WE DO ACCORDION */}
            <div className="border-b border-line py-2">
              <button
                onClick={() => setMobileWhatWeDoOpen(!mobileWhatWeDoOpen)}
                className="flex min-h-11 w-full items-center justify-between text-sm font-semibold text-ink"
              >
                <span className="flex items-center gap-2">
                  <Icon name="layers" className="h-4 w-4 text-accent" />
                  What We Do
                </span>
                <Icon
                  name="chevron-down"
                  className={`h-4 w-4 transition-transform ${mobileWhatWeDoOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {mobileWhatWeDoOpen && (
                <div className="mt-1 space-y-1 pl-4 border-l-2 border-accent/20">
                  <button
                    onClick={() => handleLinkClick('what-we-do-overview')}
                    className={`flex min-h-10 w-full items-center text-xs font-medium text-left ${currentPage === 'what-we-do-overview' ? 'text-accent font-semibold' : 'text-muted'
                      }`}
                  >
                    • Overview (All Disciplines)
                  </button>
                  <button
                    onClick={() => handleLinkClick('business-growth-consulting')}
                    className={`flex min-h-10 w-full items-center text-xs font-medium text-left ${currentPage === 'business-growth-consulting'
                      ? 'text-accent font-semibold'
                      : 'text-muted'
                      }`}
                  >
                    • Business Growth & Consulting
                  </button>
                  <button
                    onClick={() => handleLinkClick('tech-engineering')}
                    className={`flex min-h-10 w-full items-center text-xs font-medium text-left ${currentPage === 'tech-engineering' ? 'text-accent font-semibold' : 'text-muted'
                      }`}
                  >
                    • Tech & Engineering
                  </button>
                  <button
                    onClick={() => handleLinkClick('ai-automation')}
                    className={`flex min-h-10 w-full items-center text-xs font-medium text-left ${currentPage === 'ai-automation' ? 'text-accent font-semibold' : 'text-muted'
                      }`}
                  >
                    • AI Automation & Intelligent Solutions
                  </button>
                  <button
                    onClick={() => handleLinkClick('digital-growth')}
                    className={`flex min-h-10 w-full items-center text-xs font-medium text-left ${currentPage === 'digital-growth' ? 'text-accent font-semibold' : 'text-muted'
                      }`}
                  >
                    • Digital Growth & Experience
                  </button>
                </div>
              )}
            </div>

            {/* SOLUTIONS */}
            <button
              onClick={() => handleLinkClick('solutions')}
              className={`flex min-h-12 w-full items-center justify-between border-b border-line text-sm font-medium ${currentPage === 'solutions' ? 'text-accent font-semibold' : 'text-ink'
                }`}
            >
              <span>Solutions</span>
            </button>

            {/* INSIGHTS ACCORDION */}
            <div className="border-b border-line py-2">
              <button
                onClick={() => setMobileInsightsOpen(!mobileInsightsOpen)}
                className="flex min-h-11 w-full items-center justify-between text-sm font-semibold text-ink"
              >
                <span className="flex items-center gap-2">
                  <Icon name="book-open" className="h-4 w-4 text-accent" />
                  Insights
                </span>
                <Icon
                  name="chevron-down"
                  className={`h-4 w-4 transition-transform ${mobileInsightsOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {mobileInsightsOpen && (
                <div className="mt-1 space-y-1 pl-4 border-l-2 border-accent/20">
                  <button
                    onClick={() => handleLinkClick('blog')}
                    className={`flex min-h-10 w-full items-center text-xs font-medium text-left ${currentPage === 'blog' ? 'text-accent font-semibold' : 'text-muted'
                      }`}
                  >
                    • Blog Articles & Analysis
                  </button>
                  <button
                    onClick={() => handleLinkClick('case-studies')}
                    className={`flex min-h-10 w-full items-center text-xs font-medium text-left ${currentPage === 'case-studies' ? 'text-accent font-semibold' : 'text-muted'
                      }`}
                  >
                    • Case Studies & Client Results
                  </button>
                </div>
              )}
            </div>

            {/* ABOUT US */}
            <button
              onClick={() => handleLinkClick('about-us')}
              className={`flex min-h-12 w-full items-center justify-between border-b border-line text-sm font-medium ${currentPage === 'about-us' ? 'text-accent font-semibold' : 'text-ink'
                }`}
            >
              <span>About Us</span>
            </button>

            {/* FOOTER SHORTCUTS FOR MOBILE */}
            <div className="pt-3 pb-2 text-xs text-muted grid grid-cols-2 gap-2">
              <button
                onClick={() => handleLinkClick('careers')}
                className="text-left py-1 hover:text-accent"
              >
                Careers (Hiring)
              </button>
              <button
                onClick={() => handleLinkClick('partners')}
                className="text-left py-1 hover:text-accent"
              >
                Partners Ecosystem
              </button>
              <button
                onClick={() => handleLinkClick('terms')}
                className="text-left py-1 hover:text-accent"
              >
                Terms & Conditions
              </button>
              <button
                onClick={() => handleLinkClick('privacy')}
                className="text-left py-1 hover:text-accent"
              >
                Privacy Policy
              </button>
            </div>

            {/* Mobile Call CTA */}
            <div className="pt-4">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onBookCall();
                }}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white shadow-md hover:bg-[#006969]"
              >
                Book a Strategy Call
                <Icon name="arrow" className="h-4 w-4 -rotate-45" />
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
