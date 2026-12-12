import { useState } from 'react';
import { Icon } from './icons';
import { CookiePreferences } from '../types';

interface CookieBannerProps {
  preferences: CookiePreferences;
  isOpen: boolean;
  onSave: (prefs: Partial<CookiePreferences>) => void;
  onClose: () => void;
  onOpenPrivacy: () => void;
}

export function CookieBanner({
  preferences,
  isOpen,
  onSave,
  onClose,
  onOpenPrivacy,
}: CookieBannerProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [analytics, setAnalytics] = useState(preferences.analytics);
  const [functional, setFunctional] = useState(preferences.functional);
  const [marketing, setMarketing] = useState(preferences.marketing);

  if (!isOpen) return null;

  const handleAcceptAll = () => {
    onSave({
      necessary: true,
      analytics: true,
      functional: true,
      marketing: true,
      authorized: true,
      timestamp: new Date().toISOString(),
    });
    onClose();
  };

  const handleAcceptEssentialOnly = () => {
    onSave({
      necessary: true,
      analytics: false,
      functional: false,
      marketing: false,
      authorized: true,
      timestamp: new Date().toISOString(),
    });
    onClose();
  };

  const handleSaveCustom = () => {
    onSave({
      necessary: true,
      analytics,
      functional,
      marketing,
      authorized: true,
      timestamp: new Date().toISOString(),
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-banner-title"
      className="fixed inset-x-0 bottom-0 z-50 p-4 md:p-6 animate-[panel-in_300ms_ease-out]"
    >
      <div className="mx-auto max-w-4xl rounded-2xl border border-[#3e6659] bg-[#102a27]/95 p-5 text-ivory shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl md:p-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/25 text-sand ring-1 ring-accent/40">
              <Icon name="cookie" className="h-5 w-5" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 id="cookie-banner-title" className="font-heading text-lg font-semibold text-white">
                  Cookie Authorization & Privacy Consent
                </h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-accent/30 px-2.5 py-0.5 text-[11px] font-medium text-sand ring-1 ring-accent/50">
                  <Icon name="shield" className="h-3 w-3" />
                  GDPR & CCPA Compliant
                </span>
              </div>
              <p className="mt-2 text-xs leading-5 text-[#c8d9ce] md:text-sm">
                Nexora uses authorized cookies and telemetry to guarantee platform reliability, analyze site performance, and personalize enterprise consulting experiences. You can authorize all cookies or customize permissions below.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close cookie consent banner"
            className="hidden text-[#9ab5a7] transition-colors hover:text-white md:block"
          >
            <Icon name="close" className="h-5 w-5" />
          </button>
        </div>

        {/* Detailed Preferences Accordion */}
        {showDetails && (
          <div className="mt-5 space-y-3 rounded-xl border border-white/10 bg-white/5 p-4 text-xs">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <p className="font-semibold text-white flex items-center gap-1.5">
                  Strictly Necessary Cookies
                  <span className="rounded bg-accent/30 px-1.5 py-0.5 text-[10px] text-sand font-mono">
                    REQUIRED
                  </span>
                </p>
                <p className="mt-0.5 text-[#b2c8bc]">
                  Essential for secure navigation, session integrity, CSRF prevention, and basic site capabilities. Cannot be turned off.
                </p>
              </div>
              <span className="text-[11px] font-semibold text-sand">Always Active</span>
            </div>

            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="pr-4">
                <p className="font-semibold text-white">Analytics & Performance Cookies</p>
                <p className="mt-0.5 text-[#b2c8bc]">
                  Help us understand visitor engagement, diagnose latency bottlenecks, and refine our service workflows.
                </p>
              </div>
              <label className="relative inline-flex cursor-pointer items-center">
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="peer sr-only"
                />
                <div className="h-5 w-9 rounded-full bg-white/20 peer-checked:bg-accent peer-focus:ring-2 peer-focus:ring-sand after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:after:translate-x-full"></div>
              </label>
            </div>

            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="pr-4">
                <p className="font-semibold text-white">Functional & Personalization Cookies</p>
                <p className="mt-0.5 text-[#b2c8bc]">
                  Remember form inputs, audit tool selections, and personalized consultation parameters across sessions.
                </p>
              </div>
              <label className="relative inline-flex cursor-pointer items-center">
                <input
                  type="checkbox"
                  checked={functional}
                  onChange={(e) => setFunctional(e.target.checked)}
                  className="peer sr-only"
                />
                <div className="h-5 w-9 rounded-full bg-white/20 peer-checked:bg-accent peer-focus:ring-2 peer-focus:ring-sand after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:after:translate-x-full"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div className="pr-4">
                <p className="font-semibold text-white">Targeting & Attribution Cookies</p>
                <p className="mt-0.5 text-[#b2c8bc]">
                  Allow attribution modeling to gauge relevant B2B marketing channels and eliminate duplicate outreach.
                </p>
              </div>
              <label className="relative inline-flex cursor-pointer items-center">
                <input
                  type="checkbox"
                  checked={marketing}
                  onChange={(e) => setMarketing(e.target.checked)}
                  className="peer sr-only"
                />
                <div className="h-5 w-9 rounded-full bg-white/20 peer-checked:bg-accent peer-focus:ring-2 peer-focus:ring-sand after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:after:translate-x-full"></div>
              </label>
            </div>
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div className="flex items-center gap-4 text-xs text-[#cadccf]">
            <button
              type="button"
              onClick={() => setShowDetails(!showDetails)}
              className="flex items-center gap-1.5 font-medium underline underline-offset-4 hover:text-white"
            >
              <Icon name="settings" className="h-3.5 w-3.5" />
              {showDetails ? 'Hide Details' : 'Customize Preferences'}
            </button>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:underline hover:text-white"
            >
              Privacy Policy
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {showDetails ? (
              <button
                type="button"
                onClick={handleSaveCustom}
                className="inline-flex min-h-10 items-center justify-center rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#006969]"
              >
                Save Selected Preferences
              </button>
            ) : (
              <button
                type="button"
                onClick={handleAcceptEssentialOnly}
                className="inline-flex min-h-10 items-center justify-center rounded-xl border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-[#c8ded3] transition hover:bg-white/10 hover:text-white"
              >
                Essential Only
              </button>
            )}
            <button
              type="button"
              onClick={handleAcceptAll}
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-accent px-5 py-2 text-xs font-semibold text-white shadow-lg transition hover:bg-[#006969] hover:shadow-accent/25"
            >
              <Icon name="check" className="h-3.5 w-3.5" />
              Authorize & Accept All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CookieStatusBadge({
  authorized,
  onClick,
}: {
  authorized: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      title="Review or adjust Cookie Authorization"
      className="fixed bottom-4 left-4 z-30 hidden sm:flex items-center gap-2 rounded-full border border-line bg-ivory/95 px-3 py-1.5 text-xs text-ink shadow-md backdrop-blur-md transition-all hover:border-accent hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/15 text-accent">
        <Icon name="cookie" className="h-3 w-3" />
      </span>
      <span className="font-medium">
        Cookies: <span className={authorized ? 'text-accent font-semibold' : 'text-clay'}>{authorized ? 'Authorized' : 'Pending'}</span>
      </span>
    </button>
  );
}
