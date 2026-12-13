"use client";

import { useSyncExternalStore } from "react";
import { Icon } from "@/components/Icon";
import { THEME_STORAGE_KEY } from "@/lib/theme";

type Theme = "light" | "dark";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const getSnapshot = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");
const getServerSnapshot = (): Theme => "dark";

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const next: Theme = theme === "dark" ? "light" : "dark";

  function toggle() {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* storage unavailable: theme still applies for this session */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={next === "light" ? "Switch to Brushed Titanium (light) theme" : "Switch to Dying Star (dark) theme"}
      title={next === "light" ? "Light theme" : "Dark theme"}
      className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-surface/60 text-text-muted transition-colors hover:border-accent hover:text-text"
    >
      <Icon name={theme === "dark" ? "sun" : "moon"} />
    </button>
  );
}
