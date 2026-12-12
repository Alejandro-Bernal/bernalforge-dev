export const demoBudget = 400;

export const demoGreeting =
  "Hi, I am the Forge Console demo assistant. Everything here is simulated in your browser: no API keys, no network calls. Send a message and watch the token budget move.";

export const demoPrompts = [
  "What is Forge Console?",
  "How do budgets work?",
  "Can I theme it?",
] as const;

export const demoAccents = [
  { id: "default", label: "Forge orange" },
  { id: "cyan", label: "Cyan" },
  { id: "emerald", label: "Emerald" },
  { id: "violet", label: "Violet" },
] as const;
export type AccentId = (typeof demoAccents)[number]["id"];

const replies: Array<{ match: RegExp; text: string }> = [
  {
    match: /forge|console|what/i,
    text: "Forge Console is a concept for an open-core AI control panel: per-customer usage meters, spend budgets, rate limits and an approval inbox for risky agent actions. This preview only shows the idea with canned replies. [Placeholder] copy.",
  },
  {
    match: /budget|token|cost|limit/i,
    text: "Each message spends tokens from a budget. When a customer reaches the limit, the console can stop the request, notify you or ask for approval. Here the meter above counts roughly one token per streamed word, just to show the behaviour.",
  },
  {
    match: /theme|color|style|design/i,
    text: "Yes. Every color, radius and font comes from semantic CSS variables, so the whole UI can be re-skinned in one file. Try the accent switcher above to see the accent token change live.",
  },
];

const fallback =
  "This is a simulated reply. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

export function pickReply(prompt: string): string {
  return replies.find((r) => r.match.test(prompt))?.text ?? fallback;
}
