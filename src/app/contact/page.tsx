import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/Container";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { ButtonLink, Card } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Bernalforge about your project: custom software, AI integration, template licensing or a production readiness audit.",
};

const steps = [
  { title: "Review within 24h", body: "We read your inquiry and reply with questions or next steps, typically within 1 business day." },
  { title: "20-min scoping call", body: "A short call to understand goals, constraints, stack and success criteria." },
  { title: "Fixed scope & timeline proposal", body: "You get a clear written proposal with deliverables, timeline and price." },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Tell us about your project"
        body="Share a few details and we will get back to you with next steps. Prefer to talk? Book a quick call instead."
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-12">
          {/* Left column */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-text">Let&apos;s build something that ships</h2>
              <p className="mt-3 text-text-muted">
                Whether you need custom software, AI wired into your product, a template license or a production
                readiness review, start here.
              </p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-text-muted">
                <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
                Typically replies within 1 business day · Los Angeles, PT
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">What happens next</h3>
              <ol className="mt-4 space-y-5 border-l border-border pl-6">
                {steps.map((s, i) => (
                  <li key={s.title} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[2.2rem] top-0 inline-flex size-7 items-center justify-center rounded-full border border-border bg-surface font-mono text-xs font-semibold text-accent"
                    >
                      {i + 1}
                    </span>
                    <p className="font-semibold text-text">{s.title}</p>
                    <p className="mt-1 text-sm text-text-muted">{s.body}</p>
                  </li>
                ))}
              </ol>
            </div>

            <Card>
              <h3 className="text-lg font-semibold text-text">Prefer a call?</h3>
              <p className="mt-2 text-sm text-text-muted">
                Skip the form and grab a 20-minute intro slot that works for you.
                {/* [Placeholder] Replace site.calUrl in src/data/site.ts with your real Cal.com link. */}
              </p>
              <ButtonLink href={site.calUrl} variant="secondary" className="mt-5" external>
                Book a call on Cal.com <Icon name="external" className="size-4" />
              </ButtonLink>
            </Card>
          </div>

          {/* Right column */}
          <div>
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
