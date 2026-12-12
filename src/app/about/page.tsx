import type { Metadata } from "next";
import { PageHeader, Section, SectionHeading } from "@/components/Container";
import { Icon } from "@/components/Icon";
import { Badge, ButtonLink, Card } from "@/components/ui";
import { techStack } from "@/data/about";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A small studio with senior engineering habits"
        body="Lorem ipsum dolor sit amet, consectetur adipiscing elit. [Placeholder] Company overview and mission go here."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Story" title="Why Bernalforge exists" />
            <div className="mt-6 space-y-4 text-text-muted">
              <p>[Placeholder] Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
              <p>[Placeholder] Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
            </div>
          </div>
          <Card>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">Founder</p>
            <h2 className="mt-2 text-2xl font-bold text-text">Alejandro &ldquo;Moose&rdquo; Bernal Cruz</h2>
            <p className="mt-1 text-sm text-text-muted">Los Angeles, CA</p>
            <p className="mt-4 text-text-muted">
              [Placeholder] Lorem ipsum dolor sit amet, consectetur adipiscing elit. Short founder bio goes here.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={site.portfolio} external>
                View portfolio <Icon name="external" className="size-4" />
              </ButtonLink>
              <ButtonLink href={site.github} variant="secondary" external>
                <Icon name="github" className="size-4" /> GitHub
              </ButtonLink>
            </div>
          </Card>
        </div>
      </Section>

      <Section muted>
        <SectionHeading eyebrow="Stack" title="Core technologies" />
        <ul className="mt-8 flex flex-wrap gap-3">
          {techStack.map((t) => (
            <li key={t}>
              <Badge tone="accent" className="px-4 py-1.5 text-sm">{t}</Badge>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
