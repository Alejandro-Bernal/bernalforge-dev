import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/Container";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { ButtonLink, Card, Placeholder } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Tell us about your project"
        body="Lorem ipsum dolor sit amet, consectetur adipiscing elit. [Placeholder] Reply-time promise goes here."
      />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <ContactForm />
          <aside>
            <Card>
              <h2 className="text-lg font-semibold text-text">Prefer a call?</h2>
              <p className="mt-2 text-sm text-text-muted">
                <Placeholder>Book a free intro call via Cal.com once your link is set in src/data/site.ts.</Placeholder>
              </p>
              <ButtonLink href={site.calUrl} variant="secondary" className="mt-5" external>
                Book a call <Icon name="external" className="size-4" />
              </ButtonLink>
            </Card>
          </aside>
        </div>
      </Section>
    </>
  );
}
