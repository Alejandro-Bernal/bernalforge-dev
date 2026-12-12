import type { IconName } from "@/components/Icon";

export type Service = {
  slug: string;
  title: string;
  summary: string;
  icon: IconName;
  scope: string[];
  /** [Placeholder] values: replace with your real numbers. */
  timeline: string;
  startingPrice: string;
};

export const services: Service[] = [
  {
    slug: "full-stack-mern",
    title: "Full-Stack & MERN Engineering",
    summary:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Typed APIs, clean data models and a UI your team can maintain.",
    icon: "code",
    scope: [
      "Lorem ipsum scope item: product discovery and architecture",
      "Lorem ipsum scope item: React / Next.js front end",
      "Lorem ipsum scope item: Node, Express and MongoDB back end",
      "Lorem ipsum scope item: auth, roles and testing",
    ],
    timeline: "X–Y weeks",
    startingPrice: "$X,XXX",
  },
  {
    slug: "ai-integration",
    title: "AI Integration & Control Panels",
    summary:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Wire LLMs into your product with usage meters, budgets and approvals.",
    icon: "spark",
    scope: [
      "Lorem ipsum scope item: provider integration and streaming",
      "Lorem ipsum scope item: per-customer usage and budgets",
      "Lorem ipsum scope item: approval flows and audit logs",
      "Lorem ipsum scope item: evaluation and prompt tooling",
    ],
    timeline: "X–Y weeks",
    startingPrice: "$X,XXX",
  },
  {
    slug: "mobile-backends",
    title: "Mobile Apps & Backends",
    summary:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. React Native / Expo apps backed by your own Node API.",
    icon: "phone",
    scope: [
      "Lorem ipsum scope item: Expo app architecture",
      "Lorem ipsum scope item: API and push notification setup",
      "Lorem ipsum scope item: store build and release pipeline",
      "Lorem ipsum scope item: analytics and crash reporting",
    ],
    timeline: "X–Y weeks",
    startingPrice: "$X,XXX",
  },
  {
    slug: "production-readiness",
    title: "Production Readiness & DevOps",
    summary:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. CI/CD, containers, observability and runbooks before launch day.",
    icon: "shield",
    scope: [
      "Lorem ipsum scope item: CI/CD pipelines",
      "Lorem ipsum scope item: Docker and infrastructure automation",
      "Lorem ipsum scope item: monitoring and alerting",
      "Lorem ipsum scope item: runbooks and incident templates",
    ],
    timeline: "X–Y weeks",
    startingPrice: "$X,XXX",
  },
];
