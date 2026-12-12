"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { budgetRanges, serviceTypes } from "@/data/contact";
import { cn } from "@/lib/cn";
import { buttonClass } from "@/components/ui";

type Fields = { name: string; email: string; service: string; budget: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = "idle" | "submitting" | "sent";

const empty: Fields = { name: "", email: "", service: "", budget: "", message: "" };
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v: Fields): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!emailRe.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (!v.service) e.service = "Please choose a service type.";
  if (!v.budget) e.budget = "Please choose a budget range.";
  if (v.message.trim().length < 20) e.message = "Please tell us a bit more (at least 20 characters).";
  return e;
}

const fieldClass =
  "mt-1.5 block w-full rounded-md border border-border bg-surface px-3 py-2.5 text-sm text-text placeholder:text-text-muted";

export function ContactForm() {
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function set<K extends keyof Fields>(key: K, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("submitting");
    // ---------------------------------------------------------------------
    // TODO: wire this up. Replace the timeout below with a real request, e.g.
    //   - a Next.js route handler:  await fetch("/api/contact", { method: "POST", body: JSON.stringify(values) })
    //       (create src/app/api/contact/route.ts and send mail with Resend), or
    //   - Formspree:  await fetch("https://formspree.io/f/<your-id>", { method: "POST", body: JSON.stringify(values), headers: { Accept: "application/json" } })
    // Nothing is sent anywhere right now.
    // ---------------------------------------------------------------------
    timer.current = window.setTimeout(() => setStatus("sent"), 800);
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-lg border border-border bg-surface p-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-accent">Ready to connect</p>
        <h2 className="mt-2 text-2xl font-bold text-text">Thanks, {values.name.trim().split(" ")[0]}.</h2>
        <p className="mt-3 text-text-muted">
          This is a simulated confirmation: the form is not connected to a backend yet, so nothing was sent.
        </p>
        <button
          type="button"
          className={buttonClass("secondary", "mt-6")}
          onClick={() => {
            setValues(empty);
            setStatus("idle");
          }}
        >
          Send another
        </button>
      </div>
    );
  }

  const err = (k: keyof Fields) => (errors[k] ? (
    <p id={k + "-error"} className="mt-1.5 text-sm text-accent">{errors[k]}</p>
  ) : null);
  const aria = (k: keyof Fields) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? k + "-error" : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-lg border border-border bg-surface p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-text">Name</label>
          <input id="name" name="name" autoComplete="name" className={fieldClass} value={values.name} onChange={(e) => set("name", e.target.value)} {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-text">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" className={fieldClass} value={values.email} onChange={(e) => set("email", e.target.value)} {...aria("email")} />
          {err("email")}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="service" className="text-sm font-medium text-text">Service type</label>
          <select id="service" name="service" className={fieldClass} value={values.service} onChange={(e) => set("service", e.target.value)} {...aria("service")}>
            <option value="">Select a service</option>
            {serviceTypes.map((s) => (<option key={s} value={s}>{s}</option>))}
          </select>
          {err("service")}
        </div>
        <div>
          <label htmlFor="budget" className="text-sm font-medium text-text">Budget range</label>
          <select id="budget" name="budget" className={fieldClass} value={values.budget} onChange={(e) => set("budget", e.target.value)} {...aria("budget")}>
            <option value="">Select a range</option>
            {budgetRanges.map((b) => (<option key={b} value={b}>{b}</option>))}
          </select>
          {err("budget")}
        </div>
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium text-text">Project details</label>
        <textarea id="message" name="message" rows={6} className={cn(fieldClass, "resize-y")} value={values.message} onChange={(e) => set("message", e.target.value)} {...aria("message")} />
        {err("message")}
      </div>
      <button type="submit" disabled={status === "submitting"} className={buttonClass("primary", "w-full sm:w-auto disabled:opacity-60")}>
        {status === "submitting" ? "Sending…" : "Send inquiry"}
      </button>
    </form>
  );
}
