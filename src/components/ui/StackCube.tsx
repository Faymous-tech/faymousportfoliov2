import { projects } from "@/lib/projects";

/* The hero's "box of work", built from six slabs.
   Assembled (--e: 0) it is a cube with project screens wrapping its sides.
   Exploded (--e: 1) the slabs separate and tilt so each slab's top face shows a project.
   The slab whose index matches --active-slab is outlined in lime.
   Driven entirely by CSS custom properties: --e (0–1), --tilt (deg). */

const S = 240;             // cube edge, px
const K = 6;               // slabs
const H = S / K;           // slab height
const GAP = 70;            // extra space per slab when fully exploded

// Next's image optimiser, so faces don't download the 4–8 MB originals
const opt = (src: string, w = 640) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75`;

const SIDES = [projects[0], projects[1], projects[3], projects[4]]; // around the cube
// Top faces: a process artifact per step, taken from the case studies (slab i ↔ step i)
const TOPS: { src: string; pos: string }[] = [
  { src: "/images/cleverfolks/cleverfolks-research-board.png", pos: "center" },       // Research
  { src: "/images/nanaade/nanaade-explorations-bento.png", pos: "center 0%" },        // Define: user journeys
  { src: "/images/repmirror/repmirror-visual-explorations.jpg", pos: "center" },      // Explore: wireframes
  { src: "/images/addicto/addicto-moreflows-1.png", pos: "center 10%" },              // Design: hi-fi flows
  { src: "/images/nanaade/nanaade-explorations-bento.png", pos: "center 100%" },      // Systemise: style guide
  { src: "/images/cleverfolks/cleverfolks-moreflows-1.png", pos: "center 0%" },       // Handoff: final flows
];

export default function StackCube({ active }: { active: number }) {
  const all = active >= K - 1;
  return (
    <div aria-hidden="true" style={{ width: S, height: S, position: "relative", transformStyle: "preserve-3d" }}>
      <style>{`
        .sc-group { position: absolute; left: 50%; top: 50%; width: 0; height: 0; transform-style: preserve-3d;
          transform: rotateX(var(--tilt, -24deg)); transition: transform .2s linear; }
        .sc-spin { position: absolute; left: 0; top: 0; transform-style: preserve-3d; animation: sc-spin 22s linear infinite; }
        @keyframes sc-spin { from { transform: rotateY(-30deg); } to { transform: rotateY(330deg); } }
        .sc-slab { position: absolute; left: 0; top: 0; transform-style: preserve-3d;
          transform: translateY(calc((var(--i) - ${(K - 1) / 2}) * (${H}px + ${GAP}px * var(--e, 0)))); }
        .sc-f { position: absolute; backface-visibility: hidden; opacity: var(--o, 1); background-color: #0F1917; background-repeat: no-repeat;
          outline: 1px solid rgba(236,241,234,0.14); outline-offset: -1px; transition: outline-color .3s ease, box-shadow .3s ease; }
        .sc-side { width: ${S}px; height: ${H}px; left: ${-S / 2}px; top: ${-H / 2}px; background-size: ${Math.round(S * 1.78)}px ${S}px; }
        .sc-cap { width: ${S}px; height: ${S}px; left: ${-S / 2}px; top: ${-S / 2}px; background-size: cover; background-position: center; }
        .sc-slab.on .sc-f { outline: 2px solid #D3FF3E; box-shadow: 0 0 40px rgba(211,255,62,.35) inset; }
        @media (prefers-reduced-motion: reduce) { .sc-spin { animation: none; transform: rotateY(-32deg); } }
      `}</style>
      <div className="sc-group">
        <div className="sc-spin">
          {TOPS.map((top, i) => (
            <div key={i} data-slab={i} className={`sc-slab${i === active || all ? " on" : ""}`} style={{ ["--i" as string]: i }}>
              {/* four sides: each shows its slice of one project screen, so the assembled cube reads as whole images */}
              {SIDES.map((p, k) => (
                <div
                  key={k}
                  className="sc-f sc-side"
                  style={{
                    transform: `rotateY(${k * 90}deg) translateZ(${S / 2}px)`,
                    backgroundImage: `url(${opt(p.heroImage)})`,
                    backgroundPosition: `center ${-i * H}px`,
                  }}
                />
              ))}
              {/* top face: the step's process artifact; slab 0 also carries the lime lid, shown while the cube is assembled */}
              <div
                className="sc-f sc-cap"
                style={{ transform: `rotateX(90deg) translateZ(${H / 2}px)`, backgroundImage: `url(${opt(top.src, 750)})`, backgroundPosition: top.pos, backgroundColor: "#F4F2EC" }}
              >
                {i === 0 && (
                  <span style={{ position: "absolute", inset: 0, opacity: "var(--lid, 1)", background: "linear-gradient(135deg, #E6FF8A, #D3FF3E 45%, #A9D61A)", display: "grid", placeItems: "center", fontFamily: "var(--font-display)", fontWeight: 900, fontStretch: "125%", fontSize: 110, color: "rgba(11,19,17,0.14)" }}>F</span>
                )}
              </div>
              <div className="sc-f sc-cap" style={{ transform: `rotateX(-90deg) translateZ(${H / 2}px)`, background: "#050908" }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
