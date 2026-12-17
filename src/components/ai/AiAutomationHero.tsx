import { useEffect, useState } from 'react';

type Props = {
  onPrimary: () => void;
  onSecondary: () => void;
};

const stats = [
  { value: '99.2%', label: 'Data Extraction Accuracy' },
  { value: '<15s', label: 'Avg Lead Response Time' },
  { value: '420+ hrs', label: 'Monthly Manual Labor Saved' },
];

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  return reduced;
}

export function AiAutomationHero({ onPrimary, onSecondary }: Props) {
  const reduced = usePrefersReducedMotion();
  const [chartValues, setChartValues] = useState<number[]>(() => Array.from({ length: 30 }, () => 30 + Math.random() * 30));
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setChartValues((prev) => {
        const next = prev.slice(1);
        next.push(20 + Math.random() * 50);
        return next;
      });
    }, 900);
    return () => window.clearInterval(id);
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setStep((s) => (s + 1) % 4);
    }, 1300);
    return () => window.clearInterval(id);
  }, [reduced]);

  const points = chartValues.map((v, i) => {
    const x = (i * 300) / 29;
    const y = 80 - v;
    return `${x.toFixed(1)} ${y.toFixed(1)}`;
  });
  const lineD = points.map((p, i) => `${i ? 'L' : 'M'}${p}`).join(' ');
  const areaD = `${lineD}L300 80L0 80Z`;
  const latest = Math.round(chartValues[chartValues.length - 1] * 5);

  const steps = ['Receive the document', 'Extract the data', 'Send for approval', 'Update your tools'];

  return (
    <section className="ai-hero-ref">
      <style>{`
.ai-hero-ref{position:relative;overflow:hidden;background:radial-gradient(circle at 50% 45%,#0f4a63 0,#06121a 68%);color:#eef2ff;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;margin-top:88px;height:calc(100dvh - 88px);min-height:600px}
.ai-hero-ref *{box-sizing:border-box}
.ai-hero-ref .crumb{position:relative;z-index:4;padding:0 3%;font-size:13px;color:#8fb3c4;margin-top:10px}
.ai-hero-ref .crumb b{color:#12e6c8;font-weight:600}
.ai-hero-ref h1{position:absolute;z-index:1;top:12%;left:0;width:100%;text-align:center;text-transform:uppercase;line-height:.95;font-family:"Arial Black",Inter,system-ui,sans-serif;font-weight:900;margin:0}
.ai-hero-ref h1 b{display:block;font-size:10.5vw;letter-spacing:-.02em;color:#EEF2FF}
.ai-hero-ref h1 span{display:block;font-size:3vw;color:#12e6c8;margin-bottom:14px}
.ai-hero-ref .bot{position:absolute;z-index:2;bottom:0;left:50%;transform:translateX(-50%);height:75%;
 -webkit-mask-image:linear-gradient(#000 80%,transparent),linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent);mask-image:linear-gradient(#000 80%,transparent),linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent);-webkit-mask-composite:source-in;mask-composite:intersect;width:auto;max-width:none;object-fit:contain}
.ai-hero-ref .intro{position:absolute;z-index:3;left:3%;bottom:44px;width:min(330px,27%);line-height:1.65;color:#c5cdec;font-size:15px;margin:0}
.ai-hero-ref .intro strong{display:block;color:#fff;font-size:20px;line-height:1.35;margin-bottom:8px}
.ai-hero-ref .side{position:absolute;z-index:3;right:3%;bottom:40px;width:280px;display:grid;gap:12px;justify-items:end}
.ai-hero-ref .card{width:100%;background:#ffffff12;border:1px solid #ffffff2b;border-radius:14px;padding:13px 16px;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.ai-hero-ref .head{display:flex;justify-content:space-between;font-size:12px;color:#d5dcf5;gap:10px}
.ai-hero-ref .live{color:#38c6ff;white-space:nowrap}.ai-hero-ref .live:before{content:"? ";animation:blink 1.2s infinite}
.ai-hero-ref .num{font-size:24px;font-weight:700;margin:4px 0;color:#fff}.ai-hero-ref .num small{font-size:11px;color:#a9b3d6;font-weight:400;margin-left:8px}
.ai-hero-ref svg.chart{width:100%;height:48px;display:block}
.ai-hero-ref .step{display:flex;align-items:center;gap:10px;font-size:12px;padding:4px 0;color:#8d97bd}
.ai-hero-ref .step i{width:9px;height:9px;border-radius:50%;border:2px solid currentColor;display:inline-block;flex:0 0 auto}
.ai-hero-ref .step.on{color:#fff}.ai-hero-ref .step.on i{background:#38c6ff;border-color:#38c6ff;box-shadow:0 0 10px #38c6ff}
.ai-hero-ref .bar{height:4px;background:#ffffff1a;margin-top:6px}.ai-hero-ref .bar div{height:100%;width:0;background:#12e6c8;transition:width .5s}
.ai-hero-ref .cta{margin-top:6px;font:700 14px system-ui;padding:15px 30px;border:0;border-radius:8px;background:#12e6c8;color:#06121a;cursor:pointer;text-transform:none;width:100%}
@keyframes blink{50%{opacity:.2}}
@media(max-width:980px){.ai-hero-ref{height:auto;min-height:0;margin-top:76px;display:flex;flex-direction:column;align-items:center;padding-bottom:0}
.ai-hero-ref .crumb{width:100%;margin-top:10px}
.ai-hero-ref h1{position:relative;top:0;margin-top:20px}
.ai-hero-ref h1 b{font-size:13vw}
.ai-hero-ref h1 span{font-size:8vw}
.ai-hero-ref .bot{position:relative;left:auto;transform:none;height:auto;width:min(92%,460px);margin-top:-6vw;bottom:0}
.ai-hero-ref .intro{position:relative;left:auto;bottom:0;width:90%;margin:10px 0 20px}
.ai-hero-ref .side{position:relative;right:auto;bottom:0;width:90%;margin-bottom:36px;justify-items:stretch}}
.ai-hero-ref h1 small{display:block;font:700 13px system-ui;letter-spacing:.2em;color:#5ee7ff;margin-bottom:16px}
.ai-hero-ref h1 b{font-size:8.6vw}
.ai-hero-ref h1{position:static;text-transform:none}
.ai-hero-ref h1 small,.ai-hero-ref h1 b{position:absolute;z-index:1;left:0;width:100%;text-align:center;text-transform:uppercase}
.ai-hero-ref h1 small{top:88px}
.ai-hero-ref h1 b{top:126px}
.ai-hero-ref h1 .rest{position:absolute;z-index:3;left:3%;bottom:262px;width:min(370px,29%);font:800 30px/1.18 system-ui;text-align:left;margin:0;color:#eef2ff;text-transform:none;letter-spacing:normal}
.ai-hero-ref .bot{bottom:104px;height:69%}
.ai-hero-ref .intro{bottom:150px;width:min(350px,28%)}
.ai-hero-ref .side{bottom:124px;width:300px;gap:10px}
.ai-hero-ref .ghost{width:100%;font:600 13px system-ui;padding:12px;border-radius:8px;border:1px solid #ffffff40;background:#ffffff0d;color:#fff;cursor:pointer}
.ai-hero-ref .cta{width:100%;margin-top:2px;padding:14px}
.ai-hero-ref .stats{position:absolute;z-index:3;left:3%;right:3%;bottom:18px;display:grid;grid-template-columns:repeat(3,1fr);background:#ffffff0f;border:1px solid #ffffff24;border-radius:14px;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.ai-hero-ref .stats div{padding:14px;text-align:center}.ai-hero-ref .stats div+div{border-left:1px solid #ffffff24}
.ai-hero-ref .stats strong{display:block;font-size:28px;color:#12e6c8}.ai-hero-ref .stats span{font-size:13px;color:#c5cdec}
@media(max-width:980px){
.ai-hero-ref h1{display:contents}
.ai-hero-ref h1 small,.ai-hero-ref h1 b{position:relative;top:0;width:100%}
.ai-hero-ref h1 small{margin:16px 16px 10px;width:auto;font-size:11px}
.ai-hero-ref h1 b{font-size:15vw}
.ai-hero-ref .bot{bottom:0;height:auto}
.ai-hero-ref h1 .rest{position:relative;left:auto;bottom:0;width:90%;font-size:26px;order:1}
.ai-hero-ref .intro{order:2;bottom:0;width:90%}
.ai-hero-ref .side{order:3;bottom:0;width:90%;margin-bottom:20px}
.ai-hero-ref .crumb{order:-1}
.ai-hero-ref h1 small,.ai-hero-ref h1 b,.ai-hero-ref .bot{order:0}
.ai-hero-ref .stats{order:4;position:relative;left:auto;right:auto;bottom:0;width:90%;grid-template-columns:1fr;margin-bottom:28px}
.ai-hero-ref .stats div+div{border-left:0;border-top:1px solid #ffffff24}
}
@media(min-width:981px){
.ai-hero-ref{height:calc(100dvh - 88px);min-height:600px;margin-top:88px}
.ai-hero-ref h1 b{font-size:7.3vw}
.ai-hero-ref h1 .rest{font-size:clamp(30px,2.9vw,46px);width:min(460px,32%);bottom:296px}
.ai-hero-ref .intro{font-size:17px;width:min(430px,31%);bottom:160px}
.ai-hero-ref .side{width:clamp(300px,26vw,400px);bottom:132px;gap:14px}
.ai-hero-ref .card{padding:18px 20px;border-radius:18px}
.ai-hero-ref .head{font-size:14px}.ai-hero-ref .num{font-size:30px}.ai-hero-ref .num small{font-size:12px}
.ai-hero-ref svg.chart{height:62px}
.ai-hero-ref .step{font-size:14px;padding:5px 0}
.ai-hero-ref .cta{font-size:15px;padding:16px}.ai-hero-ref .ghost{font-size:14px;padding:13px}
}
@media(min-width:981px) and (max-width:1150px){.ai-hero-ref h1 b{font-size:6.2vw}}
@media(min-width:981px){.ai-hero-ref h1 small{top:104px}.ai-hero-ref h1 b{top:140px}.ai-hero-ref .bot{bottom:-150px;height:calc(100% - 40px)}}
@media(min-width:981px) and (max-width:1150px){.ai-hero-ref .bot{bottom:-60px;height:calc(100% - 140px)}}
@media(max-width:980px){.ai-hero-ref .crumb{margin-top:-4px;order:-1;width:100%}}
/* #fit block from reference, adapted for external header (hero = 100dvh - header) */
@media(min-width:981px){
.ai-hero-ref{height:calc(100dvh - 88px);min-height:600px;margin-top:88px}
.ai-hero-ref .crumb{padding:2.4vh 3% 1.2vh;margin-top:0}
.ai-hero-ref h1 small{top:12.5%;margin:0}
.ai-hero-ref h1 b{top:16.5%;font-size:min(7.2vw,15vh);line-height:1;color:#EEF2FF}
.ai-hero-ref .bot{left:50%;bottom:0;height:calc(100% - 23%);width:auto;max-width:none}
.ai-hero-ref h1 .rest{font-size:clamp(24px,min(2.8vw,5vh),46px);width:30%;bottom:calc(19% + 92px);line-height:1.18}
.ai-hero-ref .intro{bottom:17%;width:28%;font-size:clamp(13px,2vh,17px);line-height:1.55;margin:0}
.ai-hero-ref .side{width:clamp(260px,26vw,370px);bottom:14.5%;gap:1.2vh}
.ai-hero-ref .card{padding:1.5vh 16px;border-radius:14px}
.ai-hero-ref .head{font-size:12px}.ai-hero-ref .num{font-size:clamp(20px,3.6vh,30px);margin:.4vh 0}
.ai-hero-ref svg.chart{height:6vh}
.ai-hero-ref .step{font-size:12px;padding:.35vh 0}.ai-hero-ref .bar{margin-top:.6vh}
.ai-hero-ref .cta{font-size:13px;padding:1.5vh;margin:0}.ai-hero-ref .ghost{font-size:12px;padding:1.3vh}
.ai-hero-ref .stats{bottom:2%}.ai-hero-ref .stats div{padding:1.2vh}.ai-hero-ref .stats strong{font-size:clamp(20px,3.6vh,30px)}.ai-hero-ref .stats span{font-size:12px}
}
      `}</style>

      <p className="crumb">Home / Services / <b>AI Automation</b></p>
      <h1>
        <small>AI AUTOMATION &amp; INTELLIGENT SOLUTIONS</small>
        <b>Automate</b>
        <span className="rest">Manual Operations Through Practical AI Engineering</span>
      </h1>

      <img
        className="bot"
        alt="Teal armored robot representing practical AI automation"
        src={`${import.meta.env.BASE_URL}images/hero-robot-teal.png`}
      />

      <p className="intro">Replace repetitive approvals and manual data entry with automated workflows that run smoothly across your existing tools.</p>

      <div className="side">
        <div className="card">
          <div className="head"><span>Documents processed</span><span className="live">Demo data</span></div>
          <div className="num"><span>{latest}</span><small>per hour</small></div>
          <svg className="chart" viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true">
            <path d={areaD} fill="#12e6c833" />
            <path d={lineD} fill="none" stroke="#12e6c8" strokeWidth="2" />
          </svg>
        </div>

        <div className="card">
          <div className="head"><span>Invoice approval flow</span><span className="live">Running</span></div>
          {steps.map((label, i) => (
            <div key={label} className={`step${i <= (reduced ? 3 : step) ? ' on' : ''}`}>
              <i />
              {label}
            </div>
          ))}
          <div className="bar"><div style={{ width: `${((reduced ? 3 : step) + 1) * 25}%` }} /></div>
        </div>

        <button className="cta" onClick={onPrimary}>Start a Conversation</button>
        <button className="ghost" onClick={onSecondary}>See Where Manual Work Slows Teams Down</button>
      </div>

      <div className="stats">
        {stats.map((s) => (
          <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>
        ))}
      </div>
    </section>
  );
}
