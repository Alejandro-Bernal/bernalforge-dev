import Link from "next/link";
import { Badge, ButtonLink } from "@/components/ui";
import type { Template } from "@/data/templates";

export function TemplateCard({ template }: { template: Template }) {
  const soon = template.status === "coming-soon";
  return (
    <article className="flex h-full flex-col rounded-lg border border-border bg-surface p-6">
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="accent">{template.category}</Badge>
        <Badge tone={template.tier === "Pro" ? "warning" : "neutral"}>{template.tier}</Badge>
        {soon ? <Badge tone="warning">Coming soon</Badge> : <Badge tone="accent">Free preview</Badge>}
      </div>
      <h3 className="mt-4 text-lg font-semibold text-text">{template.name}</h3>
      <p className="mt-2 flex-1 text-sm text-text-muted">{template.description}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
        {template.stack.map((s) => (
          <li key={s} className="rounded-sm border border-border bg-surface-muted px-2 py-0.5 font-mono text-xs text-text-muted">
            {s}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-2">
        {template.demoHref && (
          <ButtonLink href={template.demoHref} variant="primary" className="px-4 py-2">
            Live demo
          </ButtonLink>
        )}
        {template.githubHref && (
          <ButtonLink href={template.githubHref} variant="secondary" className="px-4 py-2" external>
            GitHub
          </ButtonLink>
        )}
        {!template.demoHref && !template.githubHref && (
          <Link href="/contact" className="text-sm font-semibold text-accent hover:underline">
            Get notified
          </Link>
        )}
      </div>
    </article>
  );
}
