import { useEffect, useRef, useState } from 'react';

const B = import.meta.env.BASE_URL;

export function ServicesHeroArt() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPaused(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => setPaused(!entry.isIntersecting),
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={paused ? 'so-art is-paused' : 'so-art'}
      role="img"
      aria-label="Glass cube on a platform surrounded by code, chart, map and report panels"
    >
      <img className="so-art__bg" alt="" src={B + 'images/services-hero-art-1.jpg'} />
      <div className="so-art__glow" />
      <img className="so-art__layer so-art__code" alt="" src={B + 'images/services-hero-art-2.png'} style={{ left: '18.5785536159601%', top: '10.655737704918032%', width: '19.201995012468828%' }} />
      <img className="so-art__layer so-art__chart" alt="" src={B + 'images/services-hero-art-3.png'} style={{ left: '68.07980049875312%', top: '10.163934426229508%', width: '19.70074812967581%' }} />
      <img className="so-art__layer so-art__map" alt="" src={B + 'images/services-hero-art-4.png'} style={{ left: '6.608478802992519%', top: '40.32786885245901%', width: '23.566084788029926%' }} />
      <img className="so-art__layer so-art__donut" alt="" src={B + 'images/services-hero-art-5.png'} style={{ left: '70.57356608478803%', top: '54.75409836065573%', width: '21.3216957605985%' }} />
      <img className="so-art__layer so-art__cube" alt="" src={B + 'images/services-hero-art-6.png'} style={{ left: '40.64837905236908%', top: '20.983606557377048%', width: '28.179551122194514%' }} />
      <div className="so-art__shine" />
      <b className="so-art__particle" style={{ left: '30%', animationDelay: '-0.0s', animationDuration: '4s' }} />
      <b className="so-art__particle" style={{ left: '59%', animationDelay: '-0.6s', animationDuration: '5s' }} />
      <b className="so-art__particle" style={{ left: '46%', animationDelay: '-1.2s', animationDuration: '6s' }} />
      <b className="so-art__particle" style={{ left: '33%', animationDelay: '-1.8s', animationDuration: '7s' }} />
      <b className="so-art__particle" style={{ left: '62%', animationDelay: '-2.4s', animationDuration: '4s' }} />
      <b className="so-art__particle" style={{ left: '49%', animationDelay: '-3.0s', animationDuration: '5s' }} />
      <b className="so-art__particle" style={{ left: '36%', animationDelay: '-3.6s', animationDuration: '6s' }} />
      <b className="so-art__particle" style={{ left: '65%', animationDelay: '-4.2s', animationDuration: '7s' }} />
      <b className="so-art__particle" style={{ left: '52%', animationDelay: '-4.8s', animationDuration: '4s' }} />
      <b className="so-art__particle" style={{ left: '39%', animationDelay: '-5.4s', animationDuration: '5s' }} />
      <b className="so-art__particle" style={{ left: '68%', animationDelay: '-6.0s', animationDuration: '6s' }} />
      <b className="so-art__particle" style={{ left: '55%', animationDelay: '-6.6s', animationDuration: '7s' }} />
      <b className="so-art__particle" style={{ left: '42%', animationDelay: '-7.2s', animationDuration: '4s' }} />
      <b className="so-art__particle" style={{ left: '71%', animationDelay: '-7.8s', animationDuration: '5s' }} />
    </div>
  );
}
