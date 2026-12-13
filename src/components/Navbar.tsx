"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Emblem } from "@/components/Emblem";
import { Icon } from "@/components/Icon";
import { SubjectLink } from "@/components/SubjectLink";
import { ThemeToggle } from "@/components/ThemeToggle";
import { buttonClass } from "@/components/ui";
import { sectionLinks, site } from "@/data/site";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const current = pathname === "/" ? active : "";

  // Highlight the section in view (home page only).
  useEffect(() => {
    if (pathname !== "/") return;
    const els = sectionLinks.map((l) => document.getElementById(l.id)).filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/70 bg-bg/70 backdrop-blur-xl">
        <nav aria-label="Main" className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
          <Link href="/#top" className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-text">
            <Emblem />
            {site.name}
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {sectionLinks.map((l) => (
              <li key={l.id}>
                <Link
                  href={"/#" + l.id}
                  aria-current={current === l.id ? "true" : undefined}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-text",
                    current === l.id ? "text-accent" : "text-text-muted",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <span className="hidden sm:block">
              <SubjectLink subject="free-consultation" className={buttonClass("primary", "whitespace-nowrap px-4")}>
                <Icon name="video" className="size-4" /> Free 1-Hr Consult
              </SubjectLink>
            </span>
            <ThemeToggle />
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-surface/60 text-text lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <Icon name="menu" />
            </button>
          </div>
        </nav>
      </header>

      {/* Outside <header>: backdrop-blur would otherwise trap fixed children. */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" aria-label="Close menu" className="absolute inset-0 bg-bg/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div id="mobile-menu" className="absolute right-0 top-0 flex h-full w-80 max-w-[86%] flex-col border-l border-border bg-surface p-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-display text-lg font-semibold text-text">
                <Emblem className="size-7" /> {site.name}
              </span>
              <button
                type="button"
                aria-label="Close menu"
                className="inline-flex size-10 items-center justify-center rounded-md border border-border text-text"
                onClick={() => setOpen(false)}
              >
                <Icon name="close" />
              </button>
            </div>
            <ul className="mt-8 flex flex-col gap-1">
              {sectionLinks.map((l) => (
                <li key={l.id}>
                  <Link
                    href={"/#" + l.id}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-md px-3 py-3 font-display text-lg font-medium hover:bg-surface-muted",
                      current === l.id ? "text-accent" : "text-text",
                    )}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <SubjectLink subject="free-consultation" onNavigate={() => setOpen(false)} className={buttonClass("primary", "mt-auto w-full")}>
              <Icon name="video" className="size-4" /> Book a Free 1-Hr Consult
            </SubjectLink>
          </div>
        </div>
      )}
    </>
  );
}
