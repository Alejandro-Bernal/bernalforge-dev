"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Icon } from "@/components/Icon";
import { buttonClass } from "@/components/ui";
import {
  HONEYPOT_FIELD,
  LIMITS,
  SUBJECT_EVENT,
  isSubject,
  subjectLabel,
  subjectOptions,
  validateContact,
  type ContactFieldName,
  type ContactInquiry,
  type FieldErrors,
} from "@/lib/contact";
import { cn } from "@/lib/cn";

type Values = Record<ContactFieldName | "website", string>;
const empty: Values = { name: "", email: "", phone: "", company: "", subject: "", note: "", website: "" };
const order: ContactFieldName[] = ["name", "email", "phone", "company", "subject", "note"];

type Status = "idle" | "submitting" | "success";
type Result = { inquiry: ContactInquiry; preview: boolean };

const fieldClass =
  "mt-2 block w-full rounded-md border border-input-border bg-bg/60 px-3.5 py-3 text-sm text-text placeholder:text-text-muted/80 transition-colors hover:border-text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 aria-invalid:border-danger aria-invalid:ring-danger/20";
const labelClass = "text-sm font-medium text-text";

export function ContactForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [flash, setFlash] = useState(false);

  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const flashTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  // "Book" and package buttons pre-select the Subject via a window event.
  useEffect(() => {
    function onSubject(e: Event) {
      const v = (e as CustomEvent<unknown>).detail;
      if (!isSubject(v)) return;
      setStatus((s) => (s === "success" ? "idle" : s));
      setValues((x) => ({ ...x, subject: v }));
      setErrors((x) => ({ ...x, subject: undefined }));
      setFlash(true);
      window.clearTimeout(flashTimer.current);
      flashTimer.current = window.setTimeout(() => setFlash(false), 1600);
    }
    window.addEventListener(SUBJECT_EVENT, onSubject);
    return () => {
      window.removeEventListener(SUBJECT_EVENT, onSubject);
      window.clearTimeout(flashTimer.current);
    };
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  function set(key: keyof Values, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    if (key !== "website" && errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function focusFirstError(errs: FieldErrors) {
    const first = order.find((k) => errs[k]);
    if (first) formRef.current?.querySelector<HTMLElement>('[name="' + first + '"]')?.focus();
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (status === "submitting") return;
    setServerError(null);

    const payload = { ...values, startedAt: startedAt.current || undefined };
    const local = validateContact(payload);
    if (!local.ok && !local.spam && Object.keys(local.fieldErrors).length > 0) {
      setErrors(local.fieldErrors);
      focusFirstError(local.fieldErrors);
      return;
    }

    setStatus("submitting");
    try {
      // ---------------------------------------------------------------------
      // POST to the route handler in src/app/api/contact/route.ts. It emails
      // you via Resend, or runs in preview mode when keys are not set.
      // ---------------------------------------------------------------------
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; mode?: string; error?: string; fieldErrors?: FieldErrors };

      if (res.ok && data.ok) {
        const inquiry: ContactInquiry = local.ok
          ? local.data
          : { name: values.name.trim(), email: values.email.trim(), phone: values.phone.trim(), subject: "general", note: values.note.trim() };
        setResult({ inquiry, preview: data.mode === "preview" });
        setStatus("success");
        return;
      }
      if (res.status === 400 && data.fieldErrors && Object.keys(data.fieldErrors).length > 0) {
        setErrors(data.fieldErrors);
        focusFirstError(data.fieldErrors);
      } else {
        setServerError(data.error ?? "Something went wrong. Please try again.");
      }
      setStatus("idle");
    } catch {
      setServerError("Network error. Please check your connection and try again.");
      setStatus("idle");
    }
  }

  function reset() {
    setValues(empty);
    setErrors({});
    setServerError(null);
    setResult(null);
    setStatus("idle");
    startedAt.current = Date.now();
  }

  if (status === "success" && result) {
    const q = result.inquiry;
    const rows: Array<[string, string]> = [
      ["Name", q.name],
      ["Email", q.email],
      ["Phone", q.phone],
      ...(q.company ? ([["Company", q.company]] as Array<[string, string]>) : []),
      ["Subject", subjectLabel(q.subject)],
      ["Note", q.note],
    ];
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="molten-card self-start p-7 outline-none sm:p-9">
        <span className="inline-flex size-12 items-center justify-center rounded-full border border-accent/40 bg-accent-muted text-accent" aria-hidden="true">
          <Icon name="check" className="size-6" />
        </span>
        <h3 className="mt-5 font-display text-2xl font-semibold text-text">Message received, {q.name.split(" ")[0]}.</h3>
        <p className="mt-2 text-text-muted">Expect a reply at {q.email} within 24 hours on business days.</p>
        <dl className="mt-6 divide-y divide-border rounded-lg border border-border bg-bg/50 text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="grid gap-1 px-4 py-3 sm:grid-cols-[6rem_1fr] sm:gap-4">
              <dt className="font-mono text-xs uppercase tracking-wider text-text-muted">{k}</dt>
              <dd className="break-words text-text">{v}</dd>
            </div>
          ))}
        </dl>
        {result.preview && (
          <p className="mt-4 rounded-md bg-warning px-3 py-2 text-xs text-warning-fg">
            Local preview mode: the inquiry passed validation, but email delivery is not configured yet (set RESEND_API_KEY and CONTACT_TO_EMAIL).
          </p>
        )}
        <button type="button" className={buttonClass("secondary", "mt-6")} onClick={reset}>
          Send another message
        </button>
      </div>
    );
  }

  const describe = (k: ContactFieldName, extra?: string) => {
    const ids = [extra, errors[k] ? k + "-error" : undefined].filter(Boolean).join(" ");
    return { "aria-invalid": errors[k] ? true : undefined, "aria-describedby": ids || undefined };
  };
  const err = (k: ContactFieldName) =>
    errors[k] ? (
      <p id={k + "-error"} className="mt-1.5 text-sm text-danger">{errors[k]}</p>
    ) : null;
  const noteLen = values.note.length;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-labelledby="form-title" className="molten-card self-start p-6 sm:p-9">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 id="form-title" className="font-display text-xl font-semibold text-text">Send a message</h3>
          <p className="mt-1 text-sm text-text-muted">Fields marked <span className="text-accent">*</span> are required.</p>
        </div>
        <span className="hidden font-mono text-[0.68rem] uppercase tracking-[0.18em] text-signal sm:inline">secure · no spam</span>
      </div>

      {serverError && (
        <div role="alert" className="mt-6 flex flex-col gap-3 rounded-md border border-danger/60 bg-danger/10 px-4 py-3 text-sm text-text sm:flex-row sm:items-center sm:justify-between">
          <span>{serverError}</span>
          <button type="submit" className={buttonClass("secondary", "shrink-0 px-3 py-1.5")}>Retry</button>
        </div>
      )}

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>Name <span className="text-accent">*</span></label>
          <input id="name" name="name" autoComplete="name" required maxLength={LIMITS.name.max} className={fieldClass} value={values.name} onChange={(e) => set("name", e.target.value)} {...describe("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email <span className="text-accent">*</span></label>
          <input id="email" name="email" type="email" inputMode="email" autoComplete="email" required maxLength={LIMITS.email.max} className={fieldClass} value={values.email} onChange={(e) => set("email", e.target.value)} {...describe("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>Phone <span className="text-accent">*</span></label>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={LIMITS.phone.maxLength} placeholder="(310) 555-0199" className={fieldClass} value={values.phone} onChange={(e) => set("phone", e.target.value)} {...describe("phone")} />
          {err("phone")}
        </div>
        <div>
          <label htmlFor="company" className={labelClass}>Company <span className="font-normal text-text-muted">(optional)</span></label>
          <input id="company" name="company" autoComplete="organization" maxLength={LIMITS.company.max} className={fieldClass} value={values.company} onChange={(e) => set("company", e.target.value)} {...describe("company")} />
          {err("company")}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="subject" className={labelClass}>Subject <span className="text-accent">*</span></label>
        <div className="relative">
          <select
            id="subject"
            name="subject"
            required
            className={cn(fieldClass, "appearance-none pr-10", flash && "border-accent ring-2 ring-accent/40")}
            value={values.subject}
            onChange={(e) => set("subject", e.target.value)}
            {...describe("subject")}
          >
            <option value="">Choose a subject…</option>
            {subjectOptions.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
          <svg viewBox="0 0 20 20" aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 mt-1 size-4 -translate-y-1/2 fill-text-muted">
            <path d="M5.5 7.5L10 12l4.5-4.5" stroke="currentColor" strokeWidth="1.6" fill="none" className="stroke-text-muted" />
          </svg>
        </div>
        {err("subject")}
      </div>

      <div className="mt-5">
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor="note" className={labelClass}>Note <span className="text-accent">*</span></label>
          <span id="note-count" className={cn("font-mono text-xs", noteLen >= LIMITS.note.max ? "text-accent" : "text-text-muted")} aria-live="polite">
            {noteLen} / {LIMITS.note.max}
          </span>
        </div>
        <textarea
          id="note"
          name="note"
          rows={4}
          required
          maxLength={LIMITS.note.max}
          placeholder="Tell me briefly what you're building or why you're reaching out..."
          className={cn(fieldClass, "resize-none")}
          value={values.note}
          onChange={(e) => set("note", e.target.value)}
          {...describe("note", "note-count")}
        />
        {err("note")}
      </div>

      {/* Honeypot: invisible to people and assistive tech. Bots that fill it get a silent "ok". */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={HONEYPOT_FIELD}>Website</label>
        <input id={HONEYPOT_FIELD} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => set("website", e.target.value)} />
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === "submitting"} className={buttonClass("primary", "w-full px-6 py-3 sm:w-auto disabled:opacity-70")}>
          {status === "submitting" ? (
            <>
              <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-accent-fg/30 border-t-accent-fg" /> Sending…
            </>
          ) : (
            <>
              Send message <Icon name="arrow" className="size-4" />
            </>
          )}
        </button>
        <p className="text-xs text-text-muted">
          Used only to reply. See <a href="/privacy" className="underline underline-offset-2 hover:text-text">privacy</a>.
        </p>
      </div>
    </form>
  );
}
