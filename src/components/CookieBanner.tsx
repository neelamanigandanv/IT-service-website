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

export function CookieBanner({ preferences, isOpen, onSave, onClose, onOpenPrivacy }: CookieBannerProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [analytics, setAnalytics] = useState(preferences.analytics);
  const [marketing, setMarketing] = useState(preferences.marketing);

  if (!isOpen) return null;

  const save = (next: { analytics: boolean; marketing: boolean }) => {
    onSave({
      necessary: true,
      analytics: next.analytics,
      functional: false,
      marketing: next.marketing,
      authorized: true,
      timestamp: new Date().toISOString(),
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      className="fixed inset-x-0 bottom-4 z-50 px-4 sm:bottom-6 sm:left-6 sm:right-auto sm:px-0"
    >
      <div className="w-full max-w-none rounded-[16px] border border-[#dbe7e4] bg-white p-5 text-[#142120] shadow-[0_18px_50px_rgba(15,35,33,0.16)] sm:w-[420px] sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ecf7f5] text-[#0f766e]">
              <Icon name="cookie" className="h-5 w-5" />
            </span>
            <div>
              <h3 id="cookie-banner-title" className="font-heading text-[28px] font-medium leading-[1.1] tracking-[-0.02em] text-[#111d1c]">
                We value your privacy
              </h3>
              <p className="mt-3 font-sans text-[14px] leading-[1.75] text-[#556766]">
                We use cookies to make our site work, understand how it is used, and improve your experience. You can accept all cookies, reject non-essential cookies, or customise your choices.
              </p>
            </div>
          </div>
          <button onClick={onClose} aria-label="Close cookie banner" className="shrink-0 rounded-md p-1 text-[#6a7c7a] transition hover:bg-[#f4f8f7] hover:text-[#142120]">
            <Icon name="close" className="h-4 w-4" />
          </button>
        </div>

        {showDetails && (
          <div className="mt-5 space-y-3 rounded-[12px] border border-[#e3ecea] bg-[#f8fbfa] p-4">
            <div className="flex items-start justify-between gap-4 border-b border-[#e3ecea] pb-3">
              <div>
                <p className="font-sans text-[13px] font-semibold text-[#142120]">Strictly necessary</p>
                <p className="mt-1 text-[12px] leading-[1.7] text-[#607271]">Required for the website to function and remember your choice.</p>
              </div>
              <span className="shrink-0 rounded-full bg-[#e7f5ee] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1f7a55]">Always on</span>
            </div>
            <label className="flex cursor-pointer items-start justify-between gap-4 border-b border-[#e3ecea] pb-3">
              <div>
                <p className="font-sans text-[13px] font-semibold text-[#142120]">Analytics</p>
                <p className="mt-1 text-[12px] leading-[1.7] text-[#607271]">Helps us understand site usage and improve performance.</p>
              </div>
              <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="mt-1 h-4 w-4 accent-[#0f766e]" />
            </label>
            <label className="flex cursor-pointer items-start justify-between gap-4">
              <div>
                <p className="font-sans text-[13px] font-semibold text-[#142120]">Marketing</p>
                <p className="mt-1 text-[12px] leading-[1.7] text-[#607271]">Used to measure campaigns and show relevant content.</p>
              </div>
              <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} className="mt-1 h-4 w-4 accent-[#0f766e]" />
            </label>
          </div>
        )}

        <div className="mt-5 flex flex-col gap-3">
          <button type="button" onClick={() => save({ analytics: true, marketing: true })} className="inline-flex min-h-11 items-center justify-center rounded-[10px] bg-[#0f766e] px-4 py-2.5 font-sans text-[14px] font-semibold text-white transition hover:bg-[#0b625b]">
            Accept all
          </button>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button type="button" onClick={() => save({ analytics: false, marketing: false })} className="inline-flex min-h-11 items-center justify-center rounded-[10px] border border-[#bfd6d2] bg-white px-4 py-2.5 font-sans text-[14px] font-semibold text-[#0f766e] transition hover:bg-[#f4fbfa]">
              Reject non-essential
            </button>
            <button type="button" onClick={() => { if (showDetails) { save({ analytics, marketing }); } else { setAnalytics(preferences.analytics); setMarketing(preferences.marketing); setShowDetails(true); } }} className="inline-flex min-h-11 items-center justify-center rounded-[10px] border border-[#bfd6d2] bg-white px-4 py-2.5 font-sans text-[14px] font-semibold text-[#0f766e] transition hover:bg-[#f4fbfa]">
              {showDetails ? 'Save choices' : 'Customise'}
            </button>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-4 text-[12px] text-[#607271]">
          <button type="button" onClick={onOpenPrivacy} className="underline decoration-[#9ab7b2] underline-offset-4 hover:text-[#0f766e]">Privacy Policy</button>
          {showDetails && <button type="button" onClick={() => setShowDetails(false)} className="underline decoration-[#9ab7b2] underline-offset-4 hover:text-[#0f766e]">Hide details</button>}
        </div>
      </div>
    </div>
  );
}

export function CookieStatusBadge({ authorized, onClick }: { authorized: boolean; onClick: () => void; }) {
  return (
    <button onClick={onClick} title="Review or adjust Cookie settings" className="fixed bottom-4 left-4 z-30 hidden items-center gap-2 rounded-full border border-[#d7e5e2] bg-white/95 px-3 py-1.5 text-xs text-[#243332] shadow-md backdrop-blur-md transition-all hover:border-[#0f766e] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f766e] sm:flex">
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#ecf7f5] text-[#0f766e]"><Icon name="cookie" className="h-3 w-3" /></span>
      <span className="font-medium">Cookies: <span className={authorized ? 'font-semibold text-[#0f766e]' : 'text-[#8a6a3d]'}>{authorized ? 'Set' : 'Pending'}</span></span>
    </button>
  );
}
