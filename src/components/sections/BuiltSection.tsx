import Link from "next/link";
import { BuiltShowcase } from "@/components/BuiltShowcase";
import { Section, SectionHeading } from "@/components/Container";
import { DemoConsole } from "@/components/DemoConsole";
import { Icon } from "@/components/Icon";
import { builds } from "@/data/templates";

export function BuiltSection() {
  return (
    <Section id="built" labelledBy="built-title">
      <SectionHeading
        index="03"
        eyebrow="Built by the Forge"
        id="built-title"
        title="Working software, not mockups."
        body="Starters, kits and tools forged in-house. Filter by category, then try the Forge Console live below."
      />
      <div className="mt-12">
        <BuiltShowcase builds={builds} />
      </div>

      <div id="console" className="mt-16 scroll-mt-24">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal">Live preview</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-text">Forge Console</h3>
          </div>
          <Link href="/demo" className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
            Open full screen <Icon name="external" className="size-4" />
          </Link>
        </div>
        <DemoConsole compact />
        <p className="mt-3 text-xs text-text-muted">Runs entirely in your browser with simulated replies. No API keys, nothing sent anywhere.</p>
      </div>
    </Section>
  );
}
