import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";
import { projects } from "@/lib/projects";
import { LagosTime } from "@/components/ui/Nav";

const socials = [
  { label: "LinkedIn", href: "https://linkedin.com/in/faymousaisida" },
  { label: "Dribbble", href: "https://dribbble.com/faymousaisida" },
  { label: "Email", href: `mailto:${CONTACT_EMAIL}` },
];

export default function Footer() {
  return (
    <footer style={{ background: "var(--bg)", borderTop: "1px solid var(--line)", overflow: "hidden", position: "relative" }}>
      <style>{`
        .f-grid { display: grid; grid-template-columns: 1.4fr 1fr 1fr 1fr; gap: 40px; padding-top: 80px; }
        @media (max-width: 860px) { .f-grid { grid-template-columns: 1fr 1fr; } }
        .f-col { display: flex; flex-direction: column; gap: 12px; font-size: 15px; }
        .f-col a { color: var(--text); text-decoration: none; width: fit-content; }
        .f-word { font-size: 15.4vw; line-height: 0.78; white-space: nowrap; color: transparent; -webkit-text-stroke: 1px rgba(236,241,234,0.16); margin: 72px 0 -2.2vw; letter-spacing: -0.04em; text-align: center; }
      `}</style>
      <div className="px">
        <div className="f-grid">
          <div className="f-col" style={{ gap: 18 }}>
            <span style={{ fontSize: 22, fontWeight: 500, letterSpacing: "-0.02em", maxWidth: 300, lineHeight: 1.25 }}>Designed &amp; built with intention.</span>
            <span className="mono" style={{ color: "var(--muted)" }}>Based in Lagos, NG · <LagosTime /></span>
          </div>
          <nav aria-label="Footer" className="f-col">
            <span className="mono" style={{ color: "var(--muted)" }}>Pages</span>
            <Link href="/#work" className="u-link">Work</Link>
            <Link href="/#process" className="u-link">Process</Link>
            <Link href="/#about" className="u-link">About</Link>
            <Link href="/#contact" className="u-link">Contact</Link>
          </nav>
          <div className="f-col">
            <span className="mono" style={{ color: "var(--muted)" }}>Case studies</span>
            {projects.map((p) => <Link key={p.id} href={`/work/${p.id}`} className="u-link">{p.title}</Link>)}
          </div>
          <div className="f-col">
            <span className="mono" style={{ color: "var(--muted)" }}>Contact</span>
            {socials.map((s) => (
              <a key={s.label} href={s.href} className="u-link" target={s.href.startsWith("http") ? "_blank" : undefined} rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}>
                {s.label} ↗
              </a>
            ))}
          </div>
        </div>

        <div className="mono" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12, color: "var(--muted)", borderTop: "1px solid var(--line)", marginTop: 64, paddingTop: 20 }}>
          <span>© {new Date().getFullYear()} Faymous Aisida</span>
          <span>UI/UX Designer · Open to remote &amp; relocation</span>
          <a href="#top" className="u-link" style={{ color: "var(--muted)" }}>Back to top ↑</a>
        </div>
      </div>
      <div aria-hidden="true" className="display f-word">Faymous</div>
    </footer>
  );
}
