import { Section, SectionHeading } from "@/components/Container";
import { Icon, type IconName } from "@/components/Icon";
import { MoltenCard } from "@/components/MoltenCard";
import { site } from "@/data/site";

const pillars: Array<{ icon: IconName; title: string; body: string }> = [
  { icon: "bolt", title: "Direct founder access", body: "You work with the engineer who designs and ships your product, not a hand-off chain." },
  { icon: "shield", title: "Production-first", body: "Testing, CI/CD, observability and security are part of the build, not an afterthought." },
  { icon: "code", title: "You own the code", body: "Clean, documented TypeScript in your repository, ready for your team to extend." },
];

const readout: Array<[string, string]> = [
  ["stack.web", "MERN · Next.js · TypeScript"],
  ["stack.mobile", "React Native · Expo"],
  ["stack.ai", "LLM APIs · agents · RAG"],
  ["stack.ops", "Docker · CI/CD · cloud"],
  ["mode", "fixed-scope or retainer"],
  ["location", "Los Angeles · PT · remote"],
];

export function ForgeSection() {
  return (
    <Section id="forge" labelledBy="forge-title">
      <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <SectionHeading
            index="01"
            eyebrow="What is the Forge?"
            id="forge-title"
            title={<>An independent studio for software that has to <span className="text-molten">hold up</span>.</>}
            body={
              <>
                Bernalforge is a senior engineering studio for full-stack, MERN, mobile, DevOps and AI work, built
                directly with founder{" "}
                <a href={site.portfolio} target="_blank" rel="noopener noreferrer" className="font-medium text-text underline decoration-accent/60 underline-offset-4 hover:decoration-accent">
                  {site.founder}
                </a>
                . From first architecture sketch to production deploy, every line is forged with care.
              </>
            }
          />
          <ul className="mt-10 space-y-5">
            {pillars.map((p) => (
              <li key={p.title} className="flex gap-4">
                <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-accent/30 bg-accent-muted text-accent">
                  <Icon name={p.icon} />
                </span>
                <div>
                  <p className="font-display font-semibold text-text">{p.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-text-muted">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <MoltenCard className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-accent" />
              <span className="size-2.5 rounded-full bg-accent-2/70" />
              <span className="size-2.5 rounded-full bg-text-muted/40" />
            </div>
            <p className="font-mono text-xs text-text-muted">crucible.readout</p>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs text-signal">
              <span className="size-1.5 rounded-full bg-signal" aria-hidden="true" /> online
            </p>
          </div>
          <dl className="space-y-3 p-5 font-mono text-[0.8rem] sm:p-6 sm:text-sm">
            {readout.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-3 sm:grid-cols-[8.5rem_1fr]">
                <dt className="text-signal">{k}</dt>
                <dd className="text-text">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="border-t border-border px-5 py-3 font-mono text-xs text-text-muted sm:px-6">
            <span className="text-accent">$</span> forge --ship <span className="text-text">production</span>
            <span className="ml-1 inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-accent motion-reduce:animate-none" aria-hidden="true" />
          </div>
        </MoltenCard>
      </div>
    </Section>
  );
}
