import { ContactForm } from "@/components/ContactForm";
import { Section, SectionHeading } from "@/components/Container";
import { Icon, type IconName } from "@/components/Icon";
import { MoltenCard } from "@/components/MoltenCard";
import { ButtonLink, Placeholder } from "@/components/ui";
import { site } from "@/data/site";

const facts: Array<{ icon: IconName; label: string; value: string }> = [
  { icon: "video", label: "Consultation", value: "Free 1-hour virtual call, always" },
  { icon: "clock", label: "Response time", value: "Replies within 24 hours on business days" },
  { icon: "pin", label: "Based in", value: "Los Angeles · Pacific Time (PT)" },
];

export function ContactSection() {
  return (
    <Section id="contact" labelledBy="contact-title" className="border-t border-border bg-surface/30">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div>
          <SectionHeading
            index="04"
            eyebrow="Reach out"
            id="contact-title"
            title="Bring your idea to the Forge."
            body="Tell me briefly what you are building. I will reply with next steps and a time for your free 1-hour consultation."
          />
          <ul className="mt-10 space-y-5">
            {facts.map((f) => (
              <li key={f.label} className="flex gap-4">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-accent">
                  <Icon name={f.icon} />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-text-muted">{f.label}</p>
                  <p className="mt-1 text-text">{f.value}</p>
                </div>
              </li>
            ))}
          </ul>
          <MoltenCard className="mt-10 p-6">
            <p className="font-display text-lg font-semibold text-text">Prefer to pick a time now?</p>
            <p className="mt-2 text-sm text-text-muted">
              Grab a slot for your free consultation directly on the calendar.{" "}
              {/* Set site.calUrl in src/data/site.ts to your real Cal.com link. */}
              <Placeholder />
            </p>
            <ButtonLink href={site.calUrl} variant="secondary" className="mt-5" external>
              <Icon name="calendar" className="size-4" /> Book on Cal.com
            </ButtonLink>
          </MoltenCard>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
