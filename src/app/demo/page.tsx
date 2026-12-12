import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/Container";
import { DemoConsole } from "@/components/DemoConsole";

export const metadata: Metadata = { title: "Demo" };

export default function DemoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Interactive demo"
        title="Forge Console preview"
        body="A small, self-contained taste of the AI control panel idea: simulated chat, a live token budget and a theme accent switcher. No API keys required."
      />
      <Section>
        <div className="mx-auto max-w-3xl">
          <DemoConsole />
          <p className="mt-4 text-sm text-text-muted">
            Everything on this page runs in your browser with canned replies. Nothing is sent to any AI provider.
          </p>
        </div>
      </Section>
    </>
  );
}
