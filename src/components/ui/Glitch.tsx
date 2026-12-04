"use client";

import { useCallback, useEffect, useRef } from "react";

/* FayStudios glitch: characters briefly scramble into glyphs in cobalt, cream, yellow
   and lime, 70ms ticks. Ported from the agency site's site.js. Visible text is
   aria-hidden by the caller; the stable label lives on the parent element. */
const GLYPHS = "#*!<>{}$%+/^@";
const COLORS = ["#2D45FF", "#F2F1ED", "#FFC41F", "#C9F45B"];
const esc = (c: string) => (c === "&" ? "&amp;" : c === "<" ? "&lt;" : c === ">" ? "&gt;" : c);

const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export function useGlitch(ticks: number) {
  const els = useRef<HTMLElement[]>([]);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const register = useCallback((el: HTMLElement | null) => {
    if (el && !els.current.includes(el)) {
      el.dataset.final = el.textContent ?? "";
      els.current.push(el);
    }
  }, []);

  const run = useCallback(() => {
    if (reduceMotion() || !els.current.length) return;
    if (timer.current) clearInterval(timer.current);
    let tick = 0;
    timer.current = setInterval(() => {
      tick++;
      els.current.forEach((el) => {
        const final = el.dataset.final ?? "";
        if (tick > ticks) { el.textContent = final; return; }
        el.innerHTML = final
          .split("")
          .map((c, j) =>
            c !== " " && Math.random() < 0.08
              ? `<span style="color:${COLORS[j % COLORS.length]}">${esc(GLYPHS[Math.floor(Math.random() * GLYPHS.length)])}</span>`
              : esc(c)
          )
          .join("");
      });
      if (tick > ticks && timer.current) clearInterval(timer.current);
    }, 70);
  }, [ticks]);

  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);

  return { register, run };
}
