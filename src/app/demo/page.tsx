import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { DemoConsole } from "@/components/DemoConsole";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Forge Console demo",
  description: "A live, in-browser preview of the Forge Console: simulated AI chat, token budget meter and accent switcher.",
};

export default function DemoPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="bg-stars pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="bg-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative py-12 sm:py-16">
        <Link href="/#built" className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-text">
          <Icon name="arrow" className="size-4 rotate-180" /> Back to Built by the Forge
        </Link>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal">Live preview</p>
            <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-text sm:text-5xl">Forge Console</h1>
          </div>
          <p className="max-w-md text-sm text-text-muted">Simulated chat, a live token budget and an accent switcher. Runs in your browser; no API keys, nothing sent anywhere.</p>
        </div>
        <div className="mt-8">
          <DemoConsole />
        </div>
      </Container>
    </div>
  );
}
