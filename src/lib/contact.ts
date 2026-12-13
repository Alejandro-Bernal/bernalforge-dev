/**
 * Shared contact-form contract and validation.
 * Imported by BOTH the client form (src/components/ContactForm.tsx) and the
 * API route (src/app/api/contact/route.ts), so keep this file free of
 * Node- or browser-only APIs.
 */

export const serviceOptions = [
  { value: "custom-software", label: "Custom software / MERN" },
  { value: "ai-integration", label: "AI integration" },
  { value: "template-license", label: "Template license" },
  { value: "readiness-audit", label: "Production readiness audit" },
  { value: "other", label: "Something else" },
] as const;

export const budgetOptions = [
  { value: "under-2k", label: "Under $2k" },
  { value: "2k-5k", label: "$2k – $5k" },
  { value: "5k-15k", label: "$5k – $15k" },
  { value: "15k-plus", label: "$15k+" },
  { value: "unsure", label: "Not sure yet" },
] as const;

export const timelineOptions = [
  { value: "asap", label: "As soon as possible" },
  { value: "1-2-months", label: "1 – 2 months" },
  { value: "flexible", label: "Flexible" },
] as const;

export type Service = (typeof serviceOptions)[number]["value"];
export type Budget = (typeof budgetOptions)[number]["value"];
export type Timeline = (typeof timelineOptions)[number]["value"];

export type ContactInquiry = {
  name: string;
  email: string;
  company?: string;
  service: Service;
  budget: Budget;
  timeline: Timeline;
  message: string;
};

/** Raw shape the form sends (values may be anything before validation). */
export type ContactPayload = Partial<Record<keyof ContactInquiry | "website" | "startedAt", unknown>>;

export type ContactFieldName = keyof ContactInquiry;
export type FieldErrors = Partial<Record<ContactFieldName, string>>;

export const LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  company: { max: 120 },
  message: { min: 20, max: 3000 },
  /** Minimum time (ms) between opening the form and submitting, when startedAt is sent. */
  minFillMs: 1500,
} as const;

export const HONEYPOT_FIELD = "website" as const;

const EMAIL_RE = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i;

const str = (v: unknown): string => (typeof v === "string" ? v.trim() : "");
const isOneOf = <T extends { value: string }>(options: readonly T[], v: unknown): v is T["value"] =>
  typeof v === "string" && options.some((o) => o.value === v);

export type ContactValidation =
  | { ok: true; data: ContactInquiry; spam: false }
  | { ok: false; spam: true; fieldErrors: FieldErrors }
  | { ok: false; spam: false; fieldErrors: FieldErrors; tooFast: boolean };

/**
 * Validate an untrusted payload.
 * - `spam: true` means the honeypot was filled; callers should silently accept.
 * - `tooFast` means startedAt was provided and the form was submitted in < 1500ms.
 */
export function validateContact(input: unknown, now: number = Date.now()): ContactValidation {
  const p: ContactPayload = input && typeof input === "object" && !Array.isArray(input) ? (input as ContactPayload) : {};

  if (str(p.website).length > 0 || (p.website !== undefined && p.website !== null && typeof p.website !== "string")) {
    return { ok: false, spam: true, fieldErrors: {} };
  }

  const fieldErrors: FieldErrors = {};

  const name = str(p.name);
  if (!name) fieldErrors.name = "Please enter your name.";
  else if (name.length < LIMITS.name.min) fieldErrors.name = "Name must be at least " + LIMITS.name.min + " characters.";
  else if (name.length > LIMITS.name.max) fieldErrors.name = "Name must be " + LIMITS.name.max + " characters or fewer.";

  const email = str(p.email);
  if (!email) fieldErrors.email = "Please enter your email address.";
  else if (email.length > LIMITS.email.max) fieldErrors.email = "Email must be " + LIMITS.email.max + " characters or fewer.";
  else if (!EMAIL_RE.test(email)) fieldErrors.email = "Please enter a valid email address.";

  const company = str(p.company);
  if (company.length > LIMITS.company.max) fieldErrors.company = "Company must be " + LIMITS.company.max + " characters or fewer.";

  if (!isOneOf(serviceOptions, p.service)) fieldErrors.service = "Please choose a service.";
  if (!isOneOf(budgetOptions, p.budget)) fieldErrors.budget = "Please choose a budget range.";
  if (!isOneOf(timelineOptions, p.timeline)) fieldErrors.timeline = "Please choose a timeline.";

  const message = str(p.message);
  if (!message) fieldErrors.message = "Please tell us about your project.";
  else if (message.length < LIMITS.message.min) fieldErrors.message = "Please add a bit more detail (at least " + LIMITS.message.min + " characters).";
  else if (message.length > LIMITS.message.max) fieldErrors.message = "Message must be " + LIMITS.message.max + " characters or fewer.";

  let tooFast = false;
  if (p.startedAt !== undefined && p.startedAt !== null) {
    const started = typeof p.startedAt === "number" ? p.startedAt : Number.NaN;
    if (!Number.isFinite(started)) tooFast = true;
    else if (now - started < LIMITS.minFillMs) tooFast = true;
  }

  if (Object.keys(fieldErrors).length > 0 || tooFast) {
    return { ok: false, spam: false, fieldErrors, tooFast };
  }

  return {
    ok: true,
    spam: false,
    data: {
      name,
      email,
      ...(company ? { company } : {}),
      service: p.service as Service,
      budget: p.budget as Budget,
      timeline: p.timeline as Timeline,
      message,
    },
  };
}

const labelOf = (options: readonly { value: string; label: string }[], v: string) =>
  options.find((o) => o.value === v)?.label ?? v;

export const serviceLabel = (v: Service) => labelOf(serviceOptions, v);
export const budgetLabel = (v: Budget) => labelOf(budgetOptions, v);
export const timelineLabel = (v: Timeline) => labelOf(timelineOptions, v);

/** Escape untrusted text for safe inclusion in an HTML email. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
