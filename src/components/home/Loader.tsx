"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { DESIGN_GLYPHS } from "@/lib/designGlyphs";
import PixelNumber from "@/components/ui/PixelNumber";

/* Intro: デザイン ("design") is drawn the way a pen tool would draw it — outline, anchor points,
   bezier handles, hatching, then solid — while a dot-matrix counter runs to 100.
   It ends on a vertical "▲ デザイン" inscription, then lifts away to reveal the hero.
   Plays once per session; skipped for reduced motion. Click or press any key to skip. */

declare global { interface Window { __introDone?: boolean } }
export const INTRO_EVENT = "intro:done";

const finish = () => {
  window.__introDone = true;
  window.dispatchEvent(new Event(INTRO_EVENT));
};

export default function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try { seen = sessionStorage.getItem("fa-intro") === "1"; } catch { /* storage blocked */ }
    // ?intro in the address always replays the intro
    if (new URLSearchParams(window.location.search).has("intro")) seen = false;
    if (reduce || seen) { queueMicrotask(() => setShow(false)); finish(); return; }
    try { sessionStorage.setItem("fa-intro", "1"); } catch { /* ignore */ }

    const el = root.current!;
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";

    const q = gsap.utils.selector(el);
    const counter = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => { document.documentElement.style.overflow = ""; lenis?.start(); setShow(false); },
    });

    tl.to(counter, { v: 100, duration: 2.6, ease: "power2.inOut", onUpdate: () => setCount(Math.round(counter.v)) }, 0);
    tl.from(q(".ld-grid"), { opacity: 0, duration: 0.6 }, 0);

    q(".ld-glyph").forEach((g, i) => {
      const at = 0.15 + i * 0.32;
      tl.fromTo(g.querySelectorAll(".ld-outline"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" }, at);
      tl.fromTo(g.querySelectorAll(".ld-anchor"), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, stagger: { each: 0.008 }, transformOrigin: "50% 50%" }, at + 0.05);
      tl.fromTo(g.querySelectorAll(".ld-handle"), { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: { each: 0.004 } }, at + 0.25);
    });

    tl.to(q(".ld-hatch"), { opacity: 1, duration: 0.35, stagger: 0.08 }, 1.35);
    tl.to(q(".ld-handle, .ld-anchor"), { opacity: 0, duration: 0.35 }, 1.85);
    tl.to(q(".ld-solid"), { opacity: 1, duration: 0.35, stagger: 0.06 }, 1.95);
    tl.to(q(".ld-hatch, .ld-outline"), { opacity: 0, duration: 0.3 }, 2.15);

    // Collapse to the vertical inscription
    tl.to(q(".ld-word"), { scale: 0.18, opacity: 0, duration: 0.6, ease: "power3.in", transformOrigin: "50% 50%" }, 2.45);
    tl.fromTo(q(".ld-vert > span > span"), { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: "power3.out" }, 2.7);
    tl.to(q(".ld-status"), { opacity: 0, duration: 0.2 }, 2.7);

    // Lift the curtain
    tl.to(el, { yPercent: -100, duration: 0.95, ease: "expo.inOut", onStart: finish }, 3.25);

    const skip = () => { tl.progress(1); };
    window.addEventListener("keydown", skip, { once: true });
    el.addEventListener("click", skip, { once: true });
    return () => { tl.kill(); window.removeEventListener("keydown", skip); document.documentElement.style.overflow = ""; lenis?.start(); };
  }, []);

  if (!show) return null;

  return (
    <div ref={root} aria-hidden="true" style={{ position: "fixed", inset: 0, zIndex: 100, background: "var(--bg)", overflow: "hidden", cursor: "pointer" }}>
      <style>{`
        .ld-grid { position: absolute; inset: 0; background-image:
          linear-gradient(rgba(211,255,62,0.07) 1px, transparent 1px),
          linear-gradient(90deg, rgba(211,255,62,0.07) 1px, transparent 1px);
          background-size: 64px 64px; mask-image: radial-gradient(ellipse at 50% 50%, #000 35%, transparent 80%); }
        .ld-word { position: absolute; left: 50%; top: 46%; width: min(1100px, 88vw); transform: translate(-50%, -50%); }
        .ld-vert { position: absolute; right: 10vw; top: 50%; transform: translateY(-50%); display: flex; flex-direction: column; align-items: center; gap: 4px; color: var(--text); }
        .ld-vert > span > span { transform: translateY(110%); opacity: 0; }
        .ld-vert span { display: block; font-family: "Hiragino Mincho ProN", "Yu Mincho", "Noto Serif JP", "Noto Serif CJK JP", serif; font-size: clamp(26px, 3.4vw, 44px); line-height: 1.15; }
        @media (max-width: 767px) { .ld-word { top: 42%; } .ld-vert { right: 50%; transform: translate(50%, -50%); } }
      `}</style>
      <div className="ld-grid" />

      <div className="mono" style={{ position: "absolute", top: 24, left: "var(--px)", color: "var(--muted)" }}>Faymous Aisida</div>
      <div className="mono" style={{ position: "absolute", top: 24, right: "var(--px)", color: "var(--muted)" }}>Portfolio ©{new Date().getFullYear()}</div>

      <svg className="ld-word" viewBox="0 -40 4000 1080" fill="none">
        <defs>
          <pattern id="ld-hatch" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="16" stroke="#D3FF3E" strokeWidth="3" />
          </pattern>
        </defs>
        {DESIGN_GLYPHS.map((g, i) => (
          <g key={g.ch} className="ld-glyph" transform={`translate(${i * 1000} 0)`}>
            <path d={g.d} className="ld-hatch" fill="url(#ld-hatch)" style={{ opacity: 0 }} />
            <path d={g.d} className="ld-solid" fill="#ECF1EA" style={{ opacity: 0 }} />
            <path d={g.d} className="ld-outline" pathLength={1} stroke="#ECF1EA" strokeWidth={3} vectorEffect="non-scaling-stroke" strokeDasharray="1 1" strokeDashoffset={1} />
            {g.handles.map(([a, c], k) => {
              const [x1, y1] = a.split(" ").map(Number); const [x2, y2] = c.split(" ").map(Number);
              return (
                <g key={k} className="ld-handle" style={{ opacity: 0 }}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#52E3E1" strokeWidth={1.2} vectorEffect="non-scaling-stroke" />
                  <circle cx={x2} cy={y2} r={7} fill="#0B1311" stroke="#52E3E1" strokeWidth={1.2} vectorEffect="non-scaling-stroke" />
                </g>
              );
            })}
            {g.anchors.map((p, k) => {
              const [x, y] = p.split(" ").map(Number);
              return <rect key={k} className="ld-anchor" x={x - 7} y={y - 7} width={14} height={14} fill="#0B1311" stroke="#D3FF3E" strokeWidth={1.4} vectorEffect="non-scaling-stroke" style={{ opacity: 0 }} />;
            })}
          </g>
        ))}
      </svg>

      <div className="ld-vert" lang="ja">
        <span style={{ overflow: "hidden" }}><span style={{ fontSize: "0.7em", color: "var(--lime)" }}>▲</span></span>
        {"デザイン".split("").map((c) => <span key={c} style={{ overflow: "hidden" }}><span>{c}</span></span>)}
      </div>

      <div style={{ position: "absolute", left: "var(--px)", bottom: 28, color: "var(--text)" }}>
        <PixelNumber value={count} digits={3} cell={9} gap={2} />
      </div>
      <div className="mono ld-status" style={{ position: "absolute", right: "var(--px)", bottom: 32, color: "var(--muted)", textAlign: "right" }}>
        Design, in progress<br />UI/UX Designer · Lagos
      </div>
    </div>
  );
}
