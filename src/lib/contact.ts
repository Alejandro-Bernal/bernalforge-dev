/**
 * Shared contact-form contract and validation (6 fields + spam guards).
 * Imported by BOTH the client form (src/components/ContactForm.tsx) and the
 * API route (src/app/api/contact/route.ts). Keep it free of Node/browser APIs.
 */

export const subjectOptions = [
  { value: "free-consultation", label: "Free 1-Hour Virtual Consultation" },
  { value: "custom-app", label: "Custom Web or Mobile App" },
  { value: "ai-integration", label: "AI Integration & Control Panel" },
  { value: "template-license", label: "Template License or Customization" },
  { value: "readiness-audit", label: "Production Readiness Audit" },
  { value: "general", label: "General Inquiry" },
] as const;

export type Subject = (typeof subjectOptions)[number]["value"];

export type ContactInquiry = {
  name: string;
  email: string;
  phone: string;
  company?: string;
  subject: Subject;
  note: string;
};

export type ContactFieldName = keyof ContactInquiry;
export type FieldErrors = Partial<Record<ContactFieldName, string>>;

export const LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  phone: { minDigits: 7, maxDigits: 15, maxLength: 20 },
  company: { max: 120 },
  note: { min: 10, max: 250 },
  /** Minimum ms between opening the form and submitting (only when startedAt is sent). */
  minFillMs: 1500,
} as const;

export const HONEYPOT_FIELD = "website" as const;

/** Window event used by "Book" / package buttons to pre-select the Subject. */
export const SUBJECT_EVENT = "bf:select-subject";

const EMAIL_RE = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i;
/** Digits, spaces, parentheses, dots, dashes and an optional leading +. e.g. (310) 555-0199, +1 310 555 0199 */
const PHONE_RE = /^\+?[0-9\s().-]+$/;

const str = (v: unknown): string => (typeof v === "string" ? v.trim() : "");

export const isSubject = (v: unknown): v is Subject =>
  typeof v === "string" && subjectOptions.some((o) => o.value === v);

export type ContactValidation =
  | { ok: true; data: ContactInquiry; spam: false }
  | { ok: false; spam: true; fieldErrors: FieldErrors }
  | { ok: false; spam: false; fieldErrors: FieldErrors; tooFast: boolean };

/**
 * Validate an untrusted payload.
 * - spam: true  -> honeypot filled; callers should silently accept and send nothing.
 * - tooFast     -> startedAt was provided and the form was submitted in under 1.5s.
 */
export function validateContact(input: unknown, now: number = Date.now()): ContactValidation {
  const p = (input && typeof input === "object" && !Array.isArray(input) ? input : {}) as Record<string, unknown>;

  const hp = p[HONEYPOT_FIELD];
  if ((typeof hp === "string" && hp.trim() !== "") || (hp !== undefined && hp !== null && typeof hp !== "string")) {
    return { ok: false, spam: true, fieldErrors: {} };
  }

  const e: FieldErrors = {};

  const name = str(p.name);
  if (!name) e.name = "Please enter your name.";
  else if (name.length < LIMITS.name.min) e.name = "Name must be at least " + LIMITS.name.min + " characters.";
  else if (name.length > LIMITS.name.max) e.name = "Name must be " + LIMITS.name.max + " characters or fewer.";

  const email = str(p.email);
  if (!email) e.email = "Please enter your email address.";
  else if (email.length > LIMITS.email.max || !EMAIL_RE.test(email)) e.email = "Please enter a valid email address.";

  const phone = str(p.phone);
  const digits = phone.replace(/\D/g, "").length;
  if (!phone) e.phone = "Please enter your phone number.";
  else if (
    phone.length > LIMITS.phone.maxLength ||
    !PHONE_RE.test(phone) ||
    digits < LIMITS.phone.minDigits ||
    digits > LIMITS.phone.maxDigits
  )
    e.phone = "Please enter a valid phone number, e.g. (310) 555-0199.";

  const company = str(p.company);
  if (company.length > LIMITS.company.max) e.company = "Company must be " + LIMITS.company.max + " characters or fewer.";

  if (!isSubject(p.subject)) e.subject = "Please choose a subject.";

  const note = str(p.note);
  if (!note) e.note = "Please add a short note.";
  else if (note.length < LIMITS.note.min) e.note = "Please write at least " + LIMITS.note.min + " characters.";
  else if (note.length > LIMITS.note.max) e.note = "Notes are limited to " + LIMITS.note.max + " characters.";

  let tooFast = false;
  if (p.startedAt !== undefined && p.startedAt !== null) {
    const started = typeof p.startedAt === "number" ? p.startedAt : Number.NaN;
    tooFast = !Number.isFinite(started) || now - started < LIMITS.minFillMs;
  }

  if (Object.keys(e).length > 0 || tooFast) return { ok: false, spam: false, fieldErrors: e, tooFast };

  return {
    ok: true,
    spam: false,
    data: { name, email, phone, ...(company ? { company } : {}), subject: p.subject as Subject, note },
  };
}

export const subjectLabel = (v: Subject) => subjectOptions.find((o) => o.value === v)?.label ?? v;

/** Escape untrusted text for safe inclusion in an HTML email. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
