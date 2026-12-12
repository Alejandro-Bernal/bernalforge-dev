"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { ThemeToggle } from "@/components/ThemeToggle";
import { buttonClass } from "@/components/ui";
import { navLinks, site } from "@/data/site";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  // Remember the path the drawer was opened on: navigating elsewhere closes it
  // without needing an effect.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenedOn(null);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur">
        <nav aria-label="Main" className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight text-text">
            <span aria-hidden="true" className="inline-flex size-8 items-center justify-center rounded-md bg-accent text-sm font-black text-accent-fg">
              B
            </span>
            {site.name}
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-medium hover:bg-surface-muted hover:text-text",
                    isActive(l.href) ? "text-text" : "text-text-muted",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/contact" className={buttonClass("primary", "hidden md:inline-flex")}>
              Start a project
            </Link>
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-surface text-text hover:bg-surface-muted md:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpenedOn(open ? null : pathname)}
            >
              <Icon name="menu" />
            </button>
          </div>
        </nav>
      </header>

      {/* Drawer lives outside <header>: backdrop-blur would otherwise trap "fixed" children. */}
      {open && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" aria-label="Close menu" className="absolute inset-0 bg-text/40" onClick={() => setOpenedOn(null)} />
          <div id="mobile-menu" className="absolute right-0 top-0 flex h-full w-72 max-w-[85%] flex-col border-l border-border bg-surface p-4 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold text-text">{site.name}</span>
              <button
                type="button"
                aria-label="Close menu"
                className="inline-flex size-10 items-center justify-center rounded-md border border-border text-text hover:bg-surface-muted"
                onClick={() => setOpenedOn(null)}
              >
                <Icon name="close" />
              </button>
            </div>
            <ul className="mt-6 flex flex-col gap-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpenedOn(null)}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={cn(
                      "block rounded-md px-3 py-3 text-base font-medium hover:bg-surface-muted",
                      isActive(l.href) ? "bg-surface-muted text-text" : "text-text-muted",
                    )}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/contact" onClick={() => setOpenedOn(null)} className={buttonClass("primary", "mt-auto w-full")}>
              Start a project
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
