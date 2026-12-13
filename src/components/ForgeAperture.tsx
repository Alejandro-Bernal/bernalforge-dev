import { cn } from "@/lib/cn";

/**
 * Concentric, slowly counter-rotating segmented rings around a molten core.
 * Pure SVG + CSS keyframes (.orbit-spin*), disabled by prefers-reduced-motion.
 */
export function ForgeAperture({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none", className)}>
      <div className="relative size-full">
        <div className="forge-core absolute inset-[28%] rounded-full" />

        <svg viewBox="0 0 400 400" className="orbit-spin absolute inset-0 size-full" fill="none">
          <circle cx="200" cy="200" r="196" className="stroke-border" strokeWidth="1" />
          <circle cx="200" cy="200" r="188" className="stroke-accent" strokeWidth="1.5" strokeDasharray="120 26 40 26" strokeLinecap="round" opacity="0.55" />
          <circle cx="200" cy="12" r="3" className="fill-accent" />
          <circle cx="388" cy="200" r="2" className="fill-signal" />
        </svg>

        <svg viewBox="0 0 400 400" className="orbit-spin-rev absolute inset-[9%] size-[82%]" fill="none">
          <circle cx="200" cy="200" r="190" className="stroke-accent-2" strokeWidth="2" strokeDasharray="60 18" opacity="0.45" />
          <circle cx="200" cy="200" r="172" className="stroke-text-muted" strokeWidth="5" strokeDasharray="1.5 11" opacity="0.35" />
          <circle cx="10" cy="200" r="3.5" className="fill-accent-2" />
        </svg>

        <svg viewBox="0 0 400 400" className="orbit-spin-fast absolute inset-[20%] size-[60%]" fill="none">
          <circle cx="200" cy="200" r="188" className="stroke-accent" strokeWidth="1.2" strokeDasharray="220 40 12 40" opacity="0.6" />
          <circle cx="200" cy="200" r="160" className="stroke-signal" strokeWidth="1" strokeDasharray="4 14" opacity="0.4" />
        </svg>
      </div>
    </div>
  );
}
