"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { projects } from "@/lib/projects";
import { CONTACT_EMAIL, SOCIALS } from "@/lib/site";

const links = [
  { label: "Work", href: "/#work" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function LagosTime() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () => setT(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Africa/Lagos" }).format(new Date()).toUpperCase());
    f(); const id = setInterval(f, 30000); return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>Lagos {t}</span>;
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      if (y > 400 && y > last + 2) setHidden(true);
      else if (y < last - 2 || y <= 400) setHidden(false);
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) lenis?.stop(); else lenis?.start();
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    if (open) window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <>
      <style>{`
        .nav { position: fixed; top: 0; left: 0; right: 0; z-index: 60; transition: transform .5s var(--ease-out), background-color .3s ease, border-color .3s ease; border-bottom: 1px solid transparent; }
        .nav.scrolled { background: rgba(11,19,17,0.78); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border-bottom-color: var(--line); }
        .nav.hide { transform: translateY(-100%); }
        .nav-in { height: 72px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
        .logo { font-family: var(--font-display); font-weight: 850; font-stretch: 125%; font-size: 17px; letter-spacing: -0.01em; text-transform: uppercase; color: var(--text); text-decoration: none; white-space: nowrap; }
        .nav-links { display: flex; align-items: center; gap: 30px; font-size: 14px; }
        .nav-links a { color: var(--text); }
        @media (max-width: 860px) { .nav-desk { display: none !important; } }
        @media (min-width: 861px) { .nav-burger { display: none !important; } }
        .menu { position: fixed; inset: 0; z-index: 70; background: var(--bg); display: flex; flex-direction: column; padding: 8px var(--px) 28px; overflow-y: auto; animation: menuIn .5s var(--ease-out) both; }
        @keyframes menuIn { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0 0 0 0); } }
        .menu-big { display: flex; align-items: baseline; gap: 14px; padding: 14px 0; border-bottom: 1px solid var(--line); color: var(--text); text-decoration: none; }
      `}</style>

      <header className={`nav ${scrolled ? "scrolled" : ""} ${hidden && !open ? "hide" : ""}`}>
        <div className="nav-in px" data-avoid>
          <Link href="/" className="logo" aria-label="Faymous Aisida, home">Faymous Aisida</Link>
          <nav aria-label="Main" className="nav-links nav-desk">
            {links.map((l) => <Link key={l.href} href={l.href} className="u-link">{l.label}</Link>)}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <span className="mono nav-desk" style={{ color: "var(--muted)" }}><LagosTime /></span>
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-lime btn-sm nav-desk">
              Get in touch <span className="disc" aria-hidden="true">↗</span>
            </a>
            <button className="nav-burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} style={{ width: 44, height: 44, borderRadius: 999, border: "1px solid var(--line-strong)", background: "transparent", display: "grid", placeItems: "center", cursor: "pointer" }}>
              <svg width="18" height="10" viewBox="0 0 18 10" aria-hidden="true"><rect width="18" height="1.6" rx=".8" fill="#ECF1EA" /><rect y="8.4" width="18" height="1.6" rx=".8" fill="#ECF1EA" /></svg>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 64 }}>
            <Link href="/" className="logo" onClick={() => setOpen(false)}>Faymous Aisida</Link>
            <button autoFocus aria-label="Close menu" onClick={() => setOpen(false)} style={{ width: 44, height: 44, borderRadius: 999, border: "1px solid var(--line-strong)", background: "transparent", color: "var(--text)", fontSize: 16, cursor: "pointer" }}>✕</button>
          </div>
          <nav aria-label="Mobile" style={{ marginTop: 28, flex: 1 }}>
            {links.map((l, i) => (
              <Link key={l.href} href={l.href} className="menu-big" onClick={() => setOpen(false)}>
                <span className="mono" style={{ color: "var(--lime)" }}>0{i + 1}</span>
                <span className="display" style={{ fontSize: 42 }}>{l.label}</span>
              </Link>
            ))}
            <p className="mono" style={{ color: "var(--muted)", margin: "28px 0 12px" }}>Case studies</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {projects.map((p) => (
                <Link key={p.id} href={`/work/${p.id}`} onClick={() => setOpen(false)} style={{ display: "flex", justifyContent: "space-between", color: "var(--text)", textDecoration: "none", fontSize: 17 }}>
                  <span>{p.title}</span><span className="mono" style={{ color: "var(--muted)" }}>{p.category.split("·")[0].trim()}</span>
                </Link>
              ))}
            </div>
          </nav>
          <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-lime" style={{ alignSelf: "flex-start", marginTop: 28 }}>Get in touch <span className="disc" aria-hidden="true">↗</span></a>
          <div className="mono" style={{ display: "flex", gap: 18, marginTop: 22 }}>
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} className="u-link" style={{ color: "var(--text)" }} target={s.href.startsWith("http") ? "_blank" : undefined} rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}>{s.label} ↗</a>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
