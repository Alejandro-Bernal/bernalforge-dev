"use client";

import type { PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Gunmetal card whose border blooms amber on hover, with a cursor spotlight. */
export function MoltenCard({ children, className, as: Tag = "div" }: { children: ReactNode; className?: string; as?: "div" | "article" | "li" }) {
  function onMove(e: PointerEvent<HTMLElement>) {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", e.clientX - r.left + "px");
    el.style.setProperty("--my", e.clientY - r.top + "px");
  }
  return (
    <Tag onPointerMove={onMove} className={cn("molten-card", className)}>
      {children}
    </Tag>
  );
}
