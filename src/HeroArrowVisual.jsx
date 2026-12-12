import { useEffect, useRef } from 'react';
import './HeroArrowVisual.css';

export default function HeroArrowVisual() {
  const rootRef = useRef(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    let raf = 0;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / r.width;
      const y = (e.clientY - (r.top + r.height / 2)) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--px', `${x * 10}px`);
        el.style.setProperty('--py', `${y * 8}px`);
      });
    };
    const onLeave = () => {
      el.style.setProperty('--px', '0px');
      el.style.setProperty('--py', '0px');
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={rootRef} className="hs-arrow-visual" aria-hidden="true">
      <div className="hs-arrow-visual__inner">
        <div className="hs-arrow-visual__glow" />
        <svg className="hs-arrow-visual__svg" viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg" role="presentation">
          <defs>
            <linearGradient id="arrowBodyGrad" x1="120" y1="680" x2="640" y2="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7FE3D0" stopOpacity="0.18" />
              <stop offset="28%" stopColor="#3FC9B8" stopOpacity="0.42" />
              <stop offset="55%" stopColor="#0FA39A" stopOpacity="0.55" />
              <stop offset="78%" stopColor="#6FE0CC" stopOpacity="0.46" />
              <stop offset="100%" stopColor="#D9FFF8" stopOpacity="0.62" />
            </linearGradient>
            <linearGradient id="arrowEdgeGrad" x1="160" y1="700" x2="660" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B9FFF2" stopOpacity="0.15" />
              <stop offset="35%" stopColor="#7EEAD7" stopOpacity="0.95" />
              <stop offset="60%" stopColor="#0B9E95" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#EFFFFB" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="arrowInnerGrad" x1="200" y1="620" x2="580" y2="220" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E8FFFA" stopOpacity="0.55" />
              <stop offset="45%" stopColor="#9FEFE0" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.35" />
            </linearGradient>
            <linearGradient id="shimmerGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.0" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="55%" stopColor="#D6FFF7" stopOpacity="0.0" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="sphereMain" cx="35%" cy="30%" r="70%" fx="30%" fy="25%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="18%" stopColor="#D9FFF7" stopOpacity="0.75" />
              <stop offset="45%" stopColor="#6FDCCB" stopOpacity="0.55" />
              <stop offset="75%" stopColor="#0C8F88" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#086E69" stopOpacity="0.55" />
            </radialGradient>
            <radialGradient id="sphereRim" cx="70%" cy="75%" r="65%">
              <stop offset="0%" stopColor="#0B8E87" stopOpacity="0.0" />
              <stop offset="70%" stopColor="#0B8E87" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#7EF0DF" stopOpacity="0.9" />
            </radialGradient>
            <radialGradient id="sphereGloss" cx="30%" cy="28%" r="35%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="sphereShadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0A5E59" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#0A5E59" stopOpacity="0" />
            </radialGradient>
            <filter id="glassBlur" x="-10%" y="-10%" width="130%" height="140%" colorInterpolationFilters="sRGB">
              <feGaussianBlur in="SourceGraphic" stdDeviation="0.6" />
            </filter>
            <filter id="softShadow" x="-10%" y="-10%" width="140%" height="160%" colorInterpolationFilters="sRGB">
              <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#0A6A66" floodOpacity="0.25" />
              <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#7FE8D8" floodOpacity="0.35" />
            </filter>
            <filter id="sphereShadowFilter" x="-20%" y="-20%" width="160%" height="180%" colorInterpolationFilters="sRGB">
              <feDropShadow dx="6" dy="14" stdDeviation="6" floodColor="#0A5C58" floodOpacity="0.28" />
            </filter>
            <clipPath id="arrowClip">
              <path d="M165 640 C 250 640, 320 620, 390 560 C 470 492, 520 430, 575 345 L 540 330 L 655 210 L 700 385 L 640 355 C 585 455, 520 535, 430 610 C 340 685, 250 715, 165 705 Z" />
            </clipPath>
          </defs>

          <ellipse className="hs-ground-shadow" cx="430" cy="700" rx="210" ry="28" fill="url(#sphereShadow)" />

          <g className="hs-arrow-group" filter="url(#softShadow)">
            <path d="M165 640 C 250 640, 320 620, 390 560 C 470 492, 520 430, 575 345 L 540 330 L 655 210 L 700 385 L 640 355 C 585 455, 520 535, 430 610 C 340 685, 250 715, 165 705 Z" fill="none" stroke="#9FF5E6" strokeWidth="10" strokeOpacity="0.35" filter="url(#glassBlur)" />
            <path d="M165 640 C 250 640, 320 620, 390 560 C 470 492, 520 430, 575 345 L 540 330 L 655 210 L 700 385 L 640 355 C 585 455, 520 535, 430 610 C 340 685, 250 715, 165 705 Z" fill="url(#arrowBodyGrad)" stroke="url(#arrowEdgeGrad)" strokeWidth="2.2" />
            <path d="M185 642 C 265 640, 330 618, 395 560 C 470 495, 515 435, 565 355 L 548 345 L 648 242 L 682 382 L 638 362 C 585 455, 520 530, 435 598 C 350 666, 260 694, 185 688 Z" fill="url(#arrowInnerGrad)" opacity="0.85" />
            <path d="M210 635 C 290 628, 350 600, 410 545 C 480 482, 525 420, 575 340 L 552 330 L 652 225" fill="none" stroke="#F3FFFD" strokeWidth="3.5" strokeLinecap="round" strokeOpacity="0.75" />
            <path d="M245 650 C 320 640, 370 610, 430 552 C 495 492, 535 435, 585 360" fill="none" stroke="#9EF2E2" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.7" />
            <g clipPath="url(#arrowClip)" opacity="0.55">
              <path d="M150 620 C 260 600, 340 560, 420 490 C 500 420, 560 340, 620 260" fill="none" stroke="#DFFFF8" strokeWidth="18" strokeOpacity="0.25" />
              <path d="M170 660 C 280 640, 360 600, 440 530 C 520 460, 570 390, 640 300" fill="none" stroke="#5FD7C5" strokeWidth="10" strokeOpacity="0.18" />
              <path d="M230 690 C 320 665, 390 620, 455 555 C 520 490, 565 430, 620 350" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeOpacity="0.2" />
            </g>
            <g clipPath="url(#arrowClip)">
              <g className="hs-shimmer"><rect x="100" y="150" width="120" height="700" fill="url(#shimmerGrad)" transform="rotate(-25 400 400)" /></g>
              <g className="hs-shimmer-soft"><rect x="260" y="120" width="70" height="700" fill="url(#shimmerGrad)" transform="rotate(-25 400 400)" opacity="0.6" /></g>
            </g>
            <path d="M575 345 L 540 330 L 655 210 L 700 385 L 640 355 L 610 330 Z" fill="#CFF9F1" fillOpacity="0.18" stroke="#EFFFFB" strokeOpacity="0.55" strokeWidth="1" />
          </g>

          <g className="hs-sphere-group" filter="url(#sphereShadowFilter)">
            <ellipse cx="372" cy="515" rx="52" ry="14" fill="#0A6A64" fillOpacity="0.12" />
            <circle cx="360" cy="470" r="58" fill="url(#sphereMain)" />
            <circle cx="360" cy="470" r="58" fill="url(#sphereRim)" />
            <ellipse cx="378" cy="492" rx="28" ry="16" fill="#0A8C84" fillOpacity="0.12" />
            <ellipse cx="345" cy="452" rx="34" ry="26" fill="#FFFFFF" fillOpacity="0.12" />
            <g className="hs-sphere-gloss">
              <ellipse cx="338" cy="448" rx="20" ry="14" fill="url(#sphereGloss)" />
              <circle cx="332" cy="442" r="6" fill="#FFFFFF" fillOpacity="0.95" />
            </g>
            <path d="M318 500 A 46 46 0 0 0 402 500" fill="none" stroke="#B8FFF2" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.7" />
            <path d="M318 442 A 46 46 0 0 1 392 438" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.55" />
            <circle cx="360" cy="470" r="57.5" fill="none" stroke="#D7FFF8" strokeWidth="1.2" strokeOpacity="0.7" />
          </g>

        </svg>
      </div>
    </div>
  );
}
