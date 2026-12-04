"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS } from "@/lib/process";
import { pad2 } from "@/lib/theme";
import PixelNumber from "@/components/ui/PixelNumber";
import StackCube from "@/components/ui/StackCube";

gsap.registerPlugin(ScrollTrigger);

const N = PROCESS.length;
const smooth = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };

/* Lime Duo's process section: steps on a timeline rail at left, a sticky panel at right.
   In the panel the box of work comes apart slab by slab as you move through the steps,
   showing a project on each slab, then snaps back together at Handoff. */
export default function Process() {
  const root = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = root.current!, pn = panel.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const apply = (p: number) => {
      // explode over step 1→2, hold, reassemble over step 5→6
      const e = smooth(p) * (1 - smooth(p - (N - 2)));
      pn.style.setProperty("--e", e.toFixed(3));
      pn.style.setProperty("--tilt", `${(-22 - 14 * e).toFixed(2)}deg`);
      pn.style.setProperty("--fill", `${((p / (N - 1)) * 100).toFixed(2)}%`);
      el.style.setProperty("--rail", `${((p / (N - 1)) * 100).toFixed(2)}%`);
      setActive(Math.min(N - 1, Math.max(0, Math.round(p))));
    };
    apply(reduce ? 2 : 0);
    if (reduce) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: ".pr-steps",
        start: "top 55%",
        end: "bottom 60%",
        scrub: 0.5,
        onUpdate: (s) => apply(s.progress * (N - 1)),
      });
      gsap.fromTo(".pr-title > span", { yPercent: 110 }, { yPercent: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".pr-title", start: "top 85%" } });
      gsap.fromTo(".pr-panel", { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".pr-grid", start: "top 80%" } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="process" className="px" style={{ position: "relative", background: "var(--bg)", paddingTop: "clamp(96px, 14vh, 160px)", paddingBottom: "clamp(96px, 14vh, 160px)", borderTop: "1px solid var(--line)" }}>
      <style>{`
        .pr-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px; margin-bottom: 56px; }
        .pr-title { font-size: clamp(56px, 8vw, 140px); margin: 14px 0 0; }
        .pr-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 0.9fr); gap: 40px; align-items: start; }
        .pr-steps { position: relative; padding-left: 44px; display: flex; flex-direction: column; gap: 8px; }
        .pr-rail { position: absolute; left: 11px; top: 30px; bottom: 30px; width: 2px; background: var(--line); }
        .pr-rail::after { content: ""; position: absolute; left: 0; top: 0; width: 100%; height: var(--rail, 0%); background: var(--lime); }
        .pr-step { position: relative; border-radius: var(--radius); padding: 28px; border: 1px solid transparent; transition: background-color .4s ease, border-color .4s ease, opacity .4s ease; opacity: .42; }
        .pr-step.on { background: var(--surface); border-color: var(--line); opacity: 1; }
        .pr-dot { position: absolute; left: -41px; top: 38px; width: 18px; height: 18px; border-radius: 99px; background: var(--bg); border: 2px solid var(--line-strong); box-sizing: border-box; transition: border-color .3s ease, transform .3s var(--ease-out); }
        .pr-step.on .pr-dot { border-color: var(--lime); transform: scale(1.15); box-shadow: 0 0 0 5px rgba(211,255,62,.15); }
        .pr-step.on .pr-dot::after { content: ""; position: absolute; inset: 3px; border-radius: 99px; background: var(--lime); }
        .pr-row { display: grid; grid-template-columns: 84px 1fr; gap: 12px; padding: 12px 0; border-top: 1px solid var(--line); font-size: 15px; }
        .pr-panel { position: sticky; top: 96px; height: calc(100vh - 128px); min-height: 520px; max-height: 820px; border-radius: var(--radius); background: radial-gradient(ellipse 70% 50% at 50% 48%, rgba(211,255,62,0.10), rgba(0,0,0,0) 70%), #070C0B; border: 1px solid var(--line); overflow: hidden; display: flex; flex-direction: column; }
        .pr-plus { position: absolute; color: var(--subtle); font: 400 16px var(--font-mono); }
        .pr-stage { flex: 1; display: grid; place-items: center; perspective: 1400px; }
        .pr-cube { transform: scale(var(--cube-scale, 0.82)); }
        .pr-track { position: relative; height: 2px; background: var(--line-strong); margin: 0 28px; }
        .pr-track::before { content: ""; position: absolute; left: 0; top: 0; height: 100%; width: var(--fill, 0%); background: var(--lime); }
        .pr-tick { position: absolute; top: 50%; width: 9px; height: 9px; border-radius: 99px; background: #070C0B; border: 1.5px solid var(--line-strong); transform: translate(-50%, -50%); transition: border-color .3s, background-color .3s; }
        .pr-tick.done { border-color: var(--lime); background: var(--lime); }
        .pr-tick.cur { width: 16px; height: 16px; background: #070C0B; border: 2px solid var(--lime); box-shadow: 0 0 0 5px rgba(211,255,62,.15); }
        .pr-label { padding: 22px 28px 26px; }
        @media (max-width: 960px) {
          .pr-grid { grid-template-columns: 1fr; }
          .pr-panel { order: -1; position: sticky; top: 72px; height: 380px; min-height: 0; z-index: 2; }
          .pr-cube { --cube-scale: 0.36; }
          .pr-label { padding: 14px 20px 16px; }
          .pr-label .display { font-size: 24px !important; margin-top: 4px !important; }
          .pr-track { margin: 0 20px; }
          .pr-steps { padding-left: 32px; }
          .pr-dot { left: -31px; }
          .pr-rail { left: 7px; }
          .pr-step { padding: 22px 20px; }
          .pr-row { grid-template-columns: 72px 1fr; }
        }
      `}</style>

      <div className="pr-head">
        <div>
          <span className="mono" style={{ color: "var(--muted)" }}>(02) Process</span>
          <h2 className="display pr-title"><span className="mask"><span>Process<span style={{ color: "var(--lime)" }}>.</span></span></span></h2>
        </div>
        <p style={{ margin: 0, maxWidth: 380, color: "var(--muted)" }}>
          How I approach a problem, from the first question to handoff. <span className="mono" style={{ color: "var(--text)" }}>[{pad2(N)} steps]</span>
        </p>
      </div>

      <div className="pr-grid">
        <div className="pr-steps">
          <span className="pr-rail" aria-hidden="true" />
          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
          {PROCESS.map((s, i) => (
            <li key={s.title} className={`pr-step${i === active ? " on" : ""}`} aria-current={i === active ? "step" : undefined}>
              <span className="pr-dot" aria-hidden="true" />
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <span style={{ color: i === active ? "var(--lime)" : "var(--text)" }}><PixelNumber value={pad2(i + 1)} cell={5} gap={1.5} /></span>
                <h3 className="display" style={{ fontSize: "clamp(26px, 2.4vw, 40px)", margin: 0 }}>{s.title}</h3>
              </div>
              <p style={{ margin: "18px 0 20px", color: "var(--muted)", maxWidth: 560, lineHeight: 1.55 }}>{s.body}</p>
              <div className="pr-row"><span className="mono" style={{ color: "var(--subtle)", paddingTop: 2 }}>How</span><span>{s.how}</span></div>
              <div className="pr-row"><span className="mono" style={{ color: "var(--subtle)", paddingTop: 2 }}>You get</span><span><span style={{ color: "var(--lime)", marginRight: 8 }}>✓</span>{s.get}</span></div>
            </li>
          ))}
          </ol>
        </div>

        <div ref={panel} className="pr-panel" aria-hidden="true">
          <span className="pr-plus" style={{ left: 18, top: 12 }}>+</span>
          <span className="pr-plus" style={{ right: 18, top: 12 }}>+</span>
          <span className="pr-plus" style={{ left: 18, bottom: 110 }}>+</span>
          <span className="pr-plus" style={{ right: 18, bottom: 110 }}>+</span>
          <div className="pr-stage"><div className="pr-cube"><StackCube active={active} /></div></div>
          <div className="pr-track">
            {PROCESS.map((_, i) => (
              <span key={i} className={`pr-tick${i < active ? " done" : ""}${i === active ? " cur" : ""}`} style={{ left: `${(i / (N - 1)) * 100}%` }} />
            ))}
          </div>
          <div className="pr-label">
            <span className="mono" style={{ color: "var(--muted)" }}>Step {active + 1} of {N}</span>
            <div className="display" style={{ fontSize: "clamp(28px, 3vw, 48px)", marginTop: 8 }}>{PROCESS[active].title}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
