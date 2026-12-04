"use client";

import { useEffect, useRef } from "react";
import { projects } from "@/lib/projects";

/* Dithered dot-matrix field (after the "Hypen" reference): flowing contour bands with bright,
   multi-coloured edges, scanning rings that tag a project, and brief glitch slices.
   The field bends around the pointer. Pauses off-screen; static frame for reduced motion. */

const EDGE = ["#D3FF3E", "#7CF3B9", "#52E3E1", "#D3FF3E", "#FF5FA2", "#7CF3B9"];
const TAGS = projects.map((p) => `${p.category.split("·")[0].trim().toUpperCase()} · ${p.title.toUpperCase()}`);

type Ring = { x: number; y: number; r: number; born: number; tag: string; color: string };

export default function DotField({ className, style }: { className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, cell = 11, cols = 0, rows = 0, raf = 0, visible = true, last = 0;
    let mx = -9999, my = -9999, tmx = -9999, tmy = -9999;
    const rings: Ring[] = [];
    let nextRing = 600, tagIdx = 0;
    let glitch = { until: 0, a: 0, b: 0, dx: 0 }, nextGlitch = 1800;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      cell = w < 768 ? 9 : 11;
      cols = Math.ceil(w / cell) + 1; rows = Math.ceil(h / cell) + 1;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw(4000);
    };

    const field = (x: number, y: number, t: number) => {
      let f = Math.sin(x * 0.0105 + t * 0.00028 + Math.sin(y * 0.0072 + t * 0.0002) * 2.1)
            + 0.85 * Math.sin(y * 0.0128 - t * 0.00022 + Math.cos(x * 0.0055 - t * 0.00012) * 1.8)
            + 0.35 * Math.sin((x + y) * 0.006 + t * 0.00035);
      const dx = x - mx, dy = y - my, d2 = dx * dx + dy * dy;
      f += 1.4 * Math.exp(-d2 / 26000);
      return f;
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      mx += (tmx - mx) * 0.08; my += (tmy - my) * 0.08;
      const s = cell * 0.42;
      const inGlitch = t < glitch.until;
      for (let j = 0; j < rows; j++) {
        const shift = inGlitch && j >= glitch.a && j <= glitch.b ? glitch.dx : 0;
        for (let i = 0; i < cols; i++) {
          const x = i * cell, y = j * cell;
          const f = field(x + shift * cell, y, t);
          const band = Math.abs(((f % 1.6) + 1.6) % 1.6 - 0.8);   // repeating contours
          if (band < 0.07) {
            ctx.fillStyle = EDGE[(Math.floor(i / 7) + Math.floor(j / 9)) % EDGE.length];
            ctx.globalAlpha = 0.78;
            ctx.fillRect(x - s / 2, y - s / 2, s * 1.15, s * 1.15);
          } else if (f > 0.15) {
            // dithered fill: checker density varies with depth
            const dense = band < 0.3 || (i + j) % 2 === 0;
            if (dense) {
              ctx.fillStyle = "#24443A";
              ctx.globalAlpha = 0.4 + 0.3 * (1 - band);
              ctx.fillRect(x - s / 2, y - s / 2, s, s);
            }
          } else if ((i * 7 + j * 13) % 29 === 0) {
            ctx.fillStyle = "#2C3F39"; ctx.globalAlpha = 0.6;
            ctx.fillRect(x - 1, y - 1, 2, 2);
          }
        }
      }
      ctx.globalAlpha = 1;

      // scanning rings with a tag
      for (let k = rings.length - 1; k >= 0; k--) {
        const r = rings[k]; const age = t - r.born; const life = 2600;
        if (age > life) { rings.splice(k, 1); continue; }
        const p = Math.min(1, age / 900);
        const rad = r.r * (0.35 + 0.65 * (1 - Math.pow(1 - p, 3)));
        const fade = age > life - 600 ? (life - age) / 600 : 1;
        const n = Math.floor(rad * 0.9);
        ctx.fillStyle = r.color;
        for (let a = 0; a < n; a++) {
          if (a % 5 === 4) continue;
          const th = (a / n) * Math.PI * 2 + t * 0.0004;
          ctx.globalAlpha = 0.8 * fade;
          ctx.fillRect(r.x + Math.cos(th) * rad - 1.6, r.y + Math.sin(th) * rad - 1.6, 3.2, 3.2);
        }
        // tag chip
        ctx.globalAlpha = fade;
        ctx.font = "500 11px 'Geist Mono', ui-monospace, monospace";
        const label = "● " + r.tag;
        const tw = ctx.measureText(label).width;
        const cx = r.x + rad * 0.72, cy = r.y - rad * 0.72;
        ctx.fillStyle = r.color; ctx.fillRect(cx, cy - 10, tw + 14, 20);
        ctx.fillStyle = "#0B1311"; ctx.fillText(label, cx + 7, cy + 4);
      }
      ctx.globalAlpha = 1;
    };

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || t - last < 33) return;   // ~30fps
      last = t;
      if (t > nextRing) {
        // Keep rings and their tags off the name and the copy: try a few spots, skip if all collide.
        const cr = canvas.getBoundingClientRect();
        const avoid = Array.from(document.querySelectorAll<HTMLElement>("[data-avoid]")).map((n) => {
          const r = n.getBoundingClientRect();
          return { l: r.left - cr.left - 24, t: r.top - cr.top - 24, r: r.right - cr.left + 24, b: r.bottom - cr.top + 24 };
        });
        for (let tries = 0; tries < 12; tries++) {
          const rad = 50 + Math.random() * 80;
          const x = w * (0.08 + Math.random() * 0.84), y = h * (0.1 + Math.random() * 0.8);
          const box = { l: x - rad, t: y - rad - 24, r: x + rad + 200, b: y + rad };
          if (box.l < 0 || box.r > w || box.t < 0 || box.b > h) continue;
          if (avoid.some((a) => box.l < a.r && box.r > a.l && box.t < a.b && box.b > a.t)) continue;
          rings.push({ x, y, r: rad, born: t, tag: TAGS[tagIdx++ % TAGS.length], color: Math.random() > 0.5 ? "#7CF3B9" : "#FF5FA2" });
          break;
        }
        nextRing = t + 2200 + Math.random() * 1400;
      }
      if (t > nextGlitch) {
        const a = Math.floor(Math.random() * rows);
        glitch = { until: t + 140 + Math.random() * 120, a, b: a + 2 + Math.floor(Math.random() * 6), dx: (Math.random() > 0.5 ? 1 : -1) * (2 + Math.floor(Math.random() * 6)) };
        nextGlitch = t + 1400 + Math.random() * 2600;
      }
      draw(t);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      tmx = e.clientX - r.left; tmy = e.clientY - r.top;
      if (mx < -9000) { mx = tmx; my = tmy; }
    };
    const onLeave = () => { tmx = tmy = -9999; };

    resize();
    const ro = new ResizeObserver(resize); ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(canvas);

    if (!reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      raf = requestAnimationFrame(loop);
    }
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener("pointermove", onMove); document.removeEventListener("pointerleave", onLeave); };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} style={{ display: "block", width: "100%", height: "100%", ...style }} />;
}
