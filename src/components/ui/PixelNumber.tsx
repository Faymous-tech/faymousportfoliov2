// Dot-matrix digits (Lime Duo's loader and FAQ numerals). 5×7 bitmap per digit.
const GLYPHS: Record<string, string[]> = {
  "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  "3": ["11110", "00001", "00001", "01110", "00001", "00001", "11110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  "6": ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
};

export default function PixelNumber({ value, cell = 10, gap = 2, color = "currentColor", digits }: { value: number | string; cell?: number; gap?: number; color?: string; digits?: number }) {
  let s = String(value);
  if (digits) s = s.padStart(digits, "0");
  const pitch = cell + gap;
  const w = s.length * 5 * pitch + (s.length - 1) * pitch * 1.2;
  const h = 7 * pitch;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true" style={{ display: "block" }}>
      {s.split("").map((d, i) => {
        const ox = i * (5 * pitch + pitch * 1.2);
        return (GLYPHS[d] ?? GLYPHS["0"]).flatMap((row, r) =>
          row.split("").map((b, c) => (b === "1" ? <rect key={`${i}-${r}-${c}`} x={ox + c * pitch} y={r * pitch} width={cell} height={cell} fill={color} /> : null))
        );
      })}
    </svg>
  );
}
