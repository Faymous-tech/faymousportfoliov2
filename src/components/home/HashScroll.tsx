"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* Arriving at /#about (e.g. from a case study), the browser jumps before the pinned
   project slider has added its scroll length. Re-aim once layout has settled. */
export default function HashScroll() {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || hash === "#top") return;
    const go = () => {
      ScrollTrigger.refresh();
      const el = document.querySelector(hash);
      if (!el) return;
      const y = el.getBoundingClientRect().top + window.scrollY;
      const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
      if (lenis) lenis.scrollTo(y, { immediate: true }); else window.scrollTo(0, y);
    };
    const t1 = setTimeout(go, 150), t2 = setTimeout(go, 700);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  return null;
}
