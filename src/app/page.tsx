import Link from "next/link";
import { Container, Section, SectionHeading } from "@/components/Container";
import { CtaBanner } from "@/components/CtaBanner";
import { Icon } from "@/components/Icon";
import { ServiceCard } from "@/components/ServiceCard";
import { TemplateCard } from "@/components/TemplateCard";
import { ButtonLink } from "@/components/ui";
import { processSteps } from "@/data/process";
import { services } from "@/data/services";
import { templates } from "@/data/templates";

export default function HomePage() {
  const featured = templates.filter((t) => t.featured);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="bg-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <Container className="relative py-20 sm:py-28 lg:py-32">
          <p className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-text-muted">
            Web · Mobile · AI
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-text sm:text-6xl">
            Templates and custom software, <span className="text-accent">forged to ship.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-text-muted">
            Bernalforge builds production-ready Web, Mobile and AI templates, plus custom software engineering for teams
            that need it done well. [Placeholder] Replace with your final value proposition.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/services">
              Explore Services <Icon name="arrow" className="size-4" />
            </ButtonLink>
            <ButtonLink href="/templates" variant="secondary">
              Browse Free Templates
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Services */}
      <Section>
        <SectionHeading
          eyebrow="Services"
          title="What we build"
          body="Lorem ipsum dolor sit amet, consectetur adipiscing elit. [Placeholder] Short intro to the service lineup."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </Section>

      {/* Featured templates */}
      <Section muted>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Templates"
            title="Featured templates"
            body="Free to use, with small live demos. [Placeholder] Replace with your final copy."
          />
          <div className="flex gap-4 text-sm font-semibold">
            <Link href="/templates" className="text-accent hover:underline">All templates</Link>
            <Link href="/demo" className="text-accent hover:underline">Try the demo</Link>
          </div>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((t) => (
            <TemplateCard key={t.slug} template={t} />
          ))}
        </div>
      </Section>

      {/* Process */}
      <Section>
        <SectionHeading eyebrow="Process" title="How we work" body="Lorem ipsum dolor sit amet, consectetur adipiscing elit. [Placeholder]" />
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <li key={step.title} className="rounded-lg border border-border bg-surface p-6">
              <span className="font-mono text-sm font-semibold text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-semibold text-text">{step.title}</h3>
              <p className="mt-2 text-sm text-text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBanner />
    </>
  );
}
