"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Cube from "@/components/ui/Cube";
import { CONTACT_EMAIL } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  lines?: string[];
  description?: string;
  ctaText?: string;
  label?: string;
}

/* Lime Duo's "LET'S TALK" closer: a lime field with huge wide type and the box of work. */
export default function LetsTalk({
  lines = ["Let's design", "something", "awesome."],
  description = "Have a project in mind? I'd love to hear about it. Let's build something worth remembering.",
  ctaText = "Get in touch",
  label = "(04) Contact",
}: Props) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".lt-line > span", { yPercent: 110 }, { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.09, scrollTrigger: { trigger: el, start: "top 70%" } });
      gsap.fromTo(".lt-cube", { rotate: -30, scale: 0.4, opacity: 0 }, { rotate: 0, scale: 1, opacity: 1, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 65%" } });
      gsap.to(".lt-cube", { yPercent: -18, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="contact" className="px" style={{ position: "relative", overflow: "hidden", background: "var(--lime)", color: "var(--on-lime)", paddingTop: "clamp(72px, 12vh, 140px)", paddingBottom: "clamp(56px, 8vh, 96px)" }}>
      <style>{`
        .lt-big { font-size: clamp(36px, 10.4vw, 200px); line-height: 0.86; margin: 28px 0 0; letter-spacing: -0.035em; }
        .lt-cube { position: absolute; right: 6vw; top: 60%; }
        .lt-row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 28px; margin-top: 56px; padding-top: 28px; border-top: 1px solid rgba(11,19,17,0.2); }
        .lt-mail { color: var(--on-lime); font-size: clamp(22px, 2.4vw, 36px); font-weight: 500; letter-spacing: -0.02em; text-decoration: none; }
        @media (max-width: 860px) { .lt-cube { display: none; } }
      `}</style>
      <div style={{ display: "flex", justifyContent: "space-between" }} className="mono">
        <span>{label}</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><span style={{ width: 7, height: 7, borderRadius: 9, background: "var(--on-lime)" }} /> Available for work</span>
      </div>

      <h2 className="display lt-big" aria-label={lines.join(" ")}>
        {lines.map((l, i) => (
          <span key={i} className="mask lt-line" aria-hidden="true">
            <span>{l}</span>{i < lines.length - 1 ? " " : ""}
          </span>
        ))}
      </h2>
      <div className="lt-cube"><Cube size="clamp(90px, 12vw, 200px)" /></div>

      <div className="lt-row">
        <p style={{ margin: 0, maxWidth: 440, fontSize: 18 }}>{description}</p>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 24 }}>
          <a href={`mailto:${CONTACT_EMAIL}`} className="lt-mail u-link">{CONTACT_EMAIL}</a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-dark">{ctaText} <span className="disc" aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
}
