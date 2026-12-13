import { cn } from "@/lib/cn";

/** Bernalforge orbital-ring mark (original artwork). */
export function Emblem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={cn("size-8", className)} fill="none">
      <circle cx="20" cy="20" r="14" className="stroke-accent" strokeWidth="2.2" strokeDasharray="17 5" strokeLinecap="round" />
      <ellipse cx="20" cy="20" rx="18" ry="6.5" className="stroke-accent-2" strokeWidth="1.4" opacity="0.85" transform="rotate(-28 20 20)" />
      <circle cx="20" cy="20" r="5.5" className="fill-accent" />
      <circle cx="20" cy="20" r="2.4" className="fill-core" />
    </svg>
  );
}
