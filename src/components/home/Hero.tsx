"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import DotField from "@/components/home/DotField";
import Cube from "@/components/ui/Cube";
import { INTRO_EVENT } from "@/components/home/Loader";
import { CONTACT_EMAIL } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const typed = el.querySelector<HTMLElement>(".h-typed")!;
      if (reduce) { gsap.set("[data-in]", { clearProps: "all", opacity: 1 }); typed.textContent = "Hi, I am..."; return; }

      // Typewriter: "Hi, I am" char by char, then the dots one at a time.
      const WORDS = "Hi, I am", DOTS = "...";
      const timers: ReturnType<typeof setTimeout>[] = [];
      const later = (fn: () => void, ms: number) => { timers.push(setTimeout(fn, ms)); };
      const typeIn = (done?: () => void) => {
        typed.textContent = "";
        let t = 0;
        WORDS.split("").forEach((c) => { t += 85 + Math.random() * 45; later(() => { typed.textContent += c; }, t); });
        DOTS.split("").forEach((c) => { t += 320; later(() => { typed.textContent += c; }, t); });
        later(() => done?.(), t + 150);
        return t;
      };
      const erase = (done: () => void) => {
        const n = typed.textContent?.length ?? 0;
        for (let k = 1; k <= n; k++) later(() => { typed.textContent = typed.textContent!.slice(0, -1); }, k * 45);
        later(done, n * 45 + 350);
      };
      let loop: ReturnType<typeof setInterval> | undefined;
      const startLoop = () => { loop = setInterval(() => erase(() => typeIn()), 10000); };

      const intro = gsap.timeline({ paused: true });
      intro
        .fromTo(".h-field", { opacity: 0 }, { opacity: 1, duration: 1.6, ease: "power2.out" }, 0)
        .addLabel("name", 2.2) // after "Hi, I am..." has been typed
        .fromTo(".h-word > span", { yPercent: 110 }, { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.08 }, "name")
        .fromTo(".h-cube", { scale: 0.3, opacity: 0, rotate: -25 }, { scale: 1, opacity: 1, rotate: 0, duration: 1.3, ease: "expo.out" }, "name+=0.15")
        .fromTo(".h-line > span", { yPercent: 110 }, { yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.07 }, "name+=0.35")
        .fromTo(".h-fade", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.06 }, "name+=0.6");
      gsap.set(".h-word > span", { yPercent: 110 });
      gsap.set(".h-cube", { opacity: 0 });

      const play = () => { intro.play(); later(() => typeIn(startLoop), 250); };
      if (window.__introDone) play(); else window.addEventListener(INTRO_EVENT, play, { once: true });

      // Scroll: the wordmark splits apart and the field sinks
      const st = { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 };
      gsap.to(".h-left", { xPercent: -18, ease: "none", scrollTrigger: st });
      gsap.to(".h-right", { xPercent: 18, ease: "none", scrollTrigger: st });
      gsap.to(".h-cube-wrap", { scale: 1.35, yPercent: 30, ease: "none", scrollTrigger: st });
      gsap.to(".h-bottom", { yPercent: -30, opacity: 0, ease: "none", scrollTrigger: { ...st, end: "60% top" } });
      gsap.to(".h-field", { yPercent: 18, ease: "none", scrollTrigger: st });
      gsap.to(".h-type", { opacity: 0, ease: "none", scrollTrigger: { ...st, end: "40% top" } });
      return () => { timers.forEach(clearTimeout); if (loop) clearInterval(loop); };
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="top" className="hero" style={{ position: "relative", minHeight: "100svh", overflow: "hidden", background: "var(--bg)" }}>
      <style>{`
        .hero-in { position: relative; z-index: 2; min-height: 100svh; display: flex; flex-direction: column; justify-content: space-between; padding-top: 72px; padding-bottom: 32px; box-sizing: border-box; }
        .h-field { position: absolute; inset: 0 0 18% 0; z-index: 0; -webkit-mask-image: linear-gradient(to bottom, #000 55%, transparent); mask-image: linear-gradient(to bottom, #000 55%, transparent); }
        .h-shade { position: absolute; inset: 0; z-index: 1; pointer-events: none; background: radial-gradient(ellipse 60% 45% at 50% 38%, rgba(11,19,17,0.55), rgba(11,19,17,0) 70%), linear-gradient(to top, var(--bg) 8%, rgba(11,19,17,0) 45%); }
        .h-stage { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: clamp(14px, 2.2vh, 28px); padding: 12vh 0 3vh; }
        .h-mark { display: flex; align-items: center; justify-content: center; gap: clamp(12px, 2vw, 32px); }
        .h-type { margin: 0; min-height: 1.4em; font-family: var(--font-mono); font-weight: 500; font-size: clamp(15px, 1.5vw, 26px); letter-spacing: 0.04em; color: var(--muted); white-space: pre; display: inline-flex; align-items: center; }
        .h-caret { display: inline-block; width: 0.55em; height: 1.1em; margin-left: 0.12em; background: var(--lime); animation: caret 1s steps(1) infinite; }
        @keyframes caret { 50% { opacity: 0; } }
        .h-word { font-size: clamp(40px, 6.9vw, 124px); }
        .h-left, .h-right { display: flex; flex-direction: column; }
        .h-left, .h-right { align-items: center; }
        .h-block { background: var(--lime); color: var(--on-lime); padding: 0.06em 0.1em 0; margin: 0 -0.1em; }

        .h-bottom { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 32px; align-items: end; margin-top: 16px; }
        .h-right-col { display: flex; flex-direction: column; align-items: flex-end; gap: 12px; text-align: right; }
        @media (max-width: 860px) {
          .h-mark { flex-direction: column; gap: 10px; }
          .h-stage { padding: 28px 0 8px; }
          .h-word { font-size: clamp(40px, 13.4vw, 96px); }
          .h-left, .h-right { align-items: center; }
          .h-bottom { grid-template-columns: minmax(0, 1fr); }
          .h-right-col { align-items: flex-start; text-align: left; }
          .h-field { inset: 0 0 34% 0; }
        }
      `}</style>

      <div className="h-field"><DotField /></div>
      <div className="h-shade" />

      <div className="hero-in px">
        {/* Wordmark: FAYMOUS [box of work] AISIDA */}
        <div className="h-stage" aria-label="Hi, I am Faymous Aisida" role="img">
          <p className="h-type" data-avoid aria-hidden="true"><span className="h-typed" /><span className="h-caret" /></p>
          <div className="h-mark" data-avoid>
            <div className="h-left"><span className="mask h-word display" aria-hidden="true"><span data-in className="h-block">Faymous</span></span></div>
            <div className="h-cube-wrap"><div className="h-cube" data-in><Cube /></div></div>
            <div className="h-right"><span className="mask h-word display" aria-hidden="true"><span data-in>Aisida</span></span></div>
          </div>
        </div>

        <div className="h-bottom">
          <div data-avoid style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 760 }}>
            <span className="mono h-fade" data-in style={{ color: "var(--muted)", display: "flex", alignItems: "center", gap: 10 }}>
              UI/UX Designer · <span className="live-dot" aria-hidden="true" /> Available for work
            </span>
            <h1 className="lead" style={{ margin: 0 }}>
              <span className="mask h-line"><span data-in>Designing digital</span></span>{" "}
              <span className="mask h-line"><span data-in>experiences <span style={{ color: "var(--lime)" }}>that matter.</span></span></span>
            </h1>
            <p className="h-fade" data-in style={{ margin: 0, maxWidth: 460, color: "var(--muted)", fontSize: 17 }}>
              I craft interfaces for fintech, AI, fashion, and beyond — turning complex problems into products people love.
            </p>
            <div className="h-fade" data-in style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 6 }}>
              <a href="#work" className="btn btn-lime">View my work <span className="disc" aria-hidden="true">↗</span></a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-ghost">Get in touch <span className="disc" aria-hidden="true">↗</span></a>
            </div>
          </div>

          <div className="h-right-col h-fade" data-in data-avoid>
            <span className="chip mono"><span className="live-dot" aria-hidden="true" /> Open to remote &amp; relocation</span>
            <span className="mono" style={{ color: "var(--muted)" }}>Based in Lagos, NG</span>
            <span className="mono" style={{ color: "var(--subtle)", marginTop: 8 }}>Scroll ↓</span>
          </div>
        </div>
      </div>
    </section>
  );
}
