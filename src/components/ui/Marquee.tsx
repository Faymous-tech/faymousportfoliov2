// FayStudios marquee strip. Items come from the existing hero copy only.
const ITEMS = ["UI/UX DESIGNER", "AVAILABLE FOR WORK", "BASED IN LAGOS, NG", "OPEN TO REMOTE & RELOCATION", "FINTECH · AI · FASHION, AND BEYOND"];
const STAR_COLORS = ["#FF0000", "#C9F45B", "#FFC41F", "#8EA0FF"];

export default function Marquee() {
  const run = (key: string) =>
    ITEMS.flatMap((item, i) => [
      <span key={`${key}-t${i}`}>{item}</span>,
      <span key={`${key}-s${i}`} style={{ color: STAR_COLORS[i % STAR_COLORS.length] }}>✦</span>,
    ]);

  return (
    <div
      aria-hidden="true"
      style={{ background: "var(--ink)", color: "var(--cream)", overflow: "hidden", height: "36px", display: "flex", alignItems: "center", borderTop: "1px solid var(--line-dark)" }}
    >
      <div
        className="fs-marquee"
        style={{ display: "flex", gap: "40px", whiteSpace: "nowrap", fontFamily: "var(--font-mono)", fontWeight: 500, fontSize: "12px", letterSpacing: "0.06em", paddingLeft: "40px", width: "max-content" }}
      >
        {run("a")}
        {run("b")}
      </div>
    </div>
  );
}
