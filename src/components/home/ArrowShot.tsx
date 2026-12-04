"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* The Green Arrow, after the last full stop of the bio.
   The string draws back and the bow tilts up, then it releases: the string twangs
   and the arrow flies diagonally up and across the screen until it leaves the page.
   Fires when the bio comes into view and again on hover; a fresh arrow is nocked each time. */

const STRING_REST = "M30 6 L30 30 L30 54";
const STRING_DRAWN = "M30 6 L14 30 L30 54";

export default function ArrowShot() {
  const root = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let busy = false;
    const shoot = () => {
      if (busy) return;
      busy = true;
      // distance in SVG units: fly well past the edge of the viewport (svg is ~1em wide for 60 units)
      const unit = el.getBoundingClientRect().width / 60 || 0.8;
      const dist = (Math.hypot(window.innerWidth, window.innerHeight) * 1.1) / unit;
      const tl = gsap.timeline({ onComplete: () => { busy = false; } });
      tl.set(q(".as-arrow"), { x: 0, y: 0, opacity: 1 })
        // draw: bow tilts up, string and arrow pull back together
        .to(q(".as-rig"), { rotation: -38, svgOrigin: "30 30", duration: 0.7, ease: "power2.inOut" }, 0)
        .to(q(".as-string"), { attr: { d: STRING_DRAWN }, duration: 0.7, ease: "power2.inOut" }, 0)
        .to(q(".as-arrow"), { x: -16, duration: 0.7, ease: "power2.inOut" }, 0)
        .to(q(".as-rig"), { rotation: -40, svgOrigin: "30 30", duration: 0.25, ease: "sine.inOut", yoyo: true, repeat: 1 }, 0.7) // hold, a tiny tremble
        // release
        .addLabel("loose", 1.2)
        .to(q(".as-string"), { attr: { d: STRING_REST }, duration: 0.5, ease: "elastic.out(1.2, 0.25)" }, "loose")
        .to(q(".as-arrow"), { x: dist, duration: 0.9, ease: "power2.in" }, "loose")
        .to(q(".as-arrow"), { opacity: 0, duration: 0.25 }, "loose+=0.7")
        .to(q(".as-rig"), { rotation: -18, svgOrigin: "30 30", duration: 0.8, ease: "elastic.out(1, 0.4)" }, "loose+=0.95")
        // nock a fresh arrow
        .set(q(".as-arrow"), { x: -40, opacity: 0 }, "loose+=1.4")
        .to(q(".as-arrow"), { x: 0, opacity: 1, duration: 0.5, ease: "power2.out" }, "loose+=1.45");
    };

    gsap.set(q(".as-rig"), { rotation: -18, svgOrigin: "30 30" });
    const st = ScrollTrigger.create({ trigger: el, start: "top 75%", onEnter: shoot, onEnterBack: shoot });
    el.addEventListener("mouseenter", shoot);
    el.addEventListener("click", shoot);
    return () => { st.kill(); el.removeEventListener("mouseenter", shoot); el.removeEventListener("click", shoot); };
  }, []);

  return (
    <span ref={root} aria-hidden="true" title="The Green Arrow" style={{ display: "inline-block", width: "1.5em", height: "1.5em", verticalAlign: "-0.38em", marginLeft: "0.1em", cursor: "crosshair", position: "relative", zIndex: 5 }}>
      <svg viewBox="0 0 60 60" width="100%" height="100%" style={{ overflow: "visible", display: "block" }}>
        <g className="as-rig">
          {/* bow */}
          <path d="M30 6 Q52 30 30 54" fill="none" stroke="#D3FF3E" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M30 6 l-2 -3 M30 54 l-2 3" stroke="#D3FF3E" strokeWidth="3" strokeLinecap="round" />
          {/* string */}
          <path className="as-string" d={STRING_REST} fill="none" stroke="#ECF1EA" strokeWidth="1.2" />
          {/* arrow */}
          <g className="as-arrow">
            <line x1="16" y1="30" x2="58" y2="30" stroke="#D3FF3E" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M58 30 L50 25 L52 30 L50 35 Z" fill="#D3FF3E" />
            <path d="M16 30 L10 25 M16 30 L10 35 M21 30 L15 25 M21 30 L15 35" stroke="#7CF3B9" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        </g>
      </svg>
    </span>
  );
}
