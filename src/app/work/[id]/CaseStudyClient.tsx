"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Nav from "@/components/ui/Nav";
import Footer from "@/components/ui/Footer";
import LetsTalk from "@/components/home/LetsTalk";
import PixelNumber from "@/components/ui/PixelNumber";
import { projects } from "@/lib/projects";
import { projectTheme, pad2 } from "@/lib/theme";

gsap.registerPlugin(ScrollTrigger);

const FRAME: React.CSSProperties = { background: "var(--surface)", borderRadius: "var(--radius)", padding: 10, border: "1px solid var(--line)" };

function Head({ num, title }: { num: string; title: string }) {
  return (
    <div data-reveal style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "8px 16px", borderTop: "1px solid var(--line)", paddingTop: 24, marginBottom: 40 }}>
      <h2 className="display" style={{ fontSize: "clamp(25px, 7.6vw, 84px)", margin: 0, minWidth: 0 }}>{title}</h2>
      <span className="mono" style={{ color: "var(--lime)" }}>({num})</span>
    </div>
  );
}

/* Urbane-style list: a tilted preview follows the cursor over the rows. */
function MoreProjects({ current }: { current: string }) {
  const list = useRef<HTMLDivElement>(null);
  const prev = useRef<HTMLDivElement>(null);
  const others = projects.filter((p) => p.id !== current);

  useEffect(() => {
    const l = list.current!, pv = prev.current!;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const xTo = gsap.quickTo(pv, "x", { duration: 0.6, ease: "power3" });
    const yTo = gsap.quickTo(pv, "y", { duration: 0.6, ease: "power3" });
    const rTo = gsap.quickTo(pv, "rotation", { duration: 0.6, ease: "power3" });
    let lx = 0;
    const move = (e: PointerEvent) => {
      const r = l.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      xTo(x - 160); yTo(y - 110); rTo(gsap.utils.clamp(-14, 14, (e.clientX - lx) * 0.6)); lx = e.clientX;
      const row = (e.target as HTMLElement).closest<HTMLElement>("[data-row]");
      pv.querySelectorAll<HTMLElement>("[data-img]").forEach((img) => { img.style.opacity = img.dataset.img === row?.dataset.row ? "1" : "0"; });
      gsap.to(pv, { scale: row ? 1 : 0.6, opacity: row ? 1 : 0, duration: 0.35, overwrite: "auto" });
    };
    const leave = () => gsap.to(pv, { scale: 0.6, opacity: 0, duration: 0.3 });
    l.addEventListener("pointermove", move); l.addEventListener("pointerleave", leave);
    return () => { l.removeEventListener("pointermove", move); l.removeEventListener("pointerleave", leave); };
  }, []);

  return (
    <div ref={list} style={{ position: "relative", borderTop: "1px solid var(--line)" }}>
      <style>{`
        .mp-row { display: grid; grid-template-columns: 60px 1fr auto; align-items: center; gap: 20px; padding: 26px 0; border-bottom: 1px solid var(--line); color: var(--text); text-decoration: none; transition: color .3s ease, padding .5s var(--ease-out); }
        .mp-row:hover { color: var(--lime); padding-left: 12px; }
        .mp-name { font-size: clamp(24px, 4.4vw, 72px); min-width: 0; }
        @media (max-width: 767px) { .mp-row { grid-template-columns: 32px minmax(0, 1fr); gap: 12px; } .mp-cat { display: none; } .mp-name { font-size: clamp(22px, 7.6vw, 40px); } }
      `}</style>
      {others.map((p) => (
        <Link key={p.id} href={`/work/${p.id}`} className="mp-row" data-row={p.id}>
          <span className="mono" style={{ color: "var(--muted)" }}>{pad2(projects.indexOf(p) + 1)}</span>
          <span className="display mp-name">{p.title}</span>
          <span className="mono mp-cat" style={{ color: "var(--muted)", textAlign: "right" }}>{p.category}</span>
        </Link>
      ))}
      <div ref={prev} aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, width: 320, height: 220, borderRadius: 18, overflow: "hidden", pointerEvents: "none", opacity: 0, zIndex: 5, boxShadow: "0 30px 60px -20px rgba(0,0,0,.6)" }}>
        {others.map((p) => (
          <div key={p.id} data-img={p.id} style={{ position: "absolute", inset: 0, opacity: 0, transition: "opacity .25s ease" }}>
            <Image src={p.heroImage} alt="" fill sizes="320px" style={{ objectFit: "cover" }} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* Project spec sheet: a "file card" in the project's colour with dot-matrix year,
   oversized timeframe and chip rows, instead of a plain label/value list. */
function SpecSheet({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const t = projectTheme(project.id);
  const [num, unit] = project.duration ? [project.duration.split(" ")[0], project.duration.split(" ").slice(1).join(" ")] : ["", ""];
  const tools = (project.tools ?? "").split(",").map((x) => x.trim()).filter(Boolean);
  const cats = project.category.split("·").map((x) => x.trim());
  const code = project.title.toUpperCase().split("").map((c) => c.charCodeAt(0));
  const chip = (label: string) => (
    <span key={label} className="mono" style={{ fontSize: 11, padding: "6px 10px", borderRadius: 99, border: "1px solid var(--line-strong)", color: "var(--text)", whiteSpace: "nowrap" }}>{label}</span>
  );
  const cell: React.CSSProperties = { padding: "18px 20px", display: "flex", flexDirection: "column", gap: 10, minWidth: 0 };
  return (
    <div className="spec" style={{ ["--pc" as string]: t.bg }}>
      <style>{`
        .spec { position: relative; border-radius: var(--radius); overflow: hidden; border: 1px solid var(--line); background: radial-gradient(120% 70% at 100% 100%, color-mix(in srgb, var(--pc) 18%, transparent), transparent 60%), var(--surface); }
        .spec-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
        .spec-grid > div { border-top: 1px solid var(--line); }
        .spec-grid > .bl { border-right: 1px solid var(--line); }
        @media (max-width: 520px) { .spec-grid { grid-template-columns: minmax(0, 1fr); } .spec-grid > .bl { border-right: 0; } }
        .spec-plus { position: absolute; font: 400 14px var(--font-mono); color: var(--subtle); }
        .spec-title { font-size: clamp(26px, 2.6vw, 40px); min-width: 0; overflow-wrap: anywhere; }
        @media (max-width: 420px) { .spec-code { display: none; } .spec-title { font-size: clamp(22px, 7.4vw, 30px); } }
      `}</style>

      {/* header band in the project colour */}
      <div style={{ background: t.bg, color: t.text, padding: "18px 20px 20px", position: "relative" }}>
        <div className="mono" style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
          <span>Project file</span><span>{pad2(index + 1)} / {pad2(projects.length)}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, marginTop: 26 }}>
          <span className="display spec-title">{project.title}</span>
          {/* dot-matrix "barcode" generated from the project name */}
          <svg className="spec-code" width="92" height="26" viewBox="0 0 92 26" aria-hidden="true" style={{ flex: "none" }}>
            {Array.from({ length: 23 }).flatMap((_, x) =>
              Array.from({ length: 6 }).map((__, y) => ((code[x % code.length] >> y) & 1 ? <rect key={`${x}-${y}`} x={x * 4} y={y * 4 + 1} width="3" height="3" fill="currentColor" opacity={0.85} /> : null))
            )}
          </svg>
        </div>
      </div>

      <div className="spec-grid">
        <div className={project.duration ? "bl" : undefined} style={project.duration ? cell : { ...cell, gridColumn: "1 / -1" }}>
          <span className="mono" style={{ color: "var(--muted)" }}>Year</span>
          <span style={{ color: t.bg }}><PixelNumber value={project.year} cell={6} gap={1.5} /></span>
        </div>
        {project.duration && (
          <div style={cell}>
            <span className="mono" style={{ color: "var(--muted)" }}>Timeframe</span>
            <span style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
              <span className="display" style={{ fontSize: 50, lineHeight: 0.8 }}>{num}</span>
              <span className="mono" style={{ color: "var(--text)" }}>{unit}</span>
            </span>
            {project.durationNote && <span className="mono" style={{ color: "var(--muted)", fontSize: 11 }}>{project.durationNote}</span>}
          </div>
        )}
        <div style={{ ...cell, gridColumn: "1 / -1", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <span className="mono" style={{ color: "var(--muted)" }}>Role</span>
          <span style={{ fontSize: 18, fontWeight: 500, letterSpacing: "-0.01em" }}>{project.role ?? "UI/UX Designer"}</span>
        </div>
        <div className="bl" style={cell}>
          <span className="mono" style={{ color: "var(--muted)" }}>Tools</span>
          <span style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{tools.map(chip)}</span>
        </div>
        <div style={cell}>
          <span className="mono" style={{ color: "var(--muted)" }}>Category</span>
          <span style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{cats.map(chip)}</span>
        </div>
      </div>

      <div className="mono" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "14px 20px", borderTop: "1px solid var(--line)", color: "var(--subtle)" }}>
        <span>FA—{pad2(index + 1)}—{project.year}</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><span style={{ width: 8, height: 8, background: t.bg, borderRadius: 2 }} /> Case study</span>
      </div>
      <span className="spec-plus" style={{ right: 10, bottom: 46 }} aria-hidden="true">+</span>
    </div>
  );
}

export default function CaseStudyPage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : (params.id ?? "");
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".cs-title > span", { yPercent: 110 }, { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.08, delay: 0.1 });
      gsap.fromTo(".cs-hero-img", { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.4, ease: "power2.out", delay: 0.25 });
      gsap.to(".cs-water", { xPercent: -12, ease: "none", scrollTrigger: { trigger: ".cs-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".cs-hero-img", { yPercent: -8, ease: "none", scrollTrigger: { trigger: ".cs-hero", start: "top top", end: "bottom top", scrub: true } });
      // Scroll-in reveals, tuned to be easy on the eyes:
      // - movement and brightness run on separate curves: the glide is long and decelerating,
      //   the fade is gradual (no fast ramp to full white)
      // - framed images wipe open from the bottom instead of fading
      // - each element animates once; nothing is re-hidden when scrolling back up
      const els = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      const isMedia = (el: HTMLElement) => !!el.querySelector("img, video") && el.offsetHeight > 160;
      els.forEach((el) => {
        if (isMedia(el)) gsap.set(el, { clipPath: "inset(18% 0% 0% 0% round 28px)", y: 70, opacity: 0.001 });
        else gsap.set(el, { y: 56, opacity: 0 });
      });
      ScrollTrigger.batch(els, {
        start: "top 86%",
        once: true,
        interval: 0.12,
        onEnter: (batch) => {
          batch.forEach((el, i) => {
            const delay = i * 0.12;
            const media = isMedia(el as HTMLElement);
            gsap.to(el, { y: 0, duration: 1.6, ease: "power3.out", delay, overwrite: "auto" });
            gsap.to(el, { opacity: 1, duration: media ? 0.9 : 1.4, ease: "sine.inOut", delay });
            if (media) gsap.to(el, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.5, ease: "power3.out", delay });
          });
        },
      });
    }, root);
    return () => ctx.revert();
  }, [id]);

  if (!project) {
    return (
      <>
        <Nav />
        <main className="px" style={{ padding: "200px var(--px)", minHeight: "100vh" }}>
          <p style={{ color: "var(--muted)" }}>Project not found.</p>
        </main>
        <Footer />
      </>
    );
  }

  const t = projectTheme(project.id);
  const showcaseList =
    project.showcaseImages && project.showcaseImages.length > 0
      ? project.showcaseImages
      : [0, 1, 2].map(() => ({ src: project.heroImage, caption: `Selected screen from the ${project.title} experience.` }));
  const isDesignSystem = !!project.processImages;
  const flowsLabel = isDesignSystem ? "Design system" : "More flows";

  return (
    <div ref={root}>
      <style>{`
        .cs-hero { position: relative; overflow: hidden; padding-top: 104px; padding-bottom: 64px; }
        .cs-water { position: absolute; left: 0; top: 46%; transform: translateY(-50%); white-space: nowrap; font-size: 26vw; line-height: .8; opacity: .16; pointer-events: none; }
        .cs-title { font-size: clamp(28px, 8.8vw, 160px); margin: 0; overflow-wrap: anywhere; }
        .cs-two { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 40px 64px; }
        .cs-story { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 48px 72px; align-items: start; }
        .cs-meta { position: sticky; top: 100px; }
        .cs-research { display: grid; grid-template-columns: 55fr 45fr; gap: 48px; align-items: start; }
        .ds-card { height: 700px; }
        .ve-scroll, .ve-scroll-x { overscroll-behavior: contain; }
        .ve-scroll { scrollbar-width: thin; scrollbar-color: rgba(236,241,234,.25) transparent; }
        .ve-scroll-x { scrollbar-width: thin; scrollbar-color: rgba(236,241,234,.25) transparent; }
        .cs-cap { display: flex; gap: 14px; margin-top: 16px; color: var(--muted); }
        .cs-sec { padding-top: clamp(72px, 12vh, 128px); }
        @media (max-width: 860px) {
          .cs-two, .cs-story, .cs-research { grid-template-columns: minmax(0, 1fr); }
          .cs-meta { position: static; }
          .ds-card { height: 320px; }
          .cs-water { font-size: 40vw; top: 30%; }
        }
      `}</style>

      <Nav />

      <main>
        {/* ── Project slide: full-bleed colour, watermark name, framed hero image ── */}
        <section className="cs-hero" style={{ background: t.bg, color: t.text }}>
          <div aria-hidden="true" className="display cs-water">{project.title} {project.title}</div>
          <div className="px" style={{ position: "relative", zIndex: 1 }}>
            <div className="mono" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
              <Link href="/#work" className="u-link" style={{ color: t.text }}>← Back to work</Link>
              <span style={{ minWidth: 0, overflowWrap: "anywhere" }}>{pad2(index + 1)} / {pad2(projects.length)} · {project.category} · {project.year}</span>
            </div>
            <h1 className="display cs-title" style={{ marginTop: 48 }}>
              <span className="mask"><span>{project.title}</span></span>
            </h1>
            <p style={{ fontSize: "clamp(20px, 2.2vw, 32px)", lineHeight: 1.25, letterSpacing: "-0.02em", maxWidth: 860, margin: "24px 0 0", color: t.text }}>{project.description}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 24 }}>
              {project.tags.map((tag) => <span key={tag} className="mono" style={{ fontSize: 11, border: `1px solid ${t.chip}`, borderRadius: 99, padding: "6px 11px" }}>{tag}</span>)}
            </div>
            <div className="cs-hero-img" style={{ marginTop: 48, borderRadius: "var(--radius)", overflow: "hidden", position: "relative", aspectRatio: "16 / 9", boxShadow: "0 40px 80px -30px rgba(0,0,0,.55)" }}>
              <Image src={project.heroImage} alt={project.title} fill priority style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 92vw" />
            </div>
          </div>
        </section>

        <div className="px">
          {/* ── Problem / Solution ── */}
          {(project.problem || project.solution) && (
            <section className="cs-sec cs-two">
              {project.problem && (
                <div data-reveal>
                  <span className="mono" style={{ color: "var(--lime)" }}>Problem</span>
                  <p style={{ fontSize: "clamp(22px, 2.2vw, 32px)", lineHeight: 1.3, letterSpacing: "-0.02em", margin: "18px 0 0" }}>{project.problem}</p>
                </div>
              )}
              {project.solution && (
                <div data-reveal>
                  <span className="mono" style={{ color: "var(--lime)" }}>Solution</span>
                  <p style={{ fontSize: "clamp(22px, 2.2vw, 32px)", lineHeight: 1.3, letterSpacing: "-0.02em", margin: "18px 0 0" }}>{project.solution}</p>
                </div>
              )}
            </section>
          )}

          {/* ── Story + sticky meta ── */}
          {project.story && project.story.length > 0 && (
            <section className="cs-sec cs-story">
              <div>
                {project.story.map((para, i) => (
                  <p key={i} data-reveal style={{ fontSize: i === 0 ? "clamp(20px, 1.8vw, 26px)" : 17, lineHeight: i === 0 ? 1.45 : 1.7, color: i === 0 ? "var(--text)" : "var(--muted)", margin: `0 0 ${i < project.story!.length - 1 ? 28 : 0}px` }}>{para}</p>
                ))}
              </div>
              <div className="cs-meta" data-reveal>
                <SpecSheet project={project} index={index} />
              </div>
            </section>
          )}

          {/* ── 01 Research ── */}
          <section className="cs-sec">
            <Head num="01" title="Research" />
            <div className="cs-research">
              <p data-reveal style={{ fontSize: 17, lineHeight: 1.75, color: "var(--muted)", margin: 0, maxWidth: 560 }}>{project.research ?? ""}</p>
              <div data-reveal>
                {project.researchVideo ? (
                  <div style={FRAME}><div style={{ borderRadius: 20, overflow: "hidden" }}><video src={project.researchVideo} autoPlay loop muted playsInline style={{ width: "100%", height: "auto", display: "block" }} /></div></div>
                ) : project.researchImage ? (
                  <div style={FRAME}><div style={{ position: "relative", aspectRatio: "4 / 3", borderRadius: 20, overflow: "hidden" }}><Image src={project.researchImage} alt={`${project.title} — research`} fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 45vw" /></div></div>
                ) : (
                  <div style={{ ...FRAME, aspectRatio: "4 / 3", display: "grid", placeItems: "center" }}><span className="mono" style={{ color: "var(--muted)" }}>Research visuals coming soon</span></div>
                )}
              </div>
            </div>
          </section>

          {/* ── 02 Visual explorations ── */}
          <section className="cs-sec">
            <Head num="02" title="Visual explorations" />
            <p data-reveal style={{ fontSize: 17, lineHeight: 1.75, color: "var(--muted)", maxWidth: 640, margin: "0 0 40px" }}>
              With a clear understanding of user needs, we moved into visual exploration — translating research insights into early interface concepts, layout structures, and interaction patterns that would define the product&apos;s look and feel.
            </p>
            <div data-reveal>
              {project.visualExplorationsImage ? (
                project.id === "addicto" ? (
                  <div style={{ ...FRAME, padding: 0, overflow: "hidden" }}>
                    <div className="ve-scroll-x" data-lenis-prevent style={{ aspectRatio: "16 / 9", overflowX: "auto", overflowY: "hidden", width: "100%", padding: 20, boxSizing: "border-box" }}>
                      <Image src={project.visualExplorationsImage} alt={`${project.title} — visual explorations`} width={0} height={0} sizes="90vw" style={{ height: "100%", width: "auto", maxWidth: "none", display: "block" }} />
                    </div>
                  </div>
                ) : project.id === "repmirror" ? (
                  <div style={FRAME}><div style={{ borderRadius: 20, overflow: "hidden" }}><Image src={project.visualExplorationsImage} alt={`${project.title} — visual explorations`} width={0} height={0} sizes="90vw" style={{ width: "100%", height: "auto", display: "block" }} /></div></div>
                ) : (
                  <div style={{ ...FRAME, padding: 0, overflow: "hidden" }}>
                    <div className="ve-scroll" data-lenis-prevent style={{ aspectRatio: "16 / 9", overflowY: "auto", overflowX: "hidden", width: "100%", padding: 20, boxSizing: "border-box" }}>
                      <Image src={project.visualExplorationsImage} alt={`${project.title} — visual explorations`} width={0} height={0} sizes="(max-width: 768px) 100vw, 90vw" style={{ width: "100%", height: "auto", display: "block", borderRadius: 12 }} />
                    </div>
                  </div>
                )
              ) : (
                <div style={FRAME}><div style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: 20, overflow: "hidden" }}><Image src={showcaseList[1].src} alt={`${project.title} — screen 2`} fill style={{ objectFit: "cover" }} sizes="90vw" /></div></div>
              )}
              <div className="cs-cap mono"><span style={{ color: "var(--lime)", whiteSpace: "nowrap" }}>Fig. 02</span><span>{showcaseList[1].caption}</span></div>
            </div>
          </section>

          {/* ── 03 More flows / Design system ── */}
          <section className="cs-sec">
            <Head num="03" title={flowsLabel} />
            <p data-reveal style={{ fontSize: 17, lineHeight: 1.75, color: "var(--muted)", maxWidth: 640, margin: "0 0 40px" }}>
              {isDesignSystem
                ? "A cohesive design system was established to ensure consistency across every screen — covering typography scales, color tokens, spacing rules, and reusable component patterns."
                : "A selection of additional screens showcasing the depth of the product experience — from edge cases to secondary flows that round out the full user journey."}
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              {([
                { card: project.processImages?.[0], scrollSrc: project.moreFlowsImage1 },
                { card: project.processImages?.[1], scrollSrc: project.moreFlowsImage2 },
              ]).map(({ card, scrollSrc }, ci) => (
                <div key={ci} data-reveal className="ds-card" style={{ flex: "1 1 calc(50% - 8px)", minWidth: 280, borderRadius: "var(--radius)", overflow: "hidden", position: "relative", background: "var(--surface)", border: "1px solid var(--line)", display: scrollSrc || card ? "block" : "grid", placeItems: "center" }}>
                  {scrollSrc ? (
                    <div className="ve-scroll" data-lenis-prevent={project.id === "addicto" || project.id === "repmirror" || ci === 0 || project.id === "dexcimal" ? undefined : true} style={project.id === "addicto" || project.id === "repmirror" || ci === 0 || project.id === "dexcimal"
                      ? { width: "100%", height: "100%", overflow: "hidden" }
                      : { width: "100%", height: "100%", overflowY: "auto", overflowX: "hidden", padding: 20, boxSizing: "border-box" }}>
                      <Image
                        src={scrollSrc} alt={`${project.title} — ${flowsLabel} ${ci + 1}`} width={0} height={0} sizes="(max-width: 768px) 100vw, 45vw"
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
                    <Image src={card.src} alt={`${project.title} — ${flowsLabel} ${ci + 1}`} fill style={{ objectFit: "cover" }} sizes="45vw" />
                  ) : (
                    <span className="mono" style={{ color: "var(--muted)" }}>{isDesignSystem ? "Design system screens coming soon" : "Additional screens coming soon"}</span>
                  )}
                </div>
              ))}
            </div>
            <div className="cs-cap mono" data-reveal>
              <span style={{ color: "var(--lime)", whiteSpace: "nowrap" }}>Fig. 03</span>
              <span>{isDesignSystem ? "A snapshot of the component library, typography scale, and color tokens used across the product." : "Additional screens highlighting the depth and consistency of the full product experience."}</span>
            </div>
          </section>

          {/* ── 04 Outcome & Learnings ── */}
          {project.outcome && (
            <section className="cs-sec">
              <div data-reveal style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--radius)", padding: "clamp(28px, 5vw, 64px)", display: "grid", gap: 40 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 24, flexWrap: "wrap" }}>
                  <div style={{ color: "var(--lime)" }}><PixelNumber value="04" cell={9} gap={2} /></div>
                  <h2 className="display" style={{ fontSize: "clamp(24px, 7vw, 72px)", margin: 0, textAlign: "right" }}>Outcome &amp;<br />learnings</h2>
                </div>
                <p style={{ fontSize: "clamp(24px, 2.8vw, 42px)", lineHeight: 1.2, letterSpacing: "-0.03em", fontWeight: 500, margin: 0, maxWidth: 1000 }}>{project.outcome}</p>
              </div>
            </section>
          )}

          {/* ── More projects ── */}
          <section className="cs-sec" style={{ paddingBottom: "clamp(72px, 12vh, 128px)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 32 }} data-reveal>
              <h2 className="display" style={{ fontSize: "clamp(25px, 7.6vw, 84px)", margin: 0 }}>More projects</h2>
              <span className="mono" style={{ color: "var(--muted)" }}>[{pad2(projects.length - 1)}]</span>
            </div>
            <MoreProjects current={project.id} />
          </section>
        </div>

        <LetsTalk
          lines={["Got a project", "in mind?"]}
          description="Let's talk about what you're building. I'd love to be a part of it."
          label="Contact"
        />
      </main>
      <Footer />
    </div>
  );
}
