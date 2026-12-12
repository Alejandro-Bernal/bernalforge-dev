import Link from "next/link";
import { Icon } from "@/components/Icon";
import type { Service } from "@/data/services";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href="/services"
      className="group flex h-full flex-col rounded-lg border border-border bg-surface p-6 transition-colors hover:border-accent"
    >
      <span className="inline-flex size-11 items-center justify-center rounded-md bg-accent-muted text-accent">
        <Icon name={service.icon} className="size-6" />
      </span>
      <h3 className="mt-5 text-lg font-semibold text-text">{service.title}</h3>
      <p className="mt-2 flex-1 text-sm text-text-muted">{service.summary}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
        Learn more <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
