"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { SUBJECT_EVENT, type Subject } from "@/lib/contact";

/** Link to the contact form that also pre-selects its Subject. */
export function SubjectLink({
  subject,
  className,
  children,
  onNavigate,
}: {
  subject: Subject;
  className?: string;
  children: ReactNode;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href="/#contact"
      className={className}
      onClick={() => {
        window.dispatchEvent(new CustomEvent<Subject>(SUBJECT_EVENT, { detail: subject }));
        onNavigate?.();
      }}
    >
      {children}
    </Link>
  );
}
