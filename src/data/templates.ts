/** Projects shown in the "Built by the Forge" (#built) section. */
export type BuildCategory = "AI" | "Web" | "Mobile";
export type BuildStatus = "live" | "preview" | "in-progress";

export type Build = {
  slug: string;
  name: string;
  category: BuildCategory;
  status: BuildStatus;
  description: string;
  stack: string[];
  /** In-page anchor or route for a live demo. */
  demoHref?: string;
  /** [Placeholder] Point at the real repos once published. */
  githubHref?: string;
};

export const statusLabel: Record<BuildStatus, string> = {
  live: "Live",
  preview: "Live preview",
  "in-progress": "In the forge",
};

export const builds: Build[] = [
  {
    slug: "forge-console",
    name: "Forge Console",
    category: "AI",
    status: "preview",
    description: "AI control panel concept: streaming chat, per-customer token budgets and a re-themable UI. Try it right here.",
    stack: ["Next.js", "TypeScript", "Tailwind v4"],
    demoHref: "#console",
  },
  {
    slug: "cosmic-forge-ui",
    name: "Cosmic Forge UI Kit",
    category: "Web",
    status: "live",
    description: "The token-driven design system behind this site: dark and light themes, molten-edge cards and orbital motion.",
    stack: ["Next.js", "Tailwind v4", "CSS tokens"],
    githubHref: "https://github.com/Alejandro-Bernal/bernalforge-dev",
  },
  {
    slug: "modern-mern-starter",
    name: "Modern MERN Starter",
    category: "Web",
    status: "in-progress",
    description: "TypeScript MERN starter with auth, roles, audit logs, Docker and CI ready from day one.",
    stack: ["MongoDB", "Express", "React", "Node"],
  },
  {
    slug: "expo-node-starter",
    name: "Expo + Node Starter",
    category: "Mobile",
    status: "in-progress",
    description: "Expo app wired to your own Node / Express API instead of a hosted backend-as-a-service.",
    stack: ["Expo", "React Native", "Express"],
  },
];

export const buildFilters = ["All", "AI", "Web", "Mobile"] as const;
export type BuildFilter = (typeof buildFilters)[number];
