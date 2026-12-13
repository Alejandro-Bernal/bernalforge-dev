import Link from "next/link";
import { Container } from "@/components/Container";
import { Emblem } from "@/components/Emblem";
import { Icon } from "@/components/Icon";
import { sectionLinks, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/40">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <p className="flex items-center gap-2.5 font-display text-lg font-semibold text-text">
              <Emblem /> {site.name}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-text-muted">{site.tagline}</p>
            <p className="mt-3 font-mono text-xs text-text-muted">{site.location}</p>
          </div>
          <nav aria-label="Footer">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal">Navigate</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {sectionLinks.map((l) => (
                <li key={l.id}>
                  <Link href={"/#" + l.id} className="text-text-muted hover:text-text">{l.label}</Link>
                </li>
              ))}
              <li><Link href="/demo" className="text-text-muted hover:text-text">Forge Console demo</Link></li>
              <li><Link href="/privacy" className="text-text-muted hover:text-text">Privacy</Link></li>
            </ul>
          </nav>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal">Elsewhere</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-text-muted hover:text-text">
                  <Icon name="github" className="size-4" /> GitHub
                </a>
              </li>
              <li>
                <a href={site.portfolio} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-text-muted hover:text-text">
                  <Icon name="external" className="size-4" /> Founder portfolio
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-text-muted sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="font-mono">Forged in Los Angeles.</p>
        </div>
      </Container>
    </footer>
  );
}
