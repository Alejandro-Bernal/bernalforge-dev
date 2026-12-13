import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 disabled:cursor-not-allowed";
const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-linear-to-b from-accent to-accent-2 text-accent-fg shadow-[0_0_0_1px_color-mix(in_oklab,var(--accent)_60%,transparent),0_10px_30px_-10px_var(--accent)] hover:brightness-110",
  secondary: "border border-input-border/70 bg-surface/60 text-text backdrop-blur hover:border-accent hover:text-text",
  ghost: "text-text hover:bg-surface-muted",
};

export function buttonClass(variant: ButtonVariant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  external?: boolean;
}) {
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClass(variant, className)}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass(variant, className)}>
      {children}
    </Link>
  );
}

type BadgeTone = "neutral" | "accent" | "signal" | "warning";
const tones: Record<BadgeTone, string> = {
  neutral: "border border-border bg-surface-muted text-text-muted",
  accent: "border border-accent/40 bg-accent-muted text-accent",
  signal: "border border-signal/40 bg-signal/10 text-signal",
  warning: "bg-warning text-warning-fg",
};

export function Badge({ children, tone = "neutral", className }: { children: ReactNode; tone?: BadgeTone; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[0.7rem] font-medium uppercase tracking-wider", tones[tone], className)}>
      {children}
    </span>
  );
}

/** Marks a value Moose still has to confirm (edit in src/data/). */
export function Placeholder({ children }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      {children}
      <span className="rounded-sm bg-warning px-1.5 py-0.5 font-mono text-[0.6rem] font-semibold uppercase tracking-wide text-warning-fg">
        [Placeholder]
      </span>
    </span>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-lg border border-border bg-surface p-6", className)}>{children}</div>;
}
