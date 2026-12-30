import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import "./how-we-work.css";

export type PlayState = "idle" | "playing" | "done";
export interface Step { title: string; body: string; detail: string; output: string }

export interface HowWeWorkProps {
  eyebrow?: string;
  heading?: string;
  intro?: string;
  steps?: [Step, Step, Step, Step];
  /** Background of the flow card. Put how-we-work.jpg in your public folder, or pass your own path */
  image?: string;
  /** Restart from step 1 after step 4 finishes */
  loop?: boolean;
  /** Force a state (stories/tests). Omit to play step by step once in view */
  state?: PlayState;
}

/** Motion timings in ms */
export const TIMING = {
  step: 2800,   // time each step holds the spotlight
  rest: 2200,   // pause on the finished flow before looping
  link: 450,    // connector draw before a node fills
  item: 160,    // stagger inside a node
} as const;

const DEFAULT_STEPS: [Step, Step, Step, Step] = [
  { title: "Map Workflows, Systems & Automation Fit", body: "Identify High-Fit Automation & Remove Immediate Bottlenecks", detail: "We walk through your daily tasks and tools to find where time is lost and what is worth automating.", output: "Automation fit report" },
  { title: "Architect Automations, Agents & Guardrails", body: "Design Exact System Logic, Fallbacks & Data Privacy", detail: "We plan each agent's job, what happens when it fails, and which data it is allowed to use.", output: "System design blueprint" },
  { title: "Build, Integrate & Stress-Test On Real Cases", body: "Connect Tools & Stress-Test With Edge Cases", detail: "We connect your tools and test with real examples, including messy and unusual inputs.", output: "Tested working build" },
  { title: "Launch Safely, Monitor & Expand", body: "Phased Rollout With Real-Time Telemetry & Scaling", detail: "We release to a small group first, watch how it performs, then extend it to more teams.", output: "Live dashboard & rollout plan" },
];

const motion = (d: number, k = "hww-up", t = 450, e?: string) =>
  ({ "--d": `${d}ms`, "--k": k, "--t": `${t}ms`, ...(e && { "--e": e }) }) as CSSProperties;
const SPRING = "var(--hww-spring)";

export function HowWeWork({
  eyebrow = "HOW WE WORK",
  heading = "From Workflow Audit to Safe, Production-Ready Automation",
  intro = "A clear four-step process. You see what we plan, test and release before it reaches your whole team.",
  steps = DEFAULT_STEPS,
  image = "/how-we-work.jpg",
  loop = true,
  state,
}: HowWeWorkProps) {
  const ref = useRef<HTMLElement>(null);
  // active: -1 = waiting, 0-3 = that step is playing, 4 = all done
  const [active, setActive] = useState(4);
  const [running, setRunning] = useState(false);
  const [forced, setForced] = useState(false); // user asked for motion despite reduced motion
  const [run, setRun] = useState(0); // remounts a step so it can replay

  useEffect(() => {
    const el = ref.current;
    if (state || !el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setActive(-1);
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      setRunning(true);
      setActive(0);
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [state]);

  useEffect(() => {
    if (!running || state) return;
    if (active === 4 && !loop) { setRunning(false); return; }
    const id = window.setTimeout(() => setActive(active === 4 ? 0 : active + 1),
      active === 4 ? TIMING.rest : TIMING.step);
    return () => clearTimeout(id);
  }, [active, running, loop, state, run]);

  const play = (from: number) => { setForced(true); setRunning(true); setActive(from); setRun((r) => r + 1); };
  const stop = () => { setRunning(false); setActive(4); };
  const at = (i: number): PlayState => state ?? (i < active ? "done" : i === active ? "playing" : "idle");

  return (
    <section ref={ref} data-force={forced || undefined} aria-labelledby="hww-title"
      className="hww bg-[var(--hww-bg)] px-6 py-16 text-[var(--hww-text)] lg:px-[5.7vw] lg:py-20">
      <div className="mx-auto w-full max-w-[1720px]">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[760px]">
            <p className="mb-4 flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[var(--hww-accent)]">
              <span aria-hidden className="h-1.5 w-5 rounded-full bg-[var(--hww-accent)]" />{eyebrow}
            </p>
            <h2 id="hww-title" className="font-heading text-[34px] font-bold leading-[1.14] tracking-[-0.02em] text-white md:text-[42px]">{heading}</h2>
          </div>
          {!state && (
            <button type="button" onClick={() => (running ? stop() : play(0))}
              className="min-h-11 shrink-0 self-start rounded-full border border-[var(--hww-line)] px-5 text-sm text-[var(--hww-soft)] transition-colors hover:border-[var(--hww-accent)] hover:text-[var(--hww-brand)] sm:self-auto">
              {running ? "Stop animation" : "Play animation"}
            </button>
          )}
        </header>

        {/* Both columns use four equal rows, so each step lines up with its flow box */}
        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-10 items-stretch">
          <ol className="grid gap-0 h-full">
            {steps.map((step, i) => (
              <li key={step.title} data-state={at(i)} className="grid h-full">
                <button type="button" onClick={() => play(i)} aria-current={at(i) === "playing" ? "step" : undefined}
                  className="hww-step flex h-full w-full items-center py-6 text-left lg:py-7">
                  <span className="min-w-0">
                    <span className="block font-heading text-[20px] font-semibold leading-[1.3] text-white sm:text-[22px]">{step.title}</span>
                    <span className="mt-3 block max-w-[620px] text-[15px] font-normal leading-7 text-[#DCECEA]">{step.body}</span>
                    <span className="mt-1 block max-w-[620px] text-[15px] font-normal leading-7 text-[#DCECEA]">{step.detail}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>

          {/* One card holding the whole flow */}
          <div className="hww-canvas relative isolate grid gap-4 overflow-hidden rounded-[var(--hww-radius)] p-5 sm:p-6 lg:min-h-[620px] lg:auto-rows-fr">
            <img src={image} alt="" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover object-[50%_18%] lg:object-center" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,45,43,0.18)_0%,rgba(3,34,33,0.42)_52%,rgba(2,24,24,0.62)_100%)]" />
            <Node n={0} at={at(0)} run={run} label="Workflow map" status="Fit found">
              {["CRM", "Email", "Sheets"].map((t, i) => <Chip key={t} d={150 + i * TIMING.item}>{t}</Chip>)}
            </Node>
            <Node n={1} at={at(1)} run={run} label="Agents & guardrails" status="Set">
              {["System logic", "Fallbacks", "Data privacy"].map((t, i) => <Chip key={t} d={TIMING.link + i * TIMING.item}>{t}</Chip>)}
            </Node>
            <Node n={2} at={at(2)} run={run} label="Stress test" status="Pass">
              {["Normal input", "Missing data", "Edge case"].map((t, i) => <Chip key={t} d={TIMING.link + i * 2 * TIMING.item}>✓ {t}</Chip>)}
            </Node>
            <Node n={3} at={at(3)} run={run} label="Phased rollout" status="Monitoring on">
              {["Pilot", "Team", "Scale"].map((phase, i) => (
                <div key={phase} className="min-w-0 flex-1">
                  <span className="block h-1.5 overflow-hidden rounded-full bg-[var(--hww-line)]">
                    <span className="hww-a block h-full origin-left bg-[var(--hww-accent)]" style={motion(TIMING.link + i * 400, "hww-x", 400, "linear")} />
                  </span>
                  <span className="mt-1.5 block">{phase}</span>
                </div>
              ))}
            </Node>
          </div>
        </div>
      </div>
    </section>
  );
}

function Chip({ d, children }: { d: number; children: ReactNode }) {
  return <span className="hww-a rounded-md border border-white/20 bg-white/[0.06] px-2.5 py-1.5 text-[12px] text-white/90" style={motion(d, "hww-pop", 450, SPRING)}>{children}</span>;
}

function Node({ n, at, run, label, status, children }: { n: number; at: PlayState; run: number; label: string; status: string; children: ReactNode }) {
  return (
    <div data-state={at} key={at === "playing" ? run : "still"} className="relative flex flex-col justify-center">
      {/* connector from the box above */}
      {n > 0 && (
        <span aria-hidden className="absolute -top-4 left-[25px] h-4 w-0.5 lg:top-[calc(-16px-(100%-144px)/2)] lg:h-[calc(100%-128px)] bg-[var(--hww-line)]">
          <span className="hww-a absolute inset-0 origin-top bg-[var(--hww-accent)]" style={motion(0, "hww-y", TIMING.link, "linear")} />
        </span>
      )}
      <div className="hww-node flex flex-col sm:w-[84%] lg:min-h-[132px] justify-center rounded-[14px] p-4 text-[13px]">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span aria-hidden className="grid size-6 place-items-center rounded-full bg-white text-xs font-bold text-[var(--hww-brand)]">{n + 1}</span>
          <p className="text-sm font-semibold">{label}</p>
          <span className="hww-a ml-auto font-semibold text-[var(--hww-accent)]" style={motion(1500)}>✓ {status}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">{children}</div>
      </div>
    </div>
  );
}
