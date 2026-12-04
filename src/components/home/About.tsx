"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PixelNumber from "@/components/ui/PixelNumber";
import ArrowShot from "@/components/home/ArrowShot";

gsap.registerPlugin(ScrollTrigger);

const BIO =
  "I'm Faymous, a UI/UX designer from Lagos. I spend my days turning complex problems into clean, intuitive digital experiences — and my nights wondering how to make them even better. I also work part time as a vigilante, fighting crime and keeping watch over my city.";

/* Urbane-style reading reveal: the paragraph lights up word by word as you scroll. */
export default function About() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".ab-w", { opacity: 0.14 }, {
        opacity: 1, ease: "none", stagger: 0.05,
        scrollTrigger: { trigger: ".ab-text", start: "top 78%", end: "bottom 45%", scrub: true },
      });
      gsap.fromTo(".ab-h > span", { yPercent: 110 }, { yPercent: 0, duration: 1.1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: ".ab-h", start: "top 85%" } });
      gsap.fromTo(".ab-num", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 70%" } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="about" className="px" style={{ position: "relative", background: "var(--bg)", paddingTop: "clamp(96px, 16vh, 180px)", paddingBottom: "clamp(96px, 16vh, 180px)", borderTop: "1px solid var(--line)" }}>
      <style>{`
        .ab-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2.2fr); gap: 48px; }
        .ab-text { font-size: clamp(26px, 3.1vw, 48px); line-height: 1.18; letter-spacing: -0.03em; font-weight: 500; margin: 0; }
        @media (max-width: 860px) { .ab-grid { grid-template-columns: minmax(0, 1fr); } }
      `}</style>
      <div className="ab-grid">
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 32 }}>
          <span className="mono" style={{ color: "var(--muted)" }}>(03) About</span>
          <div className="ab-num" style={{ color: "var(--lime)" }}><PixelNumber value="03" cell={8} gap={2} /></div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          <h2 className="display ab-h" style={{ fontSize: "clamp(34px, 4.4vw, 76px)", margin: 0 }}>
            <span className="mask"><span>Designer by day,</span></span>{" "}
            <span className="mask"><span>The <span style={{ color: "var(--lime)" }}>Green Arrow</span></span></span>{" "}
            <span className="mask"><span>by night.</span></span>
          </h2>
          <p className="ab-text ab-text">
            {BIO.split(" ").slice(0, -1).map((w, i) => <span key={i} className="ab-w">{w} </span>)}
            <span style={{ whiteSpace: "nowrap" }}><span className="ab-w">{BIO.split(" ").slice(-1)[0]}</span><ArrowShot /></span>
          </p>
          <a href="/about" className="btn btn-ghost" style={{ alignSelf: "flex-start" }}>More about me <span className="disc" aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
}
