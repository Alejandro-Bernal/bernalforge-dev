export const site = {
  name: "Bernalforge",
  url: "https://bernalforge.dev",
  tagline: "Custom web, mobile, and AI software, forged for production.",
  description:
    "Bernalforge is an independent engineering studio building custom web, mobile and AI software. Every project starts with a free 1-hour virtual consultation.",
  founder: "Alejandro \u201cMoose\u201d Bernal Cruz",
  location: "Los Angeles, CA · Pacific Time",
  github: "https://github.com/Alejandro-Bernal",
  portfolio: "https://moose-os.bernalforge.dev",
  // [Placeholder] Replace with your real Cal.com booking link.
  calUrl: "https://cal.com",
} as const;

/** One-page sections (anchors on "/"). */
export const sectionLinks = [
  { id: "forge", label: "The Forge" },
  { id: "services", label: "Services & Packages" },
  { id: "built", label: "Built by the Forge" },
  { id: "contact", label: "Contact" },
] as const;
