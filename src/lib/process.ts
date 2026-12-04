// How I work: six steps, written from the case studies and CV. Edit freely.
export type Step = { title: string; body: string; how: string; get: string };

export const PROCESS: Step[] = [
  {
    title: "Research",
    body: "I start with the people and the problem: who is struggling, where, and why. Interviews and competitive analysis come before any pixels.",
    how: "User interviews · Competitive analysis · Journey mapping",
    get: "Insights and opportunities we agree on",
  },
  {
    title: "Define",
    body: "Findings become a clear problem and a structure: who the users are, what they need to do, and how the product should be organised.",
    how: "Problem framing · Information architecture · User flows",
    get: "A map of the product, signed off before design",
  },
  {
    title: "Explore",
    body: "I turn research insights into early interface concepts, layout structures and interaction patterns, so we compare directions before committing.",
    how: "Wireframes · Visual explorations · Interaction patterns",
    get: "Directions to react to, not a single guess",
  },
  {
    title: "Design",
    body: "The full experience in high fidelity, including the edge cases and secondary flows that round out the user journey.",
    how: "High-fidelity UI · Edge cases · Prototyping in Figma and ProtoPie",
    get: "Every screen and state, ready to test",
  },
  {
    title: "Systemise",
    body: "A design system keeps it consistent as it grows: typography, colour tokens, spacing rules and reusable components.",
    how: "Design tokens · Component libraries · Accessibility (WCAG)",
    get: "A system the team can build on",
  },
  {
    title: "Handoff",
    body: "Developer-ready files and prototypes, sometimes built in code, so engineering has an exact reference and nothing gets lost in translation.",
    how: "Specs and states · Prototypes in code · Design QA",
    get: "A product that ships the way it was designed",
  },
];
