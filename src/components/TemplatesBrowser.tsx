"use client";

import { useState } from "react";
import { TemplateCard } from "@/components/TemplateCard";
import { templateCategories, type Template, type TemplateFilter } from "@/data/templates";
import { cn } from "@/lib/cn";

export function TemplatesBrowser({ templates }: { templates: Template[] }) {
  const [filter, setFilter] = useState<TemplateFilter>("All");
  const visible = filter === "All" ? templates : templates.filter((t) => t.category === filter);

  return (
    <div>
      <div role="group" aria-label="Filter templates by category" className="flex flex-wrap gap-2">
        {templateCategories.map((cat) => {
          const active = cat === filter;
          const count = cat === "All" ? templates.length : templates.filter((t) => t.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(cat)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                active
                  ? "border-accent bg-accent text-accent-fg"
                  : "border-border bg-surface text-text-muted hover:bg-surface-muted hover:text-text",
              )}
            >
              {cat} <span className="opacity-70">({count})</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} templates
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((t) => (
          <TemplateCard key={t.slug} template={t} />
        ))}
      </div>
      {visible.length === 0 && <p className="mt-8 text-text-muted">No templates in this category yet.</p>}
    </div>
  );
}
