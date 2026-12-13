import type { Subject } from "@/lib/contact";

/**
 * Services & packages shown in the #services section.
 * Edit titles, prices and bullets here. Set priceIsPlaceholder to false once
 * a price is final so the [Placeholder] tag disappears.
 */

export const consultation = {
  title: "Free 1-Hour Virtual Consultation",
  price: "$0",
  priceNote: "Always free",
  body: "Bring your idea, architecture, or bottleneck. Walk away with a clear plan, zero obligation.",
  points: [
    "One focused hour over video, one-on-one with the founder",
    "Architecture, stack and scope sanity check",
    "Honest next steps, even if that means not hiring us",
  ],
  subject: "free-consultation" as Subject,
};

export type ServicePackage = {
  slug: string;
  title: string;
  summary: string;
  startingAt: string;
  /** true = render a [Placeholder] tag next to the price */
  priceIsPlaceholder: boolean;
  includes: string[];
  subject: Subject;
  featured?: boolean;
};

export const packages: ServicePackage[] = [
  {
    slug: "readiness-audit",
    title: "Production Readiness Audit",
    summary: "A senior review of your app before launch or scale: security, reliability, CI/CD and cost.",
    startingAt: "$750",
    priceIsPlaceholder: true,
    includes: ["Codebase & architecture review", "CI/CD, infra and observability check", "Prioritized fix list & runbook"],
    subject: "readiness-audit",
  },
  {
    slug: "ai-sprint",
    title: "AI Integration & Control Panel Sprint",
    summary: "Ship AI features your customers trust, with usage meters, budgets and guardrails built in.",
    startingAt: "$3,500",
    priceIsPlaceholder: true,
    includes: ["LLM provider integration & streaming", "Usage, budgets and rate limits", "Admin control panel"],
    subject: "ai-integration",
    featured: true,
  },
  {
    slug: "mvp-build",
    title: "Custom Web / Mobile MVP Build",
    summary: "From idea to a production-ready MVP on a modern MERN / Next.js / Expo stack.",
    startingAt: "$10,000",
    priceIsPlaceholder: true,
    includes: ["Product scoping & architecture", "Web and/or mobile app + API", "Deployment, CI/CD and handoff"],
    subject: "custom-app",
  },
  {
    slug: "retainer",
    title: "Retainer / Fractional Senior Engineering",
    summary: "Ongoing senior engineering and technical leadership without a full-time hire.",
    startingAt: "Custom",
    priceIsPlaceholder: true,
    includes: ["Reserved monthly hours", "Architecture & code reviews", "Team mentoring and delivery support"],
    subject: "general",
  },
];
