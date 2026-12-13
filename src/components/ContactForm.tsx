"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { buttonClass } from "@/components/ui";
import {
  HONEYPOT_FIELD,
  LIMITS,
  budgetLabel,
  budgetOptions,
  serviceLabel,
  serviceOptions,
  timelineLabel,
  timelineOptions,
  validateContact,
  type ContactInquiry,
  type ContactFieldName,
  type FieldErrors,
} from "@/lib/contact";
import { cn } from "@/lib/cn";

type Values = {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
  website: string; // honeypot
};

const empty: Values = { name: "", email: "", company: "", service: "", budget: "", timeline: "", message: "", website: "" };

type Status = "idle" | "submitting" | "success";
type Result = { inquiry: ContactInquiry; preview: boolean };

const fieldClass =
  "mt-1.5 block w-full rounded-md border border-border bg-surface px-3 py-2.5 text-sm text-text placeholder:text-text-muted aria-invalid:border-accent";

const fieldOrder: ContactFieldName[] = ["service", "name", "email", "company", "budget", "timeline", "message"];

function PillGroup({
  legend,
  name,
  options,
  value,
  error,
  onChange,
}: {
  legend: string;
  name: ContactFieldName;
  options: readonly { value: string; label: string }[];
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  const errId = name + "-error";
  return (
    <fieldset aria-invalid={error ? true : undefined} aria-describedby={error ? errId : undefined}>
      <legend className="text-sm font-medium text-text">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((o) => {
          const active = value === o.value;
          return (
            <label
              key={o.value}
              className={cn(
                "cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent",
                active
                  ? "border-accent bg-accent text-accent-fg"
                  : "border-border bg-surface text-text-muted hover:bg-surface-muted hover:text-text",
                error && !active && "border-accent/60",
              )}
            >
              <input
                type="radio"
                name={name}
                value={o.value}
                checked={active}
                onChange={() => onChange(o.value)}
                className="sr-only"
              />
              {o.label}
            </label>
          );
        })}
      </div>
      {error && <p id={errId} className="mt-1.5 text-sm text-accent">{error}</p>}
    </fieldset>
  );
}

export function ContactForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  const startedAt = useRef<number>(0);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  function set<K extends keyof Values>(key: K, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    if (key in errors) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function focusFirstError(errs: FieldErrors) {
    const first = fieldOrder.find((k) => errs[k]);
    if (!first || !formRef.current) return;
    const el = formRef.current.querySelector<HTMLElement>('[name="' + first + '"]');
    el?.focus();
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (status === "submitting") return;
    setServerError(null);

    const payload = { ...values, startedAt: startedAt.current || undefined };
    const local = validateContact(payload);
    if (!local.ok && !local.spam) {
      setErrors(local.fieldErrors);
      focusFirstError(local.fieldErrors);
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        mode?: string;
        error?: string;
        fieldErrors?: FieldErrors;
      };

      if (res.ok && data.ok) {
        // Honeypot hits also return ok (silently), so a bot sees a normal success.
        const inquiry = local.ok
          ? local.data
          : ({ name: values.name.trim() || "there", email: values.email, service: "other", budget: "unsure", timeline: "flexible", message: values.message } as ContactInquiry);
        setResult({ inquiry, preview: data.mode === "preview" });
        setStatus("success");
        return;
      }

      if (res.status === 400 && data.fieldErrors && Object.keys(data.fieldErrors).length > 0) {
        setErrors(data.fieldErrors);
        focusFirstError(data.fieldErrors);
        setStatus("idle");
        return;
      }
      setServerError(data.error ?? "Something went wrong. Please try again.");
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
      ...(q.company ? ([["Company", q.company]] as Array<[string, string]>) : []),
      ["Service", serviceLabel(q.service)],
      ["Budget", budgetLabel(q.budget)],
      ["Timeline", timelineLabel(q.timeline)],
    ];
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-xl border border-border bg-surface p-6 outline-none sm:p-8"
      >
        <span className="inline-flex size-11 items-center justify-center rounded-full bg-accent-muted text-2xl text-accent" aria-hidden="true">
          ✓
        </span>
        <h2 className="mt-4 text-2xl font-bold text-text">Thanks, {q.name.split(" ")[0]}. Your inquiry is in.</h2>
        <p className="mt-2 text-text-muted">We will reply to {q.email}, typically within 1 business day.</p>
        <dl className="mt-6 divide-y divide-border rounded-lg border border-border bg-surface-muted text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="flex flex-col gap-0.5 px-4 py-2.5 sm:flex-row sm:gap-4">
              <dt className="w-28 shrink-0 text-text-muted">{k}</dt>
              <dd className="font-medium text-text">{v}</dd>
            </div>
          ))}
          <div className="flex flex-col gap-0.5 px-4 py-2.5 sm:flex-row sm:gap-4">
            <dt className="w-28 shrink-0 text-text-muted">Details</dt>
            <dd className="whitespace-pre-wrap text-text">{q.message}</dd>
          </div>
        </dl>
        {result.preview && (
          <p className="mt-4 rounded-md bg-warning px-3 py-2 text-xs text-warning-fg">
            Preview mode: the inquiry passed validation, but email delivery is not configured yet (set RESEND_API_KEY and CONTACT_TO_EMAIL).
          </p>
        )}
        <button type="button" className={buttonClass("secondary", "mt-6")} onClick={reset}>
          Send another message
        </button>
      </div>
    );
  }

  const aria = (k: keyof FieldErrors) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? k + "-error" : undefined,
  });
  const err = (k: keyof FieldErrors) =>
    errors[k] ? <p id={k + "-error"} className="mt-1.5 text-sm text-accent">{errors[k]}</p> : null;

  const msgLen = values.message.trim().length;

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="relative space-y-6 rounded-xl border border-border bg-surface p-6 sm:p-8"
    >
      <div>
        <h2 className="text-xl font-semibold text-text">Project inquiry</h2>
        <p className="mt-1 text-sm text-text-muted">Tell us what you are building. Fields marked * are required.</p>
      </div>

      {serverError && (
        <div role="alert" className="flex flex-col gap-3 rounded-md border border-accent bg-accent-muted px-4 py-3 text-sm text-text sm:flex-row sm:items-center sm:justify-between">
          <span>{serverError}</span>
          <button type="submit" className={buttonClass("secondary", "shrink-0 px-3 py-1.5")}>Retry</button>
        </div>
      )}

      <PillGroup legend="What do you need help with? *" name="service" options={serviceOptions} value={values.service} error={errors.service} onChange={(v) => set("service", v)} />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-text">Name *</label>
          <input id="name" name="name" autoComplete="name" maxLength={LIMITS.name.max} className={fieldClass} value={values.name} onChange={(e) => set("name", e.target.value)} {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-text">Work email *</label>
          <input id="email" name="email" type="email" inputMode="email" autoComplete="email" maxLength={LIMITS.email.max} className={fieldClass} value={values.email} onChange={(e) => set("email", e.target.value)} {...aria("email")} />
          {err("email")}
        </div>
      </div>

      <div>
        <label htmlFor="company" className="text-sm font-medium text-text">Company <span className="text-text-muted">(optional)</span></label>
        <input id="company" name="company" autoComplete="organization" maxLength={LIMITS.company.max} className={fieldClass} value={values.company} onChange={(e) => set("company", e.target.value)} {...aria("company")} />
        {err("company")}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="budget" className="text-sm font-medium text-text">Budget *</label>
          <select id="budget" name="budget" className={fieldClass} value={values.budget} onChange={(e) => set("budget", e.target.value)} {...aria("budget")}>
            <option value="">Select a range</option>
            {budgetOptions.map((b) => <option key={b.value} value={b.value}>{b.label}</option>)}
          </select>
          {err("budget")}
        </div>
        <div>
          <label htmlFor="timeline" className="text-sm font-medium text-text">Timeline *</label>
          <select id="timeline" name="timeline" className={fieldClass} value={values.timeline} onChange={(e) => set("timeline", e.target.value)} {...aria("timeline")}>
            <option value="">Select a timeline</option>
            {timelineOptions.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
          {err("timeline")}
        </div>
      </div>

      <div>
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor="message" className="text-sm font-medium text-text">Project details *</label>
          <span className={cn("font-mono text-xs", msgLen > LIMITS.message.max ? "text-accent" : "text-text-muted")} aria-live="polite">
            {msgLen} / {LIMITS.message.max}
          </span>
        </div>
        <textarea
          id="message"
          name="message"
          rows={7}
          maxLength={LIMITS.message.max}
          placeholder="What are you building, who is it for, and what does success look like?"
          className={cn(fieldClass, "resize-y")}
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
          aria-describedby={errors.message ? "message-error message-hint" : "message-hint"}
          aria-invalid={errors.message ? true : undefined}
        />
        <p id="message-hint" className="mt-1.5 text-xs text-text-muted">At least {LIMITS.message.min} characters.</p>
        {err("message")}
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots that fill every field get silently accepted. */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={HONEYPOT_FIELD}>Website</label>
        <input
          id={HONEYPOT_FIELD}
          name={HONEYPOT_FIELD}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => set("website", e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === "submitting"} className={buttonClass("primary", "w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-60")}>
          {status === "submitting" && (
            <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-accent-fg/40 border-t-accent-fg" />
          )}
          {status === "submitting" ? "Sending…" : "Send inquiry"}
        </button>
        <p className="text-xs text-text-muted">We only use your details to reply to this inquiry.</p>
      </div>
    </form>
  );
}
