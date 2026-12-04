"use client";

import Image from "next/image";
import { memo, useEffect, useRef, useState } from "react";
import { projects } from "@/lib/projects";
import { useGlitch } from "@/components/ui/Glitch";
import Marquee from "@/components/ui/Marquee";

/* Headline lives in its own memoised component so the card rotation never re-renders
   the glitching text. Copy is unchanged: "Designing digital experiences that matter." */
const Headline = memo(function Headline() {
  const { register, run } = useGlitch(24);
  useEffect(() => { const t = setTimeout(run, 250); return () => clearTimeout(t); }, [run]);

  return (
    <h1
      aria-label="Designing digital experiences that matter."
      onMouseEnter={run}
      className="fs-display-78 hero-headline"
      style={{ margin: 0, color: "var(--on-hero)", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "6px" }}
    >
      <span aria-hidden="true" style={{ display: "block" }}><span ref={register}>Designing digital</span></span>
      <span aria-hidden="true" style={{ display: "block" }}><span ref={register}>experiences</span></span>
      <span
        aria-hidden="true"
        style={{ display: "inline-block", background: "var(--pill-bg)", color: "var(--pill-text)", padding: "4px 22px 10px", borderRadius: "var(--radius-pill)", transform: "rotate(-1.5deg)", marginTop: "4px" }}
      >
        <span ref={register}>that matter.</span>
      </span>
    </h1>
  );
});

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const youRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => setActiveIndex((prev) => (prev + 1) % projects.length), 3000);
    return () => clearInterval(interval);
  }, []);

  /* "You" cursor tag follows the pointer inside the hero (fine pointers only) */
  useEffect(() => {
    const hero = heroRef.current, you = youRef.current;
    if (!hero || !you || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: MouseEvent) => {
      const r = hero.getBoundingClientRect();
      you.style.left = Math.round(e.clientX - r.left + 16) + "px";
      you.style.top = Math.round(e.clientY - r.top + 20) + "px";
      you.hidden = false;
    };
    const leave = () => { you.hidden = true; };
    hero.addEventListener("mousemove", move);
    hero.addEventListener("mouseleave", leave);
    return () => { hero.removeEventListener("mousemove", move); hero.removeEventListener("mouseleave", leave); };
  }, []);

  const active = projects[activeIndex];

  return (
    <>
      <style>{`
        .hero-headline { font-size: clamp(56px, 8.2vw, 128px); }
        .hero-ring { width: 900px; height: 900px; right: calc(max(var(--section-px), 9%) + 150px - 450px); top: -150px; }
        .hero-card { top: 150px; right: max(var(--section-px), 9%); }
        @media (max-width: 1100px) { .hero-card { display: none !important; } }
        @media (max-width: 767px) {
          .hero-headline { font-size: clamp(46px, 13.4vw, 64px); }
          .hero-ring { width: 520px; height: 520px; right: -290px; top: -300px; }
          .hero-meta { text-align: left !important; }
        }
      `}</style>

      <section
        ref={heroRef}
        id="top"
        className="hero-section on-dark"
        style={{ position: "relative", overflow: "hidden", backgroundColor: "var(--hero-bg)", color: "var(--on-hero)" }}
      >
        {/* Spinning cobalt text ring (decorative) */}
        <svg className="fs-spin hero-ring" aria-hidden="true" viewBox="0 0 1000 1000" style={{ position: "absolute", pointerEvents: "none" }}>
          <defs><path id="hero-circle" d="M500,62 a438,438 0 1,1 0,876 a438,438 0 1,1 0,-876" /></defs>
          <text className="fs-display" style={{ fontSize: "66px", letterSpacing: "1px" }} fill="var(--hero-ring)">
            <textPath href="#hero-circle">UI/UX DESIGNER ✦ DIGITAL EXPERIENCES THAT MATTER ✦ UI/UX DESIGNER ✦ DIGITAL EXPERIENCES ✦</textPath>
          </text>
        </svg>

        <div
          className="section-px"
          style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: "calc(100svh - 36px)", paddingTop: "120px", paddingBottom: "48px", boxSizing: "border-box" }}
        >
          {/* Empty first child keeps justify-between placing headline in lower half */}
          <div aria-hidden="true" />

          {/* ── Label + headline + descriptor ── */}
          <div className="hero-fade-up" style={{ paddingTop: "40px" }}>
            {/* Status tag */}
            <div className="fs-mono" style={{ display: "inline-flex", alignItems: "center", gap: "10px", marginBottom: "22px", fontSize: "12px", color: "var(--cream)", border: "1px solid var(--line-dark)", borderRadius: "99px", padding: "7px 14px 7px 12px" }}>
              <span>UI/UX Designer ·</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                <span className="fs-live-dot" aria-hidden="true" />
                Available for work
              </span>
            </div>

            <Headline />

            {/* Descriptor */}
            <p style={{ marginTop: "28px", marginBottom: 0, fontSize: "20px", lineHeight: 1.45, color: "var(--text-on-dark)", maxWidth: "520px" }}>
              I craft interfaces for fintech, AI, fashion, and beyond — turning complex problems into products people love.
            </p>
          </div>

          {/* ── Bottom row: CTA left, metadata right ── */}
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "20px", marginTop: "40px" }}>
            <a href="#work" className="fs-btn fs-btn-primary">View my work <span aria-hidden="true">→</span></a>

            <div className="fs-mono hero-meta" style={{ display: "flex", flexDirection: "column", gap: "6px", textAlign: "right", color: "var(--text-on-dark-muted)" }}>
              <span>Based in Lagos, NG</span>
              <span>Open to remote &amp; relocation</span>
            </div>
          </div>
        </div>

        {/* ── Floating tilted card — cycles through the projects every 3s ── */}
        <div
          aria-hidden="true"
          className="hero-card"
          style={{ position: "absolute", zIndex: 3, width: "300px", transform: "rotate(4deg)", background: "var(--white)", color: "var(--ink)", border: "2.5px solid var(--ink)", borderRadius: "var(--radius-card-sm)", padding: "16px", display: "flex", flexDirection: "column", gap: "10px", boxShadow: "var(--shadow-float)" }}
        >
          <span className="fs-mono" style={{ alignSelf: "flex-start", fontSize: "11px", background: "var(--cobalt-tint)", color: "var(--cobalt-deep)", padding: "4px 9px", borderRadius: "99px" }}>CASE STUDY</span>
          <strong style={{ fontSize: "19px", lineHeight: 1.15 }}>{active.title}</strong>
          <div style={{ position: "relative", aspectRatio: "16 / 10", borderRadius: "10px", overflow: "hidden", background: "var(--cream)" }}>
            {projects.map((p, i) => (
              <Image
                key={p.id}
                src={p.heroImage}
                alt=""
                fill
                sizes="300px"
                style={{ objectFit: "cover", opacity: i === activeIndex ? 1 : 0, transition: "opacity 0.8s ease-in-out" }}
              />
            ))}
          </div>
          <span className="fs-mono" style={{ fontSize: "11px", color: "var(--text-subtle)" }}>{active.category}</span>

          {/* Drifting cursor with name tag */}
          <div className="fs-drift" style={{ position: "absolute", right: "-40px", top: "40px", display: "flex", alignItems: "flex-start", gap: "2px" }}>
            <svg width="26" height="26" viewBox="0 0 24 24"><path d="M4 2l15 9-7 1.5L8.5 20z" fill="#141414" stroke="#F2F1ED" strokeWidth="1.6" strokeLinejoin="round" /></svg>
            <span style={{ marginTop: "18px", background: "var(--ink)", color: "var(--lime)", fontWeight: 600, fontSize: "14px", padding: "4px 10px", borderRadius: "8px" }}>Faymous</span>
          </div>
        </div>

        {/* "You" cursor tag */}
        <div ref={youRef} hidden aria-hidden="true" style={{ position: "absolute", zIndex: 5, pointerEvents: "none", left: 0, top: 0, background: "var(--cobalt)", color: "var(--cream)", fontWeight: 600, fontSize: "13px", padding: "4px 10px", borderRadius: "8px" }}>
          You
        </div>

        <div style={{ position: "relative", zIndex: 4 }}>
          <Marquee />
        </div>
      </section>
    </>
  );
}
