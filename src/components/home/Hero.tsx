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
      if (reduce) { gsap.set("[data-in]", { clearProps: "all", opacity: 1 }); return; }

      const intro = gsap.timeline({ paused: true });
      intro
        .fromTo(".h-field", { opacity: 0 }, { opacity: 1, duration: 1.6, ease: "power2.out" }, 0)
        .fromTo(".h-word > span", { yPercent: 110 }, { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.08 }, 0.05)
        .fromTo(".h-cube", { scale: 0.3, opacity: 0, rotate: -25 }, { scale: 1, opacity: 1, rotate: 0, duration: 1.3, ease: "expo.out" }, 0.2)
        .fromTo(".h-aside-in", { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.12 }, 0.55)
        .fromTo(".h-wave", { rotate: 0 }, { keyframes: [{ rotate: 14, duration: 0.14 }, { rotate: -10, duration: 0.14 }, { rotate: 12, duration: 0.14 }, { rotate: -6, duration: 0.14 }, { rotate: 0, duration: 0.2 }], ease: "sine.inOut" }, 1.25)
        .fromTo(".h-line > span", { yPercent: 110 }, { yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.07 }, 0.45)
        .fromTo(".h-fade", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.06 }, 0.7);

      const play = () => intro.play();
      if (window.__introDone) play(); else window.addEventListener(INTRO_EVENT, play, { once: true });

      // Scroll: the wordmark splits apart and the field sinks
      const st = { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 };
      gsap.to(".h-left", { xPercent: -18, ease: "none", scrollTrigger: st });
      gsap.to(".h-right", { xPercent: 18, ease: "none", scrollTrigger: st });
      gsap.to(".h-cube-wrap", { scale: 1.35, yPercent: 30, ease: "none", scrollTrigger: st });
      gsap.to(".h-bottom", { yPercent: -30, opacity: 0, ease: "none", scrollTrigger: { ...st, end: "60% top" } });
      gsap.to(".h-field", { yPercent: 18, ease: "none", scrollTrigger: st });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="top" className="hero" style={{ position: "relative", minHeight: "100svh", overflow: "hidden", background: "var(--bg)" }}>
      <style>{`
        .hero-in { position: relative; z-index: 2; min-height: 100svh; display: flex; flex-direction: column; justify-content: space-between; padding-top: 72px; padding-bottom: 32px; box-sizing: border-box; }
        .h-field { position: absolute; inset: 0 0 18% 0; z-index: 0; -webkit-mask-image: linear-gradient(to bottom, #000 55%, transparent); mask-image: linear-gradient(to bottom, #000 55%, transparent); }
        .h-shade { position: absolute; inset: 0; z-index: 1; pointer-events: none; background: radial-gradient(ellipse 60% 45% at 50% 38%, rgba(11,19,17,0.55), rgba(11,19,17,0) 70%), linear-gradient(to top, var(--bg) 8%, rgba(11,19,17,0) 45%); }
        .h-mark { flex: 1; display: flex; align-items: center; justify-content: center; gap: clamp(12px, 2vw, 32px); padding: 16vh 5vw 3vh 0; }
        .h-word { font-size: clamp(40px, 6.9vw, 124px); }
        .h-left, .h-right { display: flex; flex-direction: column; }
        .h-left, .h-right { align-items: center; }
        .h-block { background: var(--lime); color: var(--on-lime); padding: 0.06em 0.1em 0; margin: 0 -0.1em; }
        .h-aside { display: block; overflow: hidden; font-family: var(--font-sans); font-weight: 500; font-size: clamp(14px, 1.45vw, 26px); text-transform: uppercase; letter-spacing: 0.6em; padding-left: 0.6em; line-height: 1.4; color: var(--muted); margin-top: 0.9em; text-align: center; }
        .h-aside-in { display: inline-block; }
        .h-hi .h-wave { display: inline-block; transform-origin: 30% 80%; }
        .h-aside-mob { display: none; }
        .h-bottom { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 32px; align-items: end; margin-top: 16px; }
        .h-right-col { display: flex; flex-direction: column; align-items: flex-end; gap: 12px; text-align: right; }
        @media (max-width: 860px) {
          .h-mark { flex-direction: column; gap: 10px; padding: 32px 0 8px; }
          .h-word { font-size: clamp(40px, 13.4vw, 96px); }
          .h-left, .h-right { align-items: center; }
          .h-aside-desk { display: none; }
          .h-aside-mob { display: inline; }
          .h-bottom { grid-template-columns: 1fr; }
          .h-right-col { align-items: flex-start; text-align: left; }
          .h-field { inset: 0 0 34% 0; }
        }
      `}</style>

      <div className="h-field"><DotField /></div>
      <div className="h-shade" />

      <div className="hero-in px">
        {/* Wordmark: FAYMOUS [box of work] AISIDA */}
        <div className="h-mark" aria-label="Faymous Aisida says hi" role="img">
          <div className="h-left">
            <span className="mask h-word display" aria-hidden="true"><span data-in className="h-block">Faymous</span></span>
            <span className="h-aside h-says h-aside-desk" aria-hidden="true"><span className="h-aside-in">says</span></span>
          </div>
          <div className="h-cube-wrap"><div className="h-cube" data-in><Cube /></div></div>
          <div className="h-right">
            <span className="mask h-word display" aria-hidden="true"><span data-in>Aisida</span></span>
            <span className="h-aside h-hi" aria-hidden="true">
              <span className="h-aside-in"><span className="h-aside-mob">says </span><span className="h-wave">hi</span></span>
            </span>
          </div>
        </div>

        <div className="h-bottom">
          <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 760 }}>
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

          <div className="h-right-col h-fade" data-in>
            <span className="chip mono"><span className="live-dot" aria-hidden="true" /> Open to remote &amp; relocation</span>
            <span className="mono" style={{ color: "var(--muted)" }}>Based in Lagos, NG</span>
            <span className="mono" style={{ color: "var(--subtle)", marginTop: 8 }}>Scroll ↓</span>
          </div>
        </div>
      </div>
    </section>
  );
}
