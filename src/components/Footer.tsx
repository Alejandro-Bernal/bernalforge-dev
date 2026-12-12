import Link from "next/link";
import { Container } from "@/components/Container";
import { Icon } from "@/components/Icon";
import { navLinks, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-muted">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="text-lg font-bold text-text">{site.name}</p>
            <p className="mt-3 max-w-sm text-sm text-text-muted">{site.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <p className="text-sm font-semibold text-text">Navigate</p>
            <ul className="mt-3 space-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-text-muted hover:text-text">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-sm font-semibold text-text">Elsewhere</p>
            <ul className="mt-3 space-y-2 text-sm">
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
        <p className="mt-10 border-t border-border pt-6 text-sm text-text-muted">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
