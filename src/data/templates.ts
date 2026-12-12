export type TemplateCategory = "AI" | "Web" | "Mobile";
export type TemplateTier = "Free" | "Pro" | "Free + Pro";
export type TemplateStatus = "available" | "coming-soon";

export type Template = {
  slug: string;
  name: string;
  category: TemplateCategory;
  tier: TemplateTier;
  status: TemplateStatus;
  description: string;
  stack: string[];
  /** Internal live demo route, if one exists. */
  demoHref?: string;
  /** [Placeholder] Point these at the real repos when they are published. */
  githubHref?: string;
  featured?: boolean;
};

const GITHUB_PLACEHOLDER = "https://github.com/Alejandro-Bernal";

export const templates: Template[] = [
  {
    slug: "forge-console",
    name: "Forge Console",
    category: "AI",
    tier: "Free + Pro",
    status: "available",
    description:
      "Lorem ipsum dolor sit amet. [Placeholder] Open-core AI control panel: usage meters, budgets and approvals.",
    stack: ["Next.js", "TypeScript", "Tailwind v4", "Node"],
    demoHref: "/demo",
    githubHref: GITHUB_PLACEHOLDER,
    featured: true,
  },
  {
    slug: "modern-mern-starter",
    name: "Modern MERN Starter",
    category: "Web",
    tier: "Free + Pro",
    status: "coming-soon",
    description:
      "Lorem ipsum dolor sit amet. [Placeholder] TypeScript MERN starter with roles, audit logs, Docker and CI.",
    stack: ["MongoDB", "Express", "React", "Node", "TypeScript"],
    githubHref: GITHUB_PLACEHOLDER,
    featured: true,
  },
  {
    slug: "expo-node-starter",
    name: "Expo + Node Starter",
    category: "Mobile",
    tier: "Pro",
    status: "coming-soon",
    description:
      "Lorem ipsum dolor sit amet. [Placeholder] Expo app wired to your own Node / Express API instead of a hosted BaaS.",
    stack: ["Expo", "React Native", "Express", "TypeScript"],
    featured: true,
  },
  {
    slug: "mcp-server-starter",
    name: "MCP Server Starter",
    category: "AI",
    tier: "Free",
    status: "coming-soon",
    description:
      "Lorem ipsum dolor sit amet. [Placeholder] Minimal Model Context Protocol server scaffold in TypeScript.",
    stack: ["Node", "TypeScript", "MCP"],
  },
  {
    slug: "marketing-site-kit",
    name: "Next.js Marketing Site Kit",
    category: "Web",
    tier: "Free",
    status: "coming-soon",
    description:
      "Lorem ipsum dolor sit amet. [Placeholder] Token-driven marketing site starter, the same base as this site.",
    stack: ["Next.js", "Tailwind v4", "TypeScript"],
  },
];

export const templateCategories = ["All", "AI", "Web", "Mobile"] as const;
export type TemplateFilter = (typeof templateCategories)[number];
