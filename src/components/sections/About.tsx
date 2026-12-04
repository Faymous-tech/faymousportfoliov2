"use client";

import { useEffect, useRef } from "react";

export default function About() {
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        .about-section { padding-top: 120px; padding-bottom: 120px; }
        @media (max-width: 767px) { .about-section { padding-top: 80px; padding-bottom: 80px; } }

        .about-columns { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 40px 72px; }
        .about-left  { flex: 1 1 520px; min-width: 0; }
        .about-right { flex: 1 1 380px; min-width: 0; }

        .about-star { position: absolute; z-index: 0; top: -150px; right: -110px; width: 330px; height: 330px; pointer-events: none; }
        @media (max-width: 767px) { .about-star { top: -96px; right: -64px; width: 176px; height: 176px; } }
      `}</style>

      <section id="about" className="about-section section-px" style={{ position: "relative", overflow: "hidden", backgroundColor: "var(--lime)", color: "var(--ink)" }}>
        <svg className="fs-spin-60 about-star" viewBox="0 0 100 100" aria-hidden="true">
          <path d="M50 0C53 34 66 47 100 50C66 53 53 66 50 100C47 66 34 53 0 50C34 47 47 34 50 0Z" fill="#141414" />
        </svg>

        {/* Fade-up wrapper */}
        <div
          ref={innerRef}
          data-reveal
          style={{ position: "relative", zIndex: 1, opacity: 0, transform: "translateY(30px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}
        >
          <div className="about-columns">
            {/* ── Left column ── */}
            <div className="about-left">
              <p className="fs-mono" style={{ margin: "0 0 20px", fontSize: "13px" }}>About</p>
              <h2 className="fs-display" style={{ fontSize: "clamp(52px, 7.4vw, 112px)", margin: 0, textTransform: "uppercase" }}>
                Designer by day, The Green Arrow by night.
              </h2>
            </div>

            {/* ── Right column ── */}
            <div className="about-right">
              <p style={{ fontSize: "19px", lineHeight: 1.55, maxWidth: "520px", margin: 0 }}>
                I&apos;m Faymous, a UI/UX designer from Lagos. I spend my days
                turning complex problems into clean, intuitive digital
                experiences — and my nights wondering how to make them even
                better. I also work part time as a vigilante, fighting crime
                and keeping watch over my city.
              </p>

              <a href="/about" className="fs-btn fs-btn-secondary" style={{ marginTop: "32px" }}>
                More about me <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
