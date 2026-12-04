import { CONTACT_EMAIL } from "@/lib/site";

const socialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com/in/faymousaisida" },
  { label: "Dribbble", href: "https://dribbble.com/faymousaisida" },
  { label: "Email",    href: `mailto:${CONTACT_EMAIL}` },
];

export default function Footer() {
  return (
    <>
      <style>{`
        .footer-wrap { padding-top: 80px; padding-bottom: 32px; display: flex; flex-direction: column; gap: 56px; }
        .footer-row-1 { display: flex; align-items: center; justify-content: space-between; gap: 24px; flex-wrap: wrap; }
        .footer-social-links { display: flex; align-items: center; gap: 32px; }
        .footer-row-2 { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; border-top: 1px solid var(--line-dark); padding-top: 20px; }
        .footer-word { font-size: clamp(72px, 18.4vw, 300px); color: var(--cobalt); white-space: nowrap; line-height: 0.8; letter-spacing: -0.02em; }
        @media (max-width: 767px) {
          .footer-row-1 { flex-direction: column; align-items: flex-start; }
          .footer-social-links { flex-direction: column; align-items: flex-start; gap: 16px; }
          .footer-row-2 { flex-direction: column; align-items: flex-start; gap: 8px; }
          .footer-word { font-size: 18vw; }
        }
        .footer-link { font-size: 15px; color: var(--cream); text-decoration: none; display: inline-flex; align-items: center; gap: 4px; transition: color 0.2s ease; }
        .footer-link:hover { color: var(--lime); }
      `}</style>

      <footer className="on-dark" style={{ backgroundColor: "var(--ink)", color: "var(--cream)", overflow: "hidden" }}>
        <div className="footer-wrap section-px">
          {/* ── Row 1: name + social links ── */}
          <div className="footer-row-1">
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "26px", letterSpacing: "-0.03em" }}>Faymous Aisida</span>
            <nav aria-label="Footer" className="footer-social-links">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="footer-link"
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </nav>
          </div>

          {/* Big wordmark */}
          <div aria-hidden="true" className="fs-display footer-word">Faymous Aisida</div>

          {/* ── Row 2: tagline + copyright ── */}
          <div className="footer-row-2 fs-mono" style={{ color: "var(--text-on-dark-muted)" }}>
            <span>Designed &amp; built with intention.</span>
            <span>© {new Date().getFullYear()} Faymous Aisida</span>
            <a href="#top" style={{ color: "var(--text-on-dark-muted)" }}>Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
