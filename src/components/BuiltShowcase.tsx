"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/Icon";
import { MoltenCard } from "@/components/MoltenCard";
import { Badge } from "@/components/ui";
import { buildFilters, statusLabel, type Build, type BuildFilter } from "@/data/templates";
import { cn } from "@/lib/cn";

export function BuiltShowcase({ builds }: { builds: Build[] }) {
  const [filter, setFilter] = useState<BuildFilter>("All");
  const visible = filter === "All" ? builds : builds.filter((b) => b.category === filter);

  return (
    <div>
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
        {buildFilters.map((cat) => {
          const active = cat === filter;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(cat)}
              className={cn(
                "rounded-full border px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-wider transition-colors",
                active ? "border-accent bg-accent text-accent-fg" : "border-border bg-surface/60 text-text-muted hover:border-accent/60 hover:text-text",
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">Showing {visible.length} projects</p>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2">
        {visible.map((b) => (
          <MoltenCard key={b.slug} as="li" className="flex flex-col p-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="signal">{b.category}</Badge>
              <Badge tone={b.status === "in-progress" ? "neutral" : "accent"}>{statusLabel[b.status]}</Badge>
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold text-text">{b.name}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">{b.description}</p>
            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
              {b.stack.map((s) => (
                <li key={s} className="rounded-sm border border-border bg-bg/50 px-2 py-0.5 font-mono text-[0.7rem] text-text-muted">{s}</li>
              ))}
            </ul>
            {(b.demoHref || b.githubHref) && (
              <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
                {b.demoHref && (
                  <Link href={b.demoHref} className="inline-flex items-center gap-1.5 text-accent hover:underline">
                    Try it live <Icon name="arrow" className="size-4" />
                  </Link>
                )}
                {b.githubHref && (
                  <a href={b.githubHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-text-muted hover:text-text">
                    <Icon name="github" className="size-4" /> Source
                  </a>
                )}
              </div>
            )}
          </MoltenCard>
        ))}
      </ul>
    </div>
  );
}
