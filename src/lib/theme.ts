// Project card colours from the FayStudios system: cobalt, lime, yellow, ink, repeating.
// The ink card uses a lime title. Text colours follow the system's contrast rules.
export type CardTheme = { bg: string; text: string; title: string; muted: string; chipBorder: string };

const THEMES: CardTheme[] = [
  { bg: "#2D45FF", text: "#F2F1ED", title: "#F2F1ED", muted: "rgba(242,241,237,0.82)", chipBorder: "rgba(242,241,237,0.45)" },
  { bg: "#C9F45B", text: "#141414", title: "#141414", muted: "#3B3A36", chipBorder: "rgba(20,20,20,0.35)" },
  { bg: "#FFC41F", text: "#141414", title: "#141414", muted: "#3B3A36", chipBorder: "rgba(20,20,20,0.35)" },
  { bg: "#141414", text: "#F2F1ED", title: "#C9F45B", muted: "#C9C7BF", chipBorder: "rgba(242,241,237,0.3)" },
];

export const cardTheme = (index: number): CardTheme => THEMES[index % THEMES.length];

export const fig = (index: number) => `FIG. ${String(index + 1).padStart(2, "0")}`;
