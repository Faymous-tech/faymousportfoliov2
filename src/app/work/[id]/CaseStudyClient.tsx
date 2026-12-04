"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import Nav from "@/components/ui/Nav";
import Footer from "@/components/ui/Footer";
import CTA from "@/components/sections/CTA";
import { projects } from "@/lib/projects";
import { cardTheme, fig } from "@/lib/theme";

// ── Helpers ────────────────────────────────────────────────────────────────

function useFadeUp(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
        observer.unobserve(el);
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
}

const FADE: React.CSSProperties = {
  opacity: 0,
  transform: "translateY(30px)",
  transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
};

/* Section heading: mono number + display caps title on a 1.5px ink rule (FayStudios legal-page pattern). */
function SectionHead({ title, num, rule = true }: { title: string; num?: string; rule?: boolean }) {
  return (
    <div className="cs-head" style={{ borderTop: rule ? "1.5px solid var(--ink)" : "none" }}>
      <h2 className="fs-display cs-section-title">{title.toUpperCase()}</h2>
      {num && <span className="fs-mono" style={{ fontSize: "13px", color: "var(--red-deep)" }}>{num}</span>}
    </div>
  );
}

const FRAME: React.CSSProperties = {
  background: "var(--white)",
  borderRadius: "var(--radius-card)",
  padding: "10px",
  boxShadow: "var(--shadow-panel)",
};

// ── Page ───────────────────────────────────────────────────────────────────

export default function CaseStudyPage() {
  const params  = useParams();
  const id      = Array.isArray(params.id) ? params.id[0] : (params.id ?? "");
  const index   = projects.findIndex((p) => p.id === id);
  const project = projects[index];
  const theme   = cardTheme(Math.max(index, 0));

  const [hoveredRow, setHoveredRow] = useState<number | null>(null);

  const heroRef      = useRef<HTMLDivElement>(null);
  const problemRef   = useRef<HTMLDivElement>(null);
  const storyRef     = useRef<HTMLDivElement>(null);
  const researchRef  = useRef<HTMLDivElement>(null);
  const outcomeRef   = useRef<HTMLDivElement>(null);
  const moreRef      = useRef<HTMLDivElement>(null);
  const showcaseRefs = useRef<(HTMLDivElement | null)[]>([]);

  useFadeUp(heroRef);
  useFadeUp(problemRef);
  useFadeUp(storyRef);
  useFadeUp(researchRef);
  useFadeUp(outcomeRef);
  useFadeUp(moreRef);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    showcaseRefs.current.forEach((el) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          obs.unobserve(el);
        },
        { threshold: 0.08 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  if (!project) {
    return (
      <>
        <Nav solid />
        <main style={{ padding: "200px var(--section-px)", backgroundColor: "var(--cream)", minHeight: "100vh" }}>
          <p style={{ fontSize: "18px", color: "var(--text-muted)" }}>Project not found.</p>
        </main>
        <Footer />
      </>
    );
  }

  const showcaseList =
    project.showcaseImages && project.showcaseImages.length > 0
      ? project.showcaseImages
      : [0, 1, 2].map(() => ({ src: project.heroImage, caption: `Selected screen from the ${project.title} experience.` }));

  const otherProjects = projects.filter((p) => p.id !== project.id);

  return (
    <>
      <style>{`
        .cs-two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 48px 72px; align-items: start; }
        @media (max-width: 767px) { .cs-two-col { grid-template-columns: 1fr; gap: 40px; } }

        .cs-story-meta { position: sticky; top: 112px; }
        @media (max-width: 767px) { .cs-story-meta { position: static; } }

        .cs-head { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; padding-top: 28px; margin-bottom: 36px; }
        .cs-section-title { font-size: clamp(44px, 6vw, 88px); margin: 0; }

        .cs-title { font-size: clamp(64px, 11vw, 168px); line-height: 0.85; margin: 0; text-transform: uppercase; }
        .cs-hero-star { position: absolute; z-index: 0; top: 170px; right: -80px; width: 340px; height: 340px; pointer-events: none; opacity: 0.9; }
        @media (max-width: 767px) { .cs-hero-star { top: 186px; right: -46px; width: 104px; height: 104px; } }

        .cs-back { position: relative; color: inherit; text-decoration: none; }
        .cs-back::after { content: ""; position: absolute; left: 0; right: 0; bottom: -4px; height: 2px; background: currentColor; transform: scaleX(0); transform-origin: left center; transition: transform 200ms cubic-bezier(.3,.7,.4,1); }
        .cs-back:hover::after, .cs-back:focus-visible::after { transform: scaleX(1); }

        /* More-projects list row */
        .more-row { display: flex; align-items: center; gap: 24px; padding: 28px 0; text-decoration: none; color: var(--ink); cursor: pointer; position: relative; z-index: 1; }
        .more-row:hover { z-index: 10; }
        .more-row:hover .more-row-name { color: var(--cobalt); }
        .more-row-arrow { display: none; }
        .more-row-name { font-size: clamp(40px, 5vw, 72px); line-height: 0.9; flex-shrink: 0; text-transform: uppercase; transition: color 180ms ease; }
        .more-row-desc { font-size: 16px; color: var(--text-muted); margin-left: auto; text-align: right; line-height: 1.5; max-width: 460px; }
        @media (max-width: 767px) {
          .more-row-name { font-size: 40px; }
          .more-row-desc { display: none; }
          .more-row-arrow { display: block; margin-left: auto; flex-shrink: 0; font-size: 24px; }
        }

        .cs-caption { display: flex; align-items: baseline; gap: 14px; margin-top: 16px; color: var(--text-subtle); }

        .ds-card { height: 700px; }
        @media (max-width: 767px) { .ds-card { height: 300px; } }

        .ve-scroll { scrollbar-width: thin; scrollbar-color: rgba(20,20,20,0.25) transparent; }
        .ve-scroll::-webkit-scrollbar { width: 4px; }
        .ve-scroll::-webkit-scrollbar-thumb { background: rgba(20,20,20,0.25); border-radius: 2px; }
        .ve-scroll-x { scrollbar-width: thin; scrollbar-color: rgba(20,20,20,0.25) transparent; }
        .ve-scroll-x::-webkit-scrollbar { height: 4px; }
        .ve-scroll-x::-webkit-scrollbar-thumb { background: rgba(20,20,20,0.25); border-radius: 2px; }
        @media (max-width: 767px) {
          .research-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
          .research-grid > p { order: 2; }
        }
        @media (prefers-reduced-motion: reduce) { .cs-back::after { transition: none; } }
      `}</style>

      <Nav solid />

      <main id="top" style={{ backgroundColor: "var(--cream)", minHeight: "100vh" }}>

        {/* ── 1. HERO — band in the project's card colour, image overlapping its bottom edge ── */}
        <section style={{ position: "relative", overflow: "hidden", backgroundColor: theme.bg, color: theme.text }} className={theme.text === "#F2F1ED" ? "on-dark" : undefined}>
          <svg className="fs-spin-60 cs-hero-star" viewBox="0 0 100 100" aria-hidden="true">
            <path d="M50 0C53 34 66 47 100 50C66 53 53 66 50 100C47 66 34 53 0 50C34 47 47 34 50 0Z" fill={theme.title} />
          </svg>

          <div ref={heroRef} className="section-px" data-reveal style={{ ...FADE, position: "relative", zIndex: 1, paddingTop: "128px", paddingBottom: "56px", display: "flex", flexDirection: "column", gap: "28px" }}>
            <div className="fs-mono" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "12px", fontSize: "13px" }}>
              <Link href="/#work" className="cs-back">← Back to work</Link>
              <span>{fig(index)} / {project.category} · {project.year}</span>
            </div>

            <h1 className="fs-display cs-title" style={{ color: theme.title }}>{project.title}</h1>

            <p style={{ fontSize: "clamp(22px, 2.8vw, 36px)", lineHeight: 1.25, maxWidth: "900px", margin: 0, letterSpacing: "-0.01em" }}>
              {project.description}
            </p>
          </div>

          {/* Hero image: white frame straddling the band and the cream page below */}
          <div className="section-px" style={{ position: "relative", zIndex: 1, background: `linear-gradient(to bottom, ${theme.bg} 0, ${theme.bg} 55%, var(--cream) 55%, var(--cream) 100%)`, paddingBottom: "24px" }}>
            <div style={FRAME}>
              <div style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "20px", overflow: "hidden", width: "100%" }}>
                <Image src={project.heroImage} alt={project.title} fill priority style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 90vw" />
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. PROBLEM / SOLUTION ─────────────────────── */}
        {(project.problem || project.solution) && (
          <div ref={problemRef} className="section-px" data-reveal style={{ ...FADE, paddingTop: "80px", paddingBottom: "64px" }}>
            <div className="cs-two-col">
              {project.problem && (
                <div>
                  <SectionHead title="Problem" />
                  <p style={{ fontSize: "19px", lineHeight: 1.6, margin: 0, color: "var(--text-muted)" }}>{project.problem}</p>
                </div>
              )}
              {project.solution && (
                <div>
                  <SectionHead title="Solution" />
                  <p style={{ fontSize: "19px", lineHeight: 1.6, margin: 0, color: "var(--text-muted)" }}>{project.solution}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── 3. STORY + STICKY METADATA ───────────────────────────── */}
        {project.story && project.story.length > 0 && (
          <div ref={storyRef} className="section-px" data-reveal style={{ ...FADE, paddingTop: "64px", paddingBottom: "80px", position: "relative" }}>
            <div className="cs-two-col">
              <div style={{ maxWidth: "720px" }}>
                {project.story.map((para, i) => (
                  <p
                    key={i}
                    style={{
                      fontSize: i === 0 ? "clamp(22px, 2.2vw, 28px)" : "17px",
                      fontWeight: i === 0 ? 500 : 400,
                      color: i === 0 ? "var(--ink)" : "var(--text-muted)",
                      lineHeight: i === 0 ? 1.4 : 1.7,
                      letterSpacing: i === 0 ? "-0.01em" : 0,
                      marginTop: 0,
                      marginBottom: i < project.story!.length - 1 ? "32px" : 0,
                    }}
                  >
                    {para}
                  </p>
                ))}
              </div>

              {/* Sticky metadata in the yellow "short version" card */}
              <div className="cs-story-meta">
                <div style={{ background: "var(--yellow)", color: "var(--ink)", borderRadius: "var(--radius-card)", padding: "28px", display: "flex", flexDirection: "column", gap: "22px" }}>
                  {[
                    { label: "Year",      value: project.year },
                    { label: "Timeframe", value: "16 days" },
                    { label: "Tools",     value: project.tools },
                    { label: "Category",  value: project.category },
                  ].map(({ label, value }) =>
                    value ? (
                      <div key={label} style={{ display: "flex", gap: "12px" }}>
                        <span aria-hidden="true" style={{ fontWeight: 700 }}>✦</span>
                        <div>
                          <div className="fs-mono" style={{ marginBottom: "4px" }}>{label}</div>
                          <div style={{ fontSize: "22px", fontWeight: 500, lineHeight: 1.2 }}>{value}</div>
                        </div>
                      </div>
                    ) : null
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── 4a. RESEARCH (01) ─────────────────────────────────────────── */}
        <div ref={researchRef} className="section-px" data-reveal style={{ ...FADE, paddingTop: "80px", paddingBottom: "80px" }}>
          <SectionHead title="Research" num="01" />

          <div className="research-grid" style={{ display: "grid", gridTemplateColumns: "55fr 45fr", gap: "48px", alignItems: "start" }}>
            <p style={{ fontSize: "17px", lineHeight: 1.75, maxWidth: "560px", margin: 0, color: "var(--text-muted)" }}>{project.research ?? ""}</p>

            {project.researchVideo ? (
              <div style={FRAME}>
                <div style={{ borderRadius: "20px", overflow: "hidden" }}>
                  <video src={project.researchVideo} autoPlay loop muted playsInline style={{ width: "100%", height: "auto", display: "block" }} />
                </div>
              </div>
            ) : project.researchImage ? (
              <div style={FRAME}>
                <div style={{ position: "relative", aspectRatio: "4 / 3", borderRadius: "20px", overflow: "hidden" }}>
                  <Image src={project.researchImage} alt={`${project.title} — research`} fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 45vw" />
                </div>
              </div>
            ) : (
              <div style={{ backgroundColor: "var(--white)", borderRadius: "var(--radius-card)", aspectRatio: "4 / 3", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span className="fs-mono" style={{ color: "var(--text-subtle)" }}>Research visuals coming soon</span>
              </div>
            )}
          </div>
        </div>

        {/* ── 4b. VISUAL EXPLORATIONS (02) ────────────────────────── */}
        <div ref={(el) => { showcaseRefs.current[0] = el; }} className="section-px" data-reveal style={{ ...FADE, paddingTop: "64px", paddingBottom: "64px" }}>
          <SectionHead title="Visual explorations" num="02" />

          <p style={{ fontSize: "17px", lineHeight: 1.75, maxWidth: "640px", marginBottom: "40px", marginTop: 0, color: "var(--text-muted)" }}>
            With a clear understanding of user needs, we moved into visual exploration — translating research insights into early interface concepts, layout structures, and interaction patterns that would define the product&apos;s look and feel.
          </p>

          {project.visualExplorationsImage ? (
            project.id === "addicto" ? (
              /* Addicto — wide filmstrip: fills box height, scrolls horizontally */
              <div style={{ ...FRAME, padding: 0, overflow: "hidden" }}>
                <div className="ve-scroll-x" style={{ aspectRatio: "16 / 9", overflowX: "auto", overflowY: "hidden", width: "100%", padding: "20px", boxSizing: "border-box" }}>
                  <Image src={project.visualExplorationsImage} alt={`${project.title} — visual explorations`} width={0} height={0} sizes="90vw" style={{ height: "100%", width: "auto", maxWidth: "none", display: "block" }} />
                </div>
              </div>
            ) : project.id === "repmirror" ? (
              /* RepMirror — 16:9 screens strip: flush fill */
              <div style={{ ...FRAME, background: "#191919" }}>
                <div style={{ borderRadius: "20px", overflow: "hidden" }}>
                  <Image src={project.visualExplorationsImage} alt={`${project.title} — visual explorations`} width={0} height={0} sizes="90vw" style={{ width: "100%", height: "auto", display: "block" }} />
                </div>
              </div>
            ) : (
              /* Scrollable treatment */
              <div style={{ ...FRAME, padding: 0, overflow: "hidden" }}>
                <div className="ve-scroll" style={{ aspectRatio: "16 / 9", overflowY: "auto", overflowX: "hidden", width: "100%", padding: "20px", boxSizing: "border-box" }}>
                  <Image src={project.visualExplorationsImage} alt={`${project.title} — visual explorations`} width={0} height={0} sizes="(max-width: 768px) 100vw, 90vw" style={{ width: "100%", height: "auto", display: "block", borderRadius: "12px" }} />
                </div>
              </div>
            )
          ) : (
            <div style={FRAME}>
              <div style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "20px", overflow: "hidden", width: "100%" }}>
                <Image src={showcaseList[1].src} alt={`${project.title} — screen 2`} fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 90vw" />
              </div>
            </div>
          )}

          <div className="cs-caption fs-mono">
            <span style={{ color: "var(--red-deep)", whiteSpace: "nowrap" }}>FIG. 02</span>
            <span>{showcaseList[1].caption}</span>
          </div>
        </div>

        {/* ── 4c. DESIGN SYSTEM / MORE FLOWS (03) ─────────────────── */}
        {(() => {
          const isDesignSystem = !!project.processImages;
          const label = isDesignSystem ? "Design system" : "More flows";
          const paragraph = isDesignSystem
            ? "A cohesive design system was established to ensure consistency across every screen — covering typography scales, color tokens, spacing rules, and reusable component patterns."
            : "A selection of additional screens showcasing the depth of the product experience — from edge cases to secondary flows that round out the full user journey.";
          const placeholderText = isDesignSystem ? "Design system screens coming soon" : "Additional screens coming soon";
          const cardA = project.processImages?.[0];
          const cardB = project.processImages?.[1];

          return (
            <div ref={(el) => { showcaseRefs.current[1] = el; }} className="section-px" data-reveal style={{ ...FADE, paddingTop: "64px", paddingBottom: "80px" }}>
              <SectionHead title={label} num="03" />

              <p style={{ fontSize: "17px", lineHeight: 1.75, maxWidth: "640px", marginBottom: "40px", marginTop: 0, color: "var(--text-muted)" }}>{paragraph}</p>

              <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
                {([
                  { card: cardA, scrollSrc: project.moreFlowsImage1 },
                  { card: cardB, scrollSrc: project.moreFlowsImage2 },
                ] as { card: typeof cardA; scrollSrc: string | undefined }[]).map(({ card, scrollSrc }, ci) => (
                  <div
                    key={ci}
                    className="ds-card"
                    style={{
                      flex: "1 1 calc(50% - 12px)",
                      minWidth: "280px",
                      borderRadius: "var(--radius-card)",
                      overflow: "hidden",
                      position: "relative",
                      backgroundColor: "var(--white)",
                      boxShadow: "var(--shadow-panel)",
                      display: scrollSrc || card ? "block" : "flex",
                      alignItems: scrollSrc || card ? undefined : "center",
                      justifyContent: scrollSrc || card ? undefined : "center",
                    }}
                  >
                    {scrollSrc ? (
                      <div
                        className="ve-scroll"
                        style={project.id === "addicto" || project.id === "repmirror"
                          ? { width: "100%", height: "100%", overflow: "hidden", padding: "0", boxSizing: "border-box" }
                          : ci === 0
                          ? { width: "100%", height: "100%", overflow: "hidden", padding: "0", boxSizing: "border-box" }
                          : project.id === "dexcimal"
                            ? { width: "100%", height: "100%", overflow: "hidden", padding: "0", boxSizing: "border-box" }
                            : { width: "100%", height: "100%", overflowY: "auto", overflowX: "hidden", padding: "20px", boxSizing: "border-box" }}
                      >
                        <Image
                          src={scrollSrc}
                          alt={`${project.title} — ${label} ${ci + 1}`}
                          width={0}
                          height={0}
                          sizes="(max-width: 768px) 100vw, 45vw"
                          style={project.id === "addicto" || project.id === "repmirror"
                            ? { width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }
                            : ci === 0
                            ? { width: "100%", height: "100%", objectFit: "cover", objectPosition: project.id === "dexcimal" ? "center" : "center 100%", display: "block" }
                            : project.id === "dexcimal"
                              ? { width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }
                              : { width: "100%", height: "auto", display: "block" }}
                        />
                      </div>
                    ) : card ? (
                      <Image src={card.src} alt={`${project.title} — ${label} ${ci + 1}`} fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 45vw" />
                    ) : (
                      <span className="fs-mono" style={{ color: "var(--text-subtle)" }}>{placeholderText}</span>
                    )}
                  </div>
                ))}
              </div>

              <div className="cs-caption fs-mono">
                <span style={{ color: "var(--red-deep)", whiteSpace: "nowrap" }}>FIG. 03</span>
                <span>
                  {isDesignSystem
                    ? "A snapshot of the component library, typography scale, and color tokens used across the product."
                    : "Additional screens highlighting the depth and consistency of the full product experience."}
                </span>
              </div>
            </div>
          );
        })()}

        {/* ── 5. OUTCOME (04) — ink band ───────────────────────────────────────── */}
        {project.outcome && (
          <section className="on-dark" style={{ backgroundColor: "var(--ink)", color: "var(--cream)" }}>
            <div ref={outcomeRef} className="section-px" data-reveal style={{ ...FADE, paddingTop: "110px", paddingBottom: "110px", display: "flex", flexWrap: "wrap", gap: "32px 72px", alignItems: "flex-end", justifyContent: "space-between" }}>
              <div style={{ flex: "1 1 520px", minWidth: 0 }}>
                <span className="fs-mono" style={{ fontSize: "13px", color: "var(--red-soft)" }}>04</span>
                <h2 className="fs-display" style={{ fontSize: "clamp(52px, 8vw, 120px)", margin: "16px 0 0" }}>
                  OUTCOME &amp; <span style={{ color: "var(--lime)" }}>LEARNINGS</span>
                </h2>
              </div>
              <p style={{ flex: "1 1 380px", fontSize: "clamp(20px, 2vw, 24px)", lineHeight: 1.45, maxWidth: "560px", margin: 0, color: "var(--cream)" }}>
                {project.outcome}
              </p>
            </div>
          </section>
        )}

        {/* ── 6. MORE PROJECTS ─────────────────────────────────────── */}
        <div ref={moreRef} className="section-px" data-reveal style={{ ...FADE, paddingTop: "110px", paddingBottom: "120px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", marginBottom: "40px" }}>
            <h2 className="fs-display" style={{ fontSize: "clamp(60px, 10vw, 156px)", lineHeight: 0.85, letterSpacing: "-0.02em", margin: 0 }}>MORE PROJECTS</h2>
            <span className="fs-mono" style={{ fontSize: "13px" }}>[{String(otherProjects.length).padStart(2, "0")} MORE]</span>
          </div>

          <div style={{ borderTop: "1.5px solid var(--ink)" }}>
            {otherProjects.map((p, i) => {
              const isHovered = hoveredRow === i;
              return (
                <Link
                  key={p.id}
                  href={`/work/${p.id}`}
                  className="more-row"
                  style={{ borderBottom: "1.5px solid var(--ink)" }}
                  onMouseEnter={() => setHoveredRow(i)}
                  onMouseLeave={() => setHoveredRow(null)}
                  onFocus={() => setHoveredRow(i)}
                  onBlur={() => setHoveredRow(null)}
                >
                  {/* Hover-reveal tilted floating card */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: "50%",
                      top: "50%",
                      background: "var(--white)",
                      border: "2.5px solid var(--ink)",
                      padding: "8px",
                      borderRadius: "var(--radius-card-sm)",
                      boxShadow: "var(--shadow-float)",
                      opacity: isHovered ? 1 : 0,
                      pointerEvents: "none",
                      transform: `translateX(-50%) translateY(-50%) rotate(-6deg) scale(${isHovered ? 1 : 0.9})`,
                      transition: "opacity 0.2s ease, transform 0.2s ease",
                      zIndex: 20,
                    }}
                  >
                    <div style={{ width: "180px", height: "112px", position: "relative", overflow: "hidden", borderRadius: "12px" }}>
                      <Image src={p.heroImage} alt="" fill style={{ objectFit: "cover" }} sizes="180px" />
                    </div>
                  </div>

                  <div className="fs-display more-row-name">{p.title}</div>
                  <div className="more-row-desc">{p.description}</div>
                  <span className="more-row-arrow" aria-hidden="true">→</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* ── 7. CLOSING CTA ───────────────────────────────────────── */}
        <CTA
          lines={[["Got", "a", "project"], ["in", "mind?"]]}
          circleWord="mind?"
          description="Let's talk about what you're building. I'd love to be a part of it."
        />
      </main>

      <Footer />
    </>
  );
}
