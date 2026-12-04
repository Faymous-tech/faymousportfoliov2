"use client";

import { useEffect, useId, useRef } from "react";
import { CONTACT_EMAIL } from "@/lib/site";

interface Props {
  lines?: string[][];
  circleWord?: string;
  description?: string;
  ctaHref?: string;
  ctaText?: string;
  /** Kept for compatibility; the closing section always uses the lead colour (cobalt). */
  bgColor?: string;
}

const DEFAULT_LINES: string[][] = [["Let's", "design"], ["something", "awesome."]];
const DEFAULT_CIRCLE = "awesome.";

export default function CTA({
  lines       = DEFAULT_LINES,
  circleWord  = DEFAULT_CIRCLE,
  description = "Have a project in mind? I'd love to hear about it. Let's build something worth remembering.",
  ctaHref     = `mailto:${CONTACT_EMAIL}`,
  ctaText     = "Get in touch →",
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const wordRefs   = useRef<(HTMLSpanElement | null)[]>([]);
  const innerRef   = useRef<HTMLDivElement>(null);
  const pathId     = `cta-circle-${useId().replace(/:/g, "")}`;

  const wordStructure = lines.map((line, li) => {
    const offset = lines.slice(0, li).reduce((sum, l) => sum + l.length, 0);
    return line.map((word, wi) => ({ word, idx: offset + wi, isPill: word === circleWord, isLast: wi === line.length - 1 }));
  });
  const sentence = lines.map((l) => l.join(" ")).join(" ");
  const unit = `${sentence.toUpperCase()} ✦ `;
  const ringText = unit.repeat(Math.ceil(100 / unit.length));

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const show = (el: HTMLElement | null, pill = false) => {
      if (!el) return;
      el.style.opacity = "1";
      el.style.transform = pill ? "rotate(-1.5deg) translateY(0)" : "translateY(0)";
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        wordRefs.current.forEach((el, i) => {
          const pill = el?.dataset.pill === "1";
          if (reduce) show(el, pill); else setTimeout(() => show(el, pill), i * 150);
        });
        if (reduce) show(innerRef.current); else setTimeout(() => show(innerRef.current), 300);
        observer.unobserve(section);
      },
      { threshold: 0.1 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        .cta-section { padding-top: 220px; padding-bottom: 200px; }
        .cta-ring { width: 1100px; height: 1100px; margin-left: -550px; top: -160px; }
        @media (max-width: 767px) {
          .cta-section { padding-top: 150px; padding-bottom: 130px; }
          .cta-ring { width: 760px; height: 760px; margin-left: -380px; top: -120px; }
        }
        .cta-mail { color: var(--cream); font-weight: 600; }
        .cta-mail:hover { color: #FFFFFF; }
      `}</style>

      <section
        id="contact"
        ref={sectionRef}
        className="cta-section section-px on-dark"
        aria-label={sentence}
        style={{ position: "relative", overflow: "hidden", backgroundColor: "var(--lead)", color: "var(--on-lead)" }}
      >
        {/* Spinning cream text ring (decorative) */}
        <svg className="fs-spin cta-ring" aria-hidden="true" viewBox="0 0 1000 1000" style={{ position: "absolute", left: "50%", pointerEvents: "none", opacity: 0.9 }}>
          <defs><path id={pathId} d="M500,62 a438,438 0 1,1 0,876 a438,438 0 1,1 0,-876" /></defs>
          <text className="fs-display" style={{ fontSize: "66px", letterSpacing: "1px" }} fill="var(--on-lead)">
            <textPath href={`#${pathId}`}>{ringText}</textPath>
          </text>
        </svg>

        <div style={{ position: "relative", zIndex: 2, maxWidth: "980px", margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "28px" }}>
          <h2 className="fs-display-78" style={{ fontSize: "clamp(52px, 8vw, 124px)", lineHeight: 0.95, margin: 0 }}>
            {wordStructure.map((line, li) => (
              <span key={li} style={{ display: "block" }}>
                {line.map(({ word, idx, isPill, isLast }) => (
                  <span
                    key={idx}
                    ref={(el) => { wordRefs.current[idx] = el; }}
                    data-pill={isPill ? "1" : "0"}
                    data-reveal
                    style={{
                      display: "inline-block",
                      opacity: 0,
                      transform: isPill ? "rotate(-1.5deg) translateY(20px)" : "translateY(20px)",
                      transition: "opacity 0.5s ease-out, transform 0.5s ease-out",
                      marginRight: isLast ? 0 : "0.22em",
                      whiteSpace: "nowrap",
                      ...(isPill
                        ? { background: "var(--ink)", color: "var(--cream)", padding: "2px 22px 12px", borderRadius: "var(--radius-pill)", marginTop: "10px" }
                        : {}),
                    }}
                  >
                    {word}
                  </span>
                ))}
              </span>
            ))}
          </h2>

          <div
            ref={innerRef}
            data-reveal
            style={{ opacity: 0, transform: "translateY(20px)", transition: "opacity 0.5s ease-out, transform 0.5s ease-out", display: "flex", flexDirection: "column", alignItems: "center", gap: "28px" }}
          >
            <p style={{ fontSize: "19px", lineHeight: 1.5, maxWidth: "500px", margin: 0 }}>{description}</p>
            <a href={ctaHref} className="fs-btn fs-btn-ink" style={{ padding: "20px 32px", fontSize: "18px" }}>{ctaText}</a>
          </div>
        </div>
      </section>
    </>
  );
}
