"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/lib/projects";

gsap.registerPlugin(ScrollTrigger);

// Lime band of disciplines (from the project tags). Scroll direction flips and speeds it up.
const ITEMS = Array.from(new Set(projects.flatMap((p) => p.tags))).map((t) => t.toUpperCase());

export default function Marquee() {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = track.current!;
    const tween = gsap.to(el, { xPercent: -50, duration: 40, ease: "none", repeat: -1 });
    let dir = 1;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const v = self.getVelocity();
        if (Math.abs(v) > 10) dir = v > 0 ? 1 : -1;
        const boost = Math.min(5, 1 + Math.abs(v) / 400);
        gsap.to(tween, { timeScale: dir * boost, duration: 0.3, overwrite: true, onComplete: () => { gsap.to(tween, { timeScale: dir, duration: 0.8 }); } });
      },
    });
    return () => { tween.kill(); st.kill(); };
  }, []);

  const run = (k: string) => ITEMS.flatMap((t, i) => [
    <span key={`${k}${i}`}>{t}</span>,
    <span key={`${k}s${i}`} aria-hidden="true" style={{ fontSize: "0.6em", transform: "translateY(-0.08em)", display: "inline-block" }}>✦</span>,
  ]);

  return (
    <div aria-hidden="true" style={{ background: "var(--lime)", color: "var(--on-lime)", overflow: "hidden", padding: "18px 0", position: "relative", zIndex: 3 }}>
      <div ref={track} className="display" style={{ display: "flex", gap: "0.45em", whiteSpace: "nowrap", width: "max-content", fontSize: "clamp(30px, 4.2vw, 64px)", alignItems: "center", lineHeight: 1 }}>
        {run("a")}{run("b")}
      </div>
    </div>
  );
}
