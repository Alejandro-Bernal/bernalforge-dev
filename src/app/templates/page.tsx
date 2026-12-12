import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/Container";
import { TemplatesBrowser } from "@/components/TemplatesBrowser";
import { templates } from "@/data/templates";

export const metadata: Metadata = { title: "Templates" };

export default function TemplatesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Templates"
        title="Free-to-use templates for Web, Mobile and AI"
        body="Lorem ipsum dolor sit amet, consectetur adipiscing elit. [Placeholder] Pro tiers add extra features and support."
      />
      <Section>
        <TemplatesBrowser templates={templates} />
      </Section>
    </>
  );
}
