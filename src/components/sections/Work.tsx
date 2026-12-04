"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { projects } from "@/lib/projects";
import { cardTheme, fig } from "@/lib/theme";

const NAV_H = 72;
const stickyTop = (i: number) => NAV_H + 16 + i * 24; // stacked tops, FayStudios-style

export default function Work() {
    const cardRefs  = useRef<(HTMLDivElement | null)[]>([]);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const total = String(projects.length).padStart(2, "0");

  // Scale-down to 0.95 as each card gets covered by the next sticky card
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const handleScroll = () => {
      if (window.innerWidth < 768) return;
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const nextEl = cardRefs.current[i + 1];
        if (!nextEl) return;
        const nextRect = nextEl.getBoundingClientRect();
        const top = stickyTop(i + 1);
        const travelDistance = window.innerHeight - top;
        const progress = Math.max(0, Math.min(1, (window.innerHeight - nextRect.top) / travelDistance));
        el.style.transform = `scale(${1 - 0.05 * progress})`;
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Grayscale → colour on scroll for touch/no-hover devices (hover devices use CSS)
  useEffect(() => {
    if (window.matchMedia("(hover: hover)").matches) return;
    const observers: IntersectionObserver[] = [];
    imageRefs.current.forEach((el) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { el.style.filter = entry.isIntersecting ? "grayscale(0%)" : "grayscale(100%)"; },
        { threshold: 0.5 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <>
      <style>{`
        .work-heading { font-size: clamp(60px, 10vw, 156px); line-height: 0.85; letter-spacing: -0.02em; margin: 0; }
        .project-title { font-size: clamp(52px, 8vw, 120px); line-height: 0.85; margin: 0; text-transform: uppercase; }

        .project-card-link { display: block; text-decoration: none; color: inherit; border-radius: var(--radius-card); transition: transform 180ms ease, box-shadow 180ms ease; }
        .project-card-link:focus-visible { outline: 3px solid var(--ink); outline-offset: 4px; }
        @media (hover: hover) {
          .project-card-link:hover { transform: translateY(-2px); box-shadow: var(--shadow-panel); }
          .project-card-link:hover .card-image-inner { transform: scale(1.03); filter: grayscale(0%); }
          .project-card-link:hover .card-cta { opacity: 1; }
        }
        .card-cta { opacity: 0.75; transition: opacity 180ms ease; }

        .card-image-inner { filter: grayscale(100%); transition: transform 0.6s ease, filter 0.6s ease-in-out; }

        .card-top-row { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; padding: 32px 32px 24px; }
        .card-bottom-row { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; padding: 24px 32px 32px; }
        .card-image-panel { margin: 0 32px; height: clamp(230px, calc(100svh - 500px), 640px); }
        .project-title { font-size: clamp(52px, min(8vw, 11svh), 120px); }

        @media (max-width: 767px) {
          .card-top-row { flex-direction: column; gap: 10px; padding: 22px 22px 18px; }
          .card-bottom-row { flex-direction: column; align-items: flex-start; gap: 14px; padding: 18px 22px 24px; }
          .card-image-panel { margin: 0 22px; height: auto; aspect-ratio: 16 / 10; }
          .card-tags { justify-content: flex-start !important; }
                    .sticky-card-wrapper { position: relative !important; top: auto !important; transform: none !important; }
        }
        @media (prefers-reduced-motion: reduce) {
          .project-card-link, .card-image-inner { transition: none; }
          .project-card-link:hover { transform: none; }
        }
      `}</style>

      <section id="work" className="section-px" style={{ backgroundColor: "var(--cream)", paddingTop: "110px", paddingBottom: "110px" }}>
        {/* ── Section header ── */}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "20px", marginBottom: "40px" }}>
          <h2 className="fs-display work-heading">SELECTED WORK</h2>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "14px" }}>
            <span className="fs-mono" style={{ fontSize: "13px" }}>[{total} SELECTED PROJECTS]</span>
            <Link href="/#work" className="fs-btn fs-btn-secondary" style={{ fontSize: "15px", padding: "12px 18px" }}>
              All projects <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* ── Sticky stacking cards container ── */}
        <div className="sticky-cards-container" style={{ position: "relative", paddingBottom: "40px" }}>
          {projects.map((project, index) => {
            const t = cardTheme(index);
            const num = String(index + 1).padStart(2, "0");
            return (
              <div
                key={project.id}
                ref={(el) => { cardRefs.current[index] = el; }}
                className="sticky-card-wrapper"
                style={{
                  position: "sticky",
                  top: `${stickyTop(index)}px`,
                  zIndex: index + 1,
                  marginBottom: "28px",
                  transition: "transform 0.4s ease",
                  transformOrigin: "top center",
                }}
              >
                <Link
                  href={`/work/${project.id}`}
                  className="project-card-link"
                  aria-label={`${project.title} case study`}
                  style={{ backgroundColor: t.bg, color: t.text, overflow: "hidden" }}
                >
                  {/* Top row */}
                  <div className="card-top-row">
                    <h3 className="fs-display project-title" style={{ color: t.title }}>{project.title}</h3>
                    <span className="fs-mono" style={{ flexShrink: 0, paddingTop: "6px", textAlign: "right" }}>
                      {fig(index)} / {project.category} · {project.year}
                    </span>
                  </div>

                  {/* Image frame */}
                  <div className="card-image-panel" style={{ borderRadius: "var(--radius-card-sm)", overflow: "hidden", position: "relative", boxShadow: "0 24px 40px -28px rgba(20,20,20,0.7)" }}>
                    <div ref={(el) => { imageRefs.current[index] = el; }} className="card-image-inner" style={{ position: "relative", width: "100%", height: "100%" }}>
                      <Image src={project.heroImage} alt={project.title} fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 90vw" />
                    </div>
                  </div>

                  {/* Bottom row */}
                  <div className="card-bottom-row">
                    <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "560px" }}>
                      <p style={{ fontSize: "17px", lineHeight: 1.55, margin: 0, color: t.muted }}>{project.description}</p>
                      <span className="fs-mono card-cta" style={{ fontSize: "13px" }}>View case study ↗</span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "14px" }}>
                      <div className="card-tags" style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "flex-end" }}>
                        {project.tags.map((tag) => (
                          <span key={tag} className="fs-mono" style={{ fontSize: "11px", border: `1px solid ${t.chipBorder}`, borderRadius: "99px", padding: "5px 11px", whiteSpace: "nowrap" }}>
                            #{tag}
                          </span>
                        ))}
                      </div>
                      <span className="fs-mono" style={{ fontSize: "12px" }}>[{num}—{total}]</span>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
