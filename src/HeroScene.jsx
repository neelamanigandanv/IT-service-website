import { useMemo } from 'react';
import './HeroScene.css';

function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const BRANCHES = [
  [790, -30, 470, 420, 8, 1.0],
  [860, 200, 690, 400, 3, 0.8],
];

function buildBranches() {
  const r = mulberry32(42);
  const rand = (a, b) => a + r() * (b - a);

  return BRANCHES.map(([x1, y1, x2, y2, n, s], bi) => {
    const cx = (x1 + x2) / 2 + 30;
    const cy = (y1 + y2) / 2 + 20;
    const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;

    const leaves = [];
    for (let i = 1; i <= n; i++) {
      const t = i / (n + 1);
      const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cx + t * t * x2;
      const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cy + t * t * y2;
      const side = i % 2 ? -1 : 1;
      const rot = ang + side * rand(35, 60);
      const size = rand(0.85, 1.15) * s * (1.2 - t * 0.5);
      leaves.push({
        key: `${bi}-${i}`,
        transform: `translate(${px} ${py}) rotate(${rot}) scale(${size})`,
        d: 'M0 0 C 25 -42, 95 -42, 125 0 C 95 42, 25 42, 0 0Z',
        style: {
          '--d': `${rand(3.5, 6.5)}s`,
          '--delay': `${-rand(0, 6)}s`,
          '--amp': `${rand(3, 8)}deg`,
        },
      });
    }

    return {
      key: bi,
      stemPath: `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`,
      stemWidth: 5 * s,
      style: {
        '--bd': `${rand(7, 11)}s`,
        '--bdelay': `${-rand(0, 6)}s`,
        transformOrigin: `${x1}px ${y1}px`,
      },
      leaves,
      tip: {
        transform: `translate(${x2} ${y2}) rotate(${ang}) scale(${s * 0.85})`,
        d: 'M0 0 C 25 -38, 85 -38, 110 0 C 85 38, 25 38, 0 0Z',
      },
    };
  });
}

export default function HeroScene() {
  const branches = useMemo(buildBranches, []);

  return (
    <div className="hs-scene" aria-hidden="true">
      <div className="hs-sun" />
      <div className="hs-rays" />
      <div className="hs-window" />

      <svg className="hs-branches" viewBox="0 0 800 700" preserveAspectRatio="xMidYMid slice">
        {branches.map((b) => (
          <g key={b.key} className="hs-branch" style={b.style}>
            <path className="hs-stem" d={b.stemPath} strokeWidth={b.stemWidth} />
            {b.leaves.map((l) => (
              <g key={l.key} transform={l.transform}>
                <path className="hs-leaf" d={l.d} style={l.style} />
              </g>
            ))}
            <g transform={b.tip.transform}>
              <path className="hs-leaf" d={b.tip.d} style={{ '--d': '5s' }} />
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}
