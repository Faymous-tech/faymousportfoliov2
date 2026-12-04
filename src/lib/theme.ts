// Each project gets its own full-bleed colour (Lime Duo's project slides).
export type ProjectTheme = { bg: string; text: string; muted: string; chip: string };

const THEMES: Record<string, ProjectTheme> = {
  cleverfolks: { bg: "#7F77DD", text: "#0B1311", muted: "rgba(11,19,17,0.72)", chip: "rgba(11,19,17,0.22)" },
  nanaade:     { bg: "#378ADD", text: "#F4F7F2", muted: "rgba(244,247,242,0.8)", chip: "rgba(244,247,242,0.32)" },
  addicto:     { bg: "#E2462F", text: "#F4F7F2", muted: "rgba(244,247,242,0.82)", chip: "rgba(244,247,242,0.34)" },
  dexcimal:    { bg: "#5DCAA5", text: "#0B1311", muted: "rgba(11,19,17,0.72)", chip: "rgba(11,19,17,0.22)" },
  repmirror:   { bg: "#F2A623", text: "#0B1311", muted: "rgba(11,19,17,0.72)", chip: "rgba(11,19,17,0.22)" },
};
const FALLBACK: ProjectTheme = { bg: "#D3FF3E", text: "#0B1311", muted: "rgba(11,19,17,0.72)", chip: "rgba(11,19,17,0.22)" };

export const projectTheme = (id: string): ProjectTheme => THEMES[id] ?? FALLBACK;
export const pad2 = (n: number) => String(n).padStart(2, "0");
