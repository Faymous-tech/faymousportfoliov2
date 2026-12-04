"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { useGlitch } from "@/components/ui/Glitch";

const navLinks = [
  { label: "Work",    href: "/#work" },
  { label: "About",   href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Nav({ solid = false }: { solid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const { register: logoRef, run: glitchLogo } = useGlitch(12);
  const close = () => { setMenuOpen(false); setWorkOpen(false); };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Lock body scroll while overlay is open; Escape closes it */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    if (menuOpen) window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [menuOpen]);

  const numStyle = {
    fontFamily: "var(--font-mono)",
    fontSize: "13px",
    fontWeight: 500,
    color: "var(--red-soft)",
    width: "28px",
    flexShrink: 0,
    letterSpacing: "0.05em",
  } as const;

  const wordStyle = { fontSize: "56px", color: "var(--cream)", lineHeight: 0.9 } as const;

  return (
    <>
      <style>{`
        .nav-inner { padding-left: var(--section-px); padding-right: var(--section-px); }
        .fs-logo { text-decoration: none; color: var(--cream); font-family: var(--font-display); font-weight: 800; font-size: 26px; letter-spacing: -0.03em; white-space: nowrap; }
        @media (max-width: 767px) { .fs-logo { font-size: 22px; } }
        @keyframes navSubDrop { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }
        .nav-sub-link:hover .nav-sub-title { color: var(--lime); }
      `}</style>

      <header
        className="on-dark fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: solid || scrolled ? "rgba(20,20,20,0.96)" : "transparent",
          backdropFilter: solid || scrolled ? "blur(8px)" : "none",
          borderBottom: solid || scrolled ? "1px solid var(--line-dark)" : "1px solid transparent",
        }}
      >
        <nav aria-label="Main" className="nav-inner h-[72px] flex items-center justify-between">
          {/* Name / logo — glitches on hover and focus */}
          <Link href="/" className="fs-logo shrink-0" aria-label="Faymous Aisida, home" onMouseEnter={glitchLogo} onFocus={glitchLogo}>
            <span aria-hidden="true" ref={logoRef}>Faymous Aisida</span>
          </Link>

          {/* Desktop links + CTA */}
          <div className="hidden md:flex items-center gap-[26px]" style={{ fontFamily: "var(--font-mono)", fontWeight: 500, fontSize: "13px", letterSpacing: "0.05em" }}>
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="fs-nav">
                {link.label.toUpperCase()}
              </Link>
            ))}
            <Link href="/#contact" className="fs-btn fs-btn-primary fs-btn-sm">Get in touch</Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="flex md:hidden items-center justify-center"
            style={{ width: "44px", height: "44px", background: "transparent", border: 0, cursor: "pointer" }}
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <svg width="22" height="14" viewBox="0 0 22 14" fill="none" aria-hidden="true">
              <rect width="22" height="1.5" rx="0.75" fill="#F2F1ED" />
              <rect y="6"  width="22" height="1.5" rx="0.75" fill="#F2F1ED" />
              <rect y="12" width="22" height="1.5" rx="0.75" fill="#F2F1ED" />
            </svg>
          </button>
        </nav>
      </header>

      {/* Full-screen mobile overlay — ink ground */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="on-dark nav-overlay fixed inset-0 z-[100]"
          style={{ backgroundColor: "var(--ink)", color: "var(--cream)", display: "flex", flexDirection: "column", padding: "16px 24px 28px", overflowY: "auto", overflowX: "hidden" }}
        >
          {/* Spinning star watermark */}
          <svg className="fs-spin-60" viewBox="0 0 100 100" aria-hidden="true" style={{ position: "absolute", right: "-70px", bottom: "-60px", width: "260px", height: "260px", pointerEvents: "none" }}>
            <path d="M50 0C53 34 66 47 100 50C66 53 53 66 50 100C47 66 34 53 0 50C34 47 47 34 50 0Z" fill="#2D45FF" />
          </svg>

          {/* Top bar */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", zIndex: 2 }}>
            <Link href="/" onClick={close} className="fs-logo" style={{ fontSize: "22px" }}>Faymous Aisida</Link>
            <button
              onClick={close}
              aria-label="Close menu"
              autoFocus
              style={{ width: "44px", height: "44px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent", border: "1.5px solid var(--cream)", borderRadius: "12px", cursor: "pointer" }}
            >
              <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M1 1L17 17M17 1L1 17" stroke="#F2F1ED" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* Overline */}
          <div className="fs-mono" style={{ marginTop: "36px", color: "var(--text-on-dark-muted)", zIndex: 2 }}>Menu</div>

          {/* Menu */}
          <nav aria-label="Mobile" style={{ marginTop: "14px", zIndex: 2, flex: 1 }}>
            {/* 01 Work — accordion */}
            <div style={{ padding: "14px 0", borderBottom: "1px solid var(--line-dark)" }}>
              <button
                onClick={() => setWorkOpen((v) => !v)}
                aria-expanded={workOpen}
                style={{ width: "100%", display: "flex", alignItems: "center", gap: "14px", background: "transparent", border: "none", padding: 0, cursor: "pointer", textAlign: "left" }}
              >
                <span style={numStyle}>01</span>
                <span className="fs-display" style={wordStyle}>WORK</span>
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ marginLeft: "auto", transform: workOpen ? "rotate(180deg)" : "none", transition: "transform 0.3s ease" }}>
                  <path d="M4 6l4 4 4-4" stroke="#F2F1ED" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {workOpen && (
                <div style={{ marginTop: "16px", marginLeft: "42px", display: "flex", flexDirection: "column", gap: "16px", paddingBottom: "6px", animation: "navSubDrop 0.3s ease" }}>
                  {projects.map((p) => (
                    <Link key={p.id} href={`/work/${p.id}`} onClick={close} className="nav-sub-link" style={{ display: "flex", alignItems: "center", textDecoration: "none", minHeight: "28px" }}>
                      <span className="nav-sub-title" style={{ fontSize: "17px", fontWeight: 600, color: "var(--cream)", whiteSpace: "nowrap", transition: "color 150ms ease" }}>{p.title}</span>
                      <span style={{ flex: 1, borderBottom: "1.5px dotted #4A4A4A", margin: "0 14px" }} />
                      <span className="fs-mono" style={{ fontSize: "11px", color: "var(--text-on-dark-muted)", width: "78px", flexShrink: 0, whiteSpace: "nowrap" }}>
                        {p.category.split("·")[0].trim()}
                      </span>
                      <span aria-hidden="true" style={{ width: "22px", textAlign: "right", fontSize: "15px", color: "var(--cream)", flexShrink: 0 }}>→</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* 02 About */}
            <Link href="/#about" onClick={close} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "14px 0", borderBottom: "1px solid var(--line-dark)", textDecoration: "none" }}>
              <span style={numStyle}>02</span>
              <span className="fs-display" style={wordStyle}>ABOUT</span>
            </Link>

            {/* 03 Contact */}
            <Link href="/#contact" onClick={close} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "14px 0", borderBottom: "1px solid var(--line-dark)", textDecoration: "none" }}>
              <span style={numStyle}>03</span>
              <span className="fs-display" style={wordStyle}>CONTACT</span>
            </Link>
          </nav>

          {/* Footer */}
          <div style={{ zIndex: 2, marginTop: "24px" }}>
            <Link href="/#contact" onClick={close} className="fs-btn fs-btn-primary">
              Get in touch <span aria-hidden="true">→</span>
            </Link>
            <div className="fs-mono" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "24px", color: "var(--text-on-dark-muted)" }}>
              <div style={{ display: "flex", gap: "16px" }}>
                <a href="https://linkedin.com/in/faymousaisida" target="_blank" rel="noreferrer" style={{ color: "var(--cream)", textDecoration: "none" }}>LinkedIn</a>
                <a href="https://dribbble.com/faymousaisida" target="_blank" rel="noreferrer" style={{ color: "var(--cream)", textDecoration: "none" }}>Dribbble</a>
                <a href="mailto:aisidafamous@gmail.com" style={{ color: "var(--cream)", textDecoration: "none" }}>Email</a>
              </div>
              <span>Lagos, NG</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
