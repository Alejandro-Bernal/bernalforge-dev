import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8", className)}>{children}</div>;
}

export function Section({
  children,
  className,
  id,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("relative py-20 sm:py-28", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  body,
  id,
  align = "left",
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  body?: ReactNode;
  id?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-signal">
        {index && <span className="text-text-muted">{index} · </span>}
        {eyebrow}
      </p>
      <h2 id={id} className="mt-4 font-display text-3xl font-semibold tracking-tight text-text sm:text-5xl">
        {title}
      </h2>
      {body && <p className="mt-5 text-lg leading-relaxed text-text-muted">{body}</p>}
    </div>
  );
}

export function PageHeader({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <div className="relative overflow-hidden border-b border-border">
      <div className="bg-stars pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="bg-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative py-16 sm:py-20">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-signal">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-text sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-text-muted">{body}</p>
      </Container>
    </div>
  );
}
