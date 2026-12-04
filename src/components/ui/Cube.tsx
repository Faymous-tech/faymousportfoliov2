import Image from "next/image";
import { projects } from "@/lib/projects";

/* The "box of work": a slowly turning 3D cube with a lime lid and project screens on its sides,
   standing in for Lime Duo's 3D product shot. Pure CSS 3D. Size via the --s custom property. */
export default function Cube({ size = "clamp(96px, 11vw, 176px)", spin = true }: { size?: string; spin?: boolean }) {
  const faces = projects.slice(0, 4);
  return (
    <div aria-hidden="true" style={{ ["--s" as string]: size, width: "var(--s)", height: "var(--s)", perspective: "900px", position: "relative" }}>
      {/* glow */}
      <div style={{ position: "absolute", left: "-60%", right: "-60%", top: "40%", height: "120%", background: "radial-gradient(closest-side, rgba(211,255,62,0.32), rgba(211,255,62,0) 70%)", filter: "blur(6px)", pointerEvents: "none" }} />
      <div
        data-cube
        style={{
          position: "absolute", inset: 0, transformStyle: "preserve-3d",
          animation: spin ? "cube-spin 16s linear infinite" : undefined,
          transform: "rotateX(-20deg) rotateY(-32deg)",
        }}
      >
        {faces.map((p, i) => (
          <div
            key={p.id}
            style={{
              position: "absolute", inset: 0, overflow: "hidden", borderRadius: "6px",
              transform: `rotateY(${i * 90}deg) translateZ(calc(var(--s) / 2))`,
              background: "#0F1917", border: "1px solid rgba(236,241,234,0.18)", backfaceVisibility: "hidden",
            }}
          >
            <Image src={p.heroImage} alt="" fill sizes="180px" style={{ objectFit: "cover", opacity: 0.92 }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(211,255,62,0.10), rgba(11,19,17,0.35))" }} />
          </div>
        ))}
        {/* lime lid */}
        <div style={{ position: "absolute", inset: 0, borderRadius: "6px", transform: "rotateX(90deg) translateZ(calc(var(--s) / 2))", background: "linear-gradient(135deg, #E6FF8A, #D3FF3E 45%, #A9D61A)", boxShadow: "inset 0 0 0 1px rgba(11,19,17,0.15)", display: "grid", placeItems: "center" }}>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontStretch: "125%", fontSize: "calc(var(--s) * 0.42)", color: "rgba(11,19,17,0.14)", lineHeight: 1 }}>F</span>
        </div>
        {/* base */}
        <div style={{ position: "absolute", inset: 0, transform: "rotateX(-90deg) translateZ(calc(var(--s) / 2))", background: "#050908" }} />
      </div>
    </div>
  );
}
