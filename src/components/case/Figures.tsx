"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Fig } from "@/lib/caseFigures";

type Lenis = { stop: () => void; start: () => void };
const lenis = () => (window as unknown as { __lenis?: Lenis }).__lenis;

export const figLabel = (n: number) => `Fig. ${String(n).padStart(2, "0")}`;

const SIZES: Record<Fig["span"], string> = {
  full: "(max-width: 700px) 100vw, 92vw",
  half: "(max-width: 700px) 100vw, 46vw",
  third: "(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 31vw",
  twothird: "(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 62vw",
  quarter: "(max-width: 700px) 50vw, (max-width: 1000px) 33vw, 23vw",
};

const CSS = `
  .fg-grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 36px 16px; }
  .fg { margin: 0; display: flex; flex-direction: column; min-width: 0; }
  .fg-full { grid-column: span 12; --cap: min(80vh, 860px); }
  .fg-half { grid-column: span 6; --cap: min(74vh, 720px); }
  .fg-third { grid-column: span 4; --cap: 600px; }
  .fg-twothird { grid-column: span 8; --cap: 600px; }
  .fg-quarter { grid-column: span 3; --cap: 520px; }
  .fg-frame { flex: 1; display: flex; flex-direction: column; position: relative; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); padding: 10px; cursor: zoom-in; transition: border-color .4s ease; }
  .fg-frame:hover, .fg-frame:focus-visible { border-color: var(--line-strong); outline: none; }
  .fg-frame:focus-visible { box-shadow: 0 0 0 2px var(--lime); }
  .fg-scroll { flex: 1; display: flex; flex-direction: column; max-height: var(--cap); overflow-y: auto; overflow-x: hidden; border-radius: 18px; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: rgba(236,241,234,.25) transparent; }
  .fg-scroll > img { display: block; width: 100%; height: auto; margin: auto 0; }
  .fg-contain { align-items: center; justify-content: center; overflow: hidden; background: rgba(236,241,234,.03); padding: 14px; }
  .fg-contain > img { width: auto; max-width: 100%; max-height: calc(var(--cap) - 28px); margin: auto; border-radius: 10px; }
  .fg-cover { position: relative; min-height: 300px; aspect-ratio: var(--ar); overflow: hidden; }
  .fg-cover > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; margin: 0; }
  .fg-strip { flex: none; height: var(--sh, 460px); max-height: none; flex-direction: row; overflow-x: auto; overflow-y: hidden; overscroll-behavior-x: contain; cursor: grab; }
  .fg-strip.drag { cursor: grabbing; user-select: none; }
  .fg-strip > img { width: auto; height: 100%; max-width: none; margin: 0; -webkit-user-drag: none; }
  .fg-zoom { position: absolute; top: 20px; right: 20px; z-index: 2; width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; background: rgba(11,19,17,.72); color: var(--text); border: 1px solid var(--line-strong); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); transition: background .3s ease, color .3s ease, transform .4s var(--ease-out); pointer-events: none; }
  .fg-frame:hover .fg-zoom { background: var(--lime); color: var(--on-lime); transform: scale(1.06); }
  .fg-hint { position: absolute; left: 20px; bottom: 20px; z-index: 2; font-size: 11px; padding: 6px 10px; border-radius: 99px; background: rgba(11,19,17,.78); color: var(--text); border: 1px solid var(--line-strong); pointer-events: none; transition: opacity .5s ease; }
  .fg .cs-cap { margin-top: 14px; }
  @media (max-width: 1000px) { .fg-third, .fg-twothird { grid-column: span 6; } .fg-quarter { grid-column: span 4; } }
  @media (max-width: 700px) {
    .fg-grid { gap: 28px 12px; }
    .fg-full, .fg-half, .fg-third, .fg-twothird { grid-column: span 12; --cap: 62vh; }
    .fg-quarter, .fg-phone { grid-column: span 6; --cap: 380px; }
    .fg-zoom { top: 16px; right: 16px; width: 34px; height: 34px; }
    .fg-hint { left: 16px; bottom: 16px; }
    .fg-strip { height: calc(var(--sh, 460px) * 0.62); }
    .fg-quarter .cs-cap, .fg-phone .cs-cap { flex-direction: column; gap: 4px; font-size: 11px; }
  }
  /* on touch screens let the page carry on scrolling once a frame reaches its end */
  @media (pointer: coarse) { .fg-scroll { overscroll-behavior: auto; } }
`;

const ZoomIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M8.5 1.5h4v4M5.5 12.5h-4v-4M12.5 1.5 8 6M1.5 12.5 6 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function Figure({ fig, n, title, onOpen }: { fig: Fig; n: number; title: string; onOpen: () => void }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const strip = fig.fit === "strip";
  const dragged = useRef(false);

  useEffect(() => {
    const el = scroller.current;
    if (!el || (fig.fit && !strip)) return;
    const check = () => setOverflow(strip ? el.scrollWidth > el.clientWidth + 4 : el.scrollHeight > el.clientHeight + 4);
    const ro = new ResizeObserver(check);
    ro.observe(el);
    const img = el.querySelector("img");
    img?.addEventListener("load", check);
    check();
    return () => { ro.disconnect(); img?.removeEventListener("load", check); };
  }, [fig.fit, strip]);

  // A tall frame keeps the wheel only while it can still scroll that way. At its top or bottom
  // the wheel goes back to Lenis, so the page carries on without moving the mouse out of the frame.
  useEffect(() => {
    const el = scroller.current;
    if (!el || fig.fit) return;
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const room = e.deltaY > 0 ? el.scrollHeight - el.clientHeight - el.scrollTop > 1 : el.scrollTop > 1;
      if (room) el.setAttribute("data-lenis-prevent", "");
      else el.removeAttribute("data-lenis-prevent");
    };
    el.addEventListener("wheel", wheel, { passive: true });
    return () => el.removeEventListener("wheel", wheel);
  }, [fig.fit]);

  // Mouse users can drag a strip sideways; a drag never opens the viewer.
  useEffect(() => {
    const el = scroller.current;
    if (!el || !strip) return;
    let x0 = 0, s0 = 0, down = false;
    const dn = (e: PointerEvent) => { if (e.pointerType !== "mouse" || e.button !== 0) return; down = true; dragged.current = false; x0 = e.clientX; s0 = el.scrollLeft; };
    const mv = (e: PointerEvent) => { if (!down) return; const dx = e.clientX - x0; if (Math.abs(dx) > 5) { dragged.current = true; el.classList.add("drag"); } if (dragged.current) el.scrollLeft = s0 - dx; };
    const up = () => { down = false; el.classList.remove("drag"); };
    el.addEventListener("pointerdown", dn);
    window.addEventListener("pointermove", mv);
    window.addEventListener("pointerup", up);
    return () => { el.removeEventListener("pointerdown", dn); window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); };
  }, [strip]);

  const mode = fig.fit === "contain" ? " fg-contain" : fig.fit === "cover" ? " fg-cover" : strip ? " fg-strip" : "";
  return (
    <figure className={`fg fg-${fig.span}${fig.fit === "contain" && fig.h / fig.w > 1.6 ? " fg-phone" : ""}`}>
      <div
        data-reveal
        className="fg-frame"
        role="button"
        tabIndex={0}
        data-cursor="view"
        aria-label={`${figLabel(n)}: ${fig.caption} Open full size`}
        onClick={() => { if (dragged.current) { dragged.current = false; return; } onOpen(); }}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpen(); } }}
      >
        <span className="fg-zoom"><ZoomIcon /></span>
        <div ref={scroller} className={`fg-scroll${mode}`} style={fig.fit === "cover" ? ({ ["--ar" as string]: `${fig.w} / ${fig.h}` } as React.CSSProperties) : fig.sh ? ({ ["--sh" as string]: `${fig.sh}px` } as React.CSSProperties) : undefined} onScroll={() => !scrolled && setScrolled(true)}>
          <Image src={fig.src} alt={`${title} — ${fig.caption}`} width={fig.w} height={fig.h} sizes={SIZES[fig.span]} quality={85} unoptimized={strip} draggable={false} />
        </div>
        {overflow && <span className="fg-hint mono" style={{ opacity: scrolled ? 0 : 1 }} aria-hidden="true">{strip ? "↔ Drag or scroll" : "↕ Scroll"}</span>}
      </div>
      <figcaption data-reveal className="cs-cap mono">
        <span style={{ color: "var(--lime)", whiteSpace: "nowrap" }}>{figLabel(n)}</span>
        <span>{fig.caption}</span>
      </figcaption>
    </figure>
  );
}

export function FigureGrid({ figs, start, title, onOpen }: { figs: Fig[]; start: number; title: string; onOpen: (i: number) => void }) {
  return (
    <div className="fg-grid">
      <style>{CSS}</style>
      {figs.map((f, i) => (
        <Figure key={f.src} fig={f} n={start + i} title={title} onOpen={() => onOpen(i)} />
      ))}
    </div>
  );
}

/* Full-screen viewer. Tall artifacts open at reading width and scroll; wide ones fit the screen.
   Esc / backdrop / ✕ close it, arrow keys and the side buttons step through every figure on the page. */
export function Lightbox({ figs, index, first, title, onClose, onNav }: {
  figs: Fig[]; index: number | null; first: number; title: string; onClose: () => void; onNav: (i: number) => void;
}) {
  const [shown, setShown] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const opener = useRef<Element | null>(null);
  const open = index !== null;

  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    lenis()?.stop();
    document.querySelector(".cursor")?.classList.remove("is-view");
    const raf = requestAnimationFrame(() => setShown(true));
    closeBtn.current?.focus({ preventScroll: true });
    return () => {
      cancelAnimationFrame(raf);
      html.style.overflow = prev;
      lenis()?.start();
      setShown(false);
      (opener.current as HTMLElement | null)?.focus?.({ preventScroll: true });
    };
  }, [open]);

  const go = useCallback((d: number) => { if (index !== null) onNav((index + d + figs.length) % figs.length); }, [index, figs.length, onNav]);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab") {
        const els = Array.from(document.querySelectorAll<HTMLElement>(".lb button"));
        const i = els.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); els[els.length - 1]?.focus(); }
        else if (!e.shiftKey && i === els.length - 1) { e.preventDefault(); els[0]?.focus(); }
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open, onClose, go]);

  useLayoutEffect(() => { body.current?.scrollTo(0, 0); }, [index]);

  // In the viewer the page is locked, so a vertical wheel can safely pan a strip sideways.
  const isStrip = index !== null && figs[index]?.fit === "strip";
  useEffect(() => {
    const el = body.current;
    if (!el || !isStrip) return;
    const wheel = (e: WheelEvent) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.preventDefault(); el.scrollLeft += e.deltaY; } };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, [isStrip, index]);

  if (index === null) return null;
  const fig = figs[index];
  const tall = fig.h / fig.w > 1.15;
  const strip = fig.fit === "strip";

  return (
    <div className={`lb${shown ? " on" : ""}`} role="dialog" aria-modal="true" aria-label={`${figLabel(first + index)}: ${fig.caption}`}>
      <style>{`
        .lb { position: fixed; inset: 0; z-index: 9000; display: flex; flex-direction: column; background: rgba(6,10,9,.94); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); opacity: 0; transition: opacity .35s ease; }
        .lb.on { opacity: 1; }
        .lb-bar { display: flex; align-items: center; gap: 16px; padding: 16px var(--px); border-bottom: 1px solid var(--line); }
        .lb-cap { flex: 1; min-width: 0; display: flex; gap: 14px; color: var(--muted); overflow: hidden; }
        .lb-cap span:last-child { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .lb-btn { flex: none; width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; background: transparent; color: var(--text); border: 1px solid var(--line-strong); cursor: pointer; transition: background .3s ease, color .3s ease; }
        .lb-btn:hover, .lb-btn:focus-visible { background: var(--lime); color: var(--on-lime); outline: none; }
        .lb-body { flex: 1; overflow: auto; overscroll-behavior: contain; display: flex; padding: 24px var(--px) 40px; }
        .lb-img { margin: auto; transform: scale(.97); transition: transform .5s var(--ease-out); }
        .lb.on .lb-img { transform: none; }
        .lb-img img { display: block; border-radius: 14px; }
        .lb-fit img { max-width: 100%; max-height: calc(100vh - 160px); max-height: calc(100dvh - 160px); width: auto; height: auto; }
        .lb-tall { width: min(1100px, 100%, var(--nw)); }
        .lb-tall img { width: 100%; height: auto; }
        .lb-strip { margin: auto 0; height: calc(100vh - 180px); height: calc(100dvh - 180px); flex: none; }
        .lb-strip img { height: 100%; width: auto; max-width: none; }
        .lb-nav { position: fixed; top: 50%; z-index: 2; transform: translateY(-50%); background: rgba(11,19,17,.8); }
        @media (max-width: 700px) { .lb-nav { top: auto; bottom: 16px; transform: none; } .lb-body { padding-bottom: 84px; } .lb-count { display: none; } }
      `}</style>
      <div className="lb-bar">
        <div className="lb-cap mono">
          <span style={{ color: "var(--lime)", whiteSpace: "nowrap" }}>{figLabel(first + index)}</span>
          <span>{fig.caption}</span>
        </div>
        <span className="mono lb-count" style={{ color: "var(--subtle)", whiteSpace: "nowrap" }}>{index + 1} / {figs.length}</span>
        <button ref={closeBtn} className="lb-btn" onClick={onClose} aria-label="Close">
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2 2 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      </div>
      <div ref={body} className="lb-body" data-lenis-prevent onClick={(e) => { if (!(e.target as HTMLElement).closest("img")) onClose(); }}>
        <div className={`lb-img ${strip ? "lb-strip" : tall ? "lb-tall" : "lb-fit"}`} style={{ ["--nw" as string]: `${Math.round(fig.w * 1.6)}px` } as React.CSSProperties}>
          <Image key={fig.src} src={fig.src} alt={`${title} — ${fig.caption}`} width={fig.w} height={fig.h} sizes={tall ? "(max-width: 1100px) 100vw, 1100px" : "100vw"} quality={85} unoptimized={strip} priority />
        </div>
      </div>
      {figs.length > 1 && (
        <>
          <button className="lb-btn lb-nav" style={{ left: "max(12px, calc(var(--px) / 2))" }} onClick={() => go(-1)} aria-label="Previous figure">
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M9 2 4 7l5 5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button className="lb-btn lb-nav" style={{ right: "max(12px, calc(var(--px) / 2))" }} onClick={() => go(1)} aria-label="Next figure">
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="m5 2 5 5-5 5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </>
      )}
    </div>
  );
}
