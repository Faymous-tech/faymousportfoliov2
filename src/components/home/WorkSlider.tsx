"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/lib/projects";
import { projectTheme, pad2 } from "@/lib/theme";
import { CONTACT_EMAIL } from "@/lib/site";
import Cube from "@/components/ui/Cube";

gsap.registerPlugin(ScrollTrigger);

/* Pinned horizontal card slider (after the reference's "Who is it for?" section).
   As you scroll, cards slide right-to-left; the card in focus widens, takes its project colour,
   and its image grows from a small oval into a full screenshot. Phones get a swipeable row. */

const SURFACE = "#15201D";
const TEXT = "#ECF1EA";
const N = projects.length + 1; // + closing "your project" card

export default function WorkSlider() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const track = el.querySelector<HTMLElement>(".ws-track")!;
      const cards = gsap.utils.toArray<HTMLElement>(".ws-card", el);
      const head = el.querySelector<HTMLElement>(".ws-head")!;
      const mixBg = cards.map((c) => gsap.utils.interpolate(SURFACE, c.dataset.bg!));
      const mixFg = cards.map((c) => gsap.utils.interpolate(TEXT, c.dataset.fg!));
      const GAP = 16;

      const render = (p: number) => {
        const vw = window.innerWidth;
        const W0 = vw * 0.22, W1 = Math.min(vw * 0.46, 760);
        const px = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--px")) || 40;
        const headW = Math.min(vw * 0.32, 500) + 24;
        const widths: number[] = [];
        cards.forEach((c, i) => {
          const a = Math.max(0, 1 - Math.abs(p - i));
          const e = a * a * (3 - 2 * a); // smoothstep
          const w = W0 + (W1 - W0) * e;
          widths.push(w);
          c.style.width = `${w}px`;
          c.style.backgroundColor = mixBg[i](e);
          c.style.color = mixFg[i](e);
          c.style.setProperty("--a", e.toFixed(3));
        });
        const k = Math.min(Math.floor(p), N - 1), f = p - k;
        let left = 0; for (let j = 0; j < k; j++) left += widths[j] + GAP;
        const virt = left + f * (widths[k] + GAP);
        const focus = p < 1 ? headW + (px - headW) * (p * p * (3 - 2 * p)) : px;
        track.style.transform = `translate3d(${focus - virt}px,0,0)`;
        head.style.opacity = String(Math.max(0, 1 - p * 1.4));
        head.style.transform = `translate3d(${-p * 60}px,0,0)`;
      };

      render(0);
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: () => "+=" + window.innerHeight * 0.8 * (N - 1),
        pin: true,
        scrub: 0.7,
        onUpdate: (self) => render(self.progress * (N - 1)),
        onRefresh: (self) => render(self.progress * (N - 1)),
      });
      return () => { st.kill(); track.style.transform = ""; cards.forEach((c) => { c.style.cssText = ""; }); head.style.cssText = ""; };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="work" className="ws" aria-label="Selected work">
      <style>{`
        .ws { position: relative; background: var(--bg); overflow: hidden; }
        .ws-stage { height: 100vh; position: relative; display: flex; align-items: flex-end; padding-bottom: 5vh; box-sizing: border-box; }
        .ws-head { position: absolute; left: var(--px); top: 16vh; width: min(32vw, 500px); z-index: 1; }
        .ws-title { font-size: clamp(44px, 4.4vw, 80px); margin: 18px 0 0; }
        .ws-track { display: flex; gap: 16px; align-items: flex-end; will-change: transform; position: relative; z-index: 2; }
        .ws-card { --a: 0; background: #15201D; color: #ECF1EA; position: relative; flex: none; height: 74vh; min-height: 520px; border-radius: var(--radius); overflow: hidden; text-decoration: none; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; box-sizing: border-box; border: 1px solid rgba(236,241,234,calc(0.1 * (1 - var(--a)))); }
        .ws-img { position: relative; overflow: hidden; flex: none;
          width: calc(140px + (100% - 140px) * var(--a));
          height: calc(84px + (38vh - 84px) * var(--a));
          border-radius: calc(999px - 979px * var(--a));
          filter: grayscale(calc(1 - var(--a)));
        }
        .ws-img img { transform: scale(calc(1.08 - 0.08 * var(--a))); transition: transform .8s var(--ease-out); }
        .ws-card:hover .ws-img img { transform: scale(1.06); }
        .ws-name { font-size: clamp(26px, calc(2.1vw + 1.3vw * var(--a)), 64px); margin: 0; }
        .ws-more { opacity: calc(var(--a) * var(--a)); transform: translateY(calc(16px * (1 - var(--a)))); }
        .ws-meta { opacity: calc(0.55 + 0.45 * var(--a)); }
        @media (max-width: 899px), (prefers-reduced-motion: reduce) {
          .ws-stage { height: auto; display: block; padding: 96px 0 40px; }
          .ws-head { position: static; width: auto; padding: 0 var(--px); margin-bottom: 32px; }
          .ws-track { overflow-x: auto; scroll-snap-type: x mandatory; padding: 0 var(--px) 8px; scrollbar-width: none; }
          .ws-track::-webkit-scrollbar { display: none; }
          .ws-card { --a: 1; width: min(84vw, 520px); height: auto; min-height: 560px; scroll-snap-align: start; background: var(--card-bg); color: var(--card-fg); }
          .ws-img { height: 260px; }
          .ws-name { font-size: 28px; }
        }
      `}</style>

      <div className="ws-stage">
        <div className="ws-head">
          <span className="mono" style={{ color: "var(--muted)" }}>(01) Selected work</span>
          <h2 className="display ws-title">Selected <br />work<span style={{ color: "var(--lime)" }}>.</span></h2>
          <p style={{ color: "var(--muted)", maxWidth: 360, marginTop: 24 }}>
            Case studies across AI, fintech, edtech, fashion and fitness. <span className="mono" style={{ color: "var(--text)" }}>[{pad2(projects.length)} projects]</span>
          </p>
        </div>

        <div className="ws-track">
          {projects.map((p, i) => {
            const t = projectTheme(p.id);
            return (
              <Link
                key={p.id}
                href={`/work/${p.id}`}
                className="ws-card"
                data-cursor="view"
                data-bg={t.bg}
                data-fg={t.text}
                aria-label={`${p.title} case study`}
                style={{ ["--card-bg" as string]: t.bg, ["--card-fg" as string]: t.text }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
                  <div className="ws-img">
                    <Image src={p.heroImage} alt="" fill sizes="(max-width: 900px) 84vw, 46vw" style={{ objectFit: "cover" }} />
                  </div>
                  <span className="mono ws-meta" style={{ position: "absolute", right: 24, top: 28 }}>{pad2(i + 1)}</span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <span className="mono ws-meta">{p.category} · {p.year}</span>
                  <h3 className="display ws-name">{p.title}</h3>
                  <div className="ws-more" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    <p style={{ margin: 0, fontSize: 16, lineHeight: 1.5, maxWidth: 520, opacity: 0.85 }}>{p.description}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center", justifyContent: "space-between" }}>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                        {p.tags.map((tag) => (
                          <span key={tag} className="mono" style={{ fontSize: 11, border: `1px solid ${t.chip}`, borderRadius: 99, padding: "5px 10px" }}>{tag}</span>
                        ))}
                      </div>
                      <span className="mono" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                        View case study
                        <span style={{ width: 34, height: 34, borderRadius: 99, display: "grid", placeItems: "center", background: "#0B1311", color: "#D3FF3E" }}>↗</span>
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}

          {/* Closing card: lime, "Got a project in mind?" */}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="ws-card"
            data-bg="#D3FF3E"
            data-fg="#0B1311"
            style={{ ["--card-bg" as string]: "#D3FF3E", ["--card-fg" as string]: "#0B1311" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span className="mono ws-meta">Your project</span>
              <Cube size="clamp(70px, 7vw, 110px)" />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <h3 className="display ws-name">Got a project in mind?</h3>
              <div className="ws-more" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <p style={{ margin: 0, fontSize: 16, maxWidth: 420 }}>Let&apos;s talk about what you&apos;re building. I&apos;d love to be a part of it.</p>
                <span className="btn btn-dark" style={{ alignSelf: "flex-start" }}>Get in touch <span className="disc" aria-hidden="true">↗</span></span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
