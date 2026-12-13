import { Section, SectionHeading } from "@/components/Container";
import { Icon } from "@/components/Icon";
import { MoltenCard } from "@/components/MoltenCard";
import { SubjectLink } from "@/components/SubjectLink";
import { Badge, Placeholder, buttonClass } from "@/components/ui";
import { consultation, packages } from "@/data/services";
import { cn } from "@/lib/cn";

export function ServicesSection() {
  return (
    <Section id="services" labelledBy="services-title" className="border-y border-border bg-surface/30">
      <SectionHeading
        index="02"
        eyebrow="Services & Packages"
        id="services-title"
        title="Clear packages. Transparent starting prices."
        body="Every engagement starts with a free consultation, then a fixed scope and timeline before any work begins."
      />

      {/* Featured: free consultation */}
      <MoltenCard className="mt-14 overflow-hidden border-accent/40">
        <div className="bg-glow pointer-events-none absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
        <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <Badge tone="accent"><Icon name="video" className="size-3.5" /> Always free</Badge>
            <h3 className="mt-4 font-display text-2xl font-semibold text-text sm:text-3xl">{consultation.title}</h3>
            <p className="mt-3 max-w-xl text-lg text-text-muted">{consultation.body}</p>
            <ul className="mt-6 space-y-2.5">
              {consultation.points.map((pt) => (
                <li key={pt} className="flex gap-2.5 text-sm text-text">
                  <Icon name="check" className="mt-0.5 size-4 shrink-0 text-accent" /> {pt}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-start gap-5 rounded-lg border border-border bg-bg/50 p-6 lg:items-center lg:text-center">
            <p>
              <span className="font-display text-6xl font-semibold text-molten">{consultation.price}</span>
              <span className="mt-1 block font-mono text-xs uppercase tracking-[0.2em] text-text-muted">{consultation.priceNote} · 60 min</span>
            </p>
            <SubjectLink subject={consultation.subject} className={buttonClass("primary", "w-full px-6 py-3")}>
              Book Your Free Consult <Icon name="arrow" className="size-4" />
            </SubjectLink>
          </div>
        </div>
      </MoltenCard>

      {/* Packages */}
      <ul className="mt-8 grid gap-6 md:grid-cols-2">
        {packages.map((p) => (
          <MoltenCard key={p.slug} as="li" className="flex flex-col p-7">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-xl font-semibold text-text">{p.title}</h3>
              {p.featured && <Badge tone="signal">Popular</Badge>}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">{p.summary}</p>
            <p className="mt-6 flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-text-muted">Starting at</span>
              {p.priceIsPlaceholder ? (
                <Placeholder><span className="font-display text-3xl font-semibold text-text">{p.startingAt}</span></Placeholder>
              ) : (
                <span className="font-display text-3xl font-semibold text-text">{p.startingAt}</span>
              )}
            </p>
            <ul className="mt-6 flex-1 space-y-2.5 border-t border-border pt-6">
              {p.includes.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm text-text">
                  <Icon name="check" className="mt-0.5 size-4 shrink-0 text-accent" /> {item}
                </li>
              ))}
            </ul>
            <SubjectLink subject={p.subject} className={cn(buttonClass("secondary", "mt-7 w-full"))}>
              Discuss this package <Icon name="arrow" className="size-4" />
            </SubjectLink>
          </MoltenCard>
        ))}
      </ul>
    </Section>
  );
}
