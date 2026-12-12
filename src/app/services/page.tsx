import type { Metadata } from "next";
import { CtaBanner } from "@/components/CtaBanner";
import { PageHeader, Section, SectionHeading } from "@/components/Container";
import { Icon } from "@/components/Icon";
import { Card, Placeholder } from "@/components/ui";
import { faqs } from "@/data/faq";
import { services } from "@/data/services";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Productized engineering services"
        body="Lorem ipsum dolor sit amet, consectetur adipiscing elit. [Placeholder] Scope, timelines and prices below are drafts."
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          {services.map((s) => (
            <Card key={s.slug} className="flex flex-col">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-11 items-center justify-center rounded-md bg-accent-muted text-accent">
                  <Icon name={s.icon} className="size-6" />
                </span>
                <h2 className="text-xl font-semibold text-text">{s.title}</h2>
              </div>
              <p className="mt-4 text-text-muted">{s.summary}</p>
              <ul className="mt-5 space-y-2 text-sm text-text-muted">
                {s.scope.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Icon name="check" className="mt-0.5 size-4 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-5 text-sm">
                <div>
                  <dt className="text-text-muted">Timeline</dt>
                  <dd className="mt-1 font-medium text-text"><Placeholder>{s.timeline}</Placeholder></dd>
                </div>
                <div>
                  <dt className="text-text-muted">Starting at</dt>
                  <dd className="mt-1 font-medium text-text"><Placeholder>{s.startingPrice}</Placeholder></dd>
                </div>
              </dl>
            </Card>
          ))}
        </div>
      </Section>

      <Section muted>
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
        <div className="mt-10 max-w-3xl divide-y divide-border rounded-lg border border-border bg-surface">
          {faqs.map((f) => (
            <details key={f.question} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-text [&::-webkit-details-marker]:hidden">
                {f.question}
                <span aria-hidden="true" className="text-xl text-accent transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-text-muted">{f.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
