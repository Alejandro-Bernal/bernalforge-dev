import type { NextRequest } from "next/server";
import { escapeHtml, subjectLabel, validateContact, type ContactInquiry } from "@/lib/contact";

export const dynamic = "force-dynamic";

/* -------------------------------------------------------------------------
 * In-memory sliding-window rate limit: 5 requests / 15 minutes / IP.
 * Fine for a single Node server. Each serverless/multi-instance replica has
 * its own memory, so use a shared store such as Upstash Redis
 * (@upstash/ratelimit) for multi-instance production.
 * ----------------------------------------------------------------------- */
const RATE_LIMIT = 5;
const WINDOW_MS = 15 * 60 * 1000;
const MAX_BODY_BYTES = 16 * 1024;
const hits = new Map<string, number[]>();

function clientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]!.trim();
  return req.headers.get("cf-connecting-ip") ?? req.headers.get("x-real-ip") ?? "unknown";
}

function rateLimit(ip: string, now: number): { ok: boolean; retryAfter: number } {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    hits.set(ip, recent);
    return { ok: false, retryAfter: Math.max(1, Math.ceil((recent[0]! + WINDOW_MS - now) / 1000)) };
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  return { ok: true, retryAfter: 0 };
}

function buildEmail(d: ContactInquiry) {
  const rows: Array<[string, string]> = [
    ["Name", d.name],
    ["Email", d.email],
    ["Phone", d.phone],
    ["Company", d.company ?? "—"],
    ["Subject", subjectLabel(d.subject)],
  ];
  const text =
    "New inquiry from " + d.name + "\n\n" + rows.map(([k, v]) => k + ": " + v).join("\n") + "\n\nNote:\n" + d.note + "\n";
  const html =
    '<div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;line-height:1.5;color:#0b0f19">' +
    "<h2 style=\"margin:0 0 12px\">New Bernalforge inquiry</h2>" +
    '<table cellpadding="6" style="border-collapse:collapse">' +
    rows.map(([k, v]) => '<tr><td style="font-weight:600;vertical-align:top">' + escapeHtml(k) + "</td><td>" + escapeHtml(v) + "</td></tr>").join("") +
    '</table><h3 style="margin:16px 0 4px">Note</h3><p style="white-space:pre-wrap;margin:0">' +
    escapeHtml(d.note).replace(/\r?\n/g, "<br>") +
    "</p></div>";
  return { subject: "[Bernalforge] " + subjectLabel(d.subject) + " · " + d.name, text, html };
}

export async function POST(request: NextRequest) {
  const now = Date.now();

  const limit = rateLimit(clientIp(request), now);
  if (!limit.ok) {
    return Response.json(
      { ok: false, error: "Too many messages from this connection. Please try again later." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return Response.json({ ok: false, error: "Request too large." }, { status: 413 });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const result = validateContact(body, now);
  // Honeypot filled: report success so bots learn nothing; send nothing.
  if (!result.ok && result.spam) return Response.json({ ok: true });
  if (!result.ok) {
    const onlyTooFast = result.tooFast && Object.keys(result.fieldErrors).length === 0;
    return Response.json(
      {
        ok: false,
        error: onlyTooFast ? "That was submitted very quickly. Please review your message and try again." : "Please fix the highlighted fields.",
        fieldErrors: result.fieldErrors,
      },
      { status: 400 },
    );
  }

  const inquiry = result.data;
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Bernalforge <onboarding@resend.dev>";

  if (!apiKey || !to) {
    console.info("[contact] preview mode (RESEND_API_KEY / CONTACT_TO_EMAIL not set). Inquiry received:", {
      name: inquiry.name,
      email: inquiry.email,
      phone: inquiry.phone,
      company: inquiry.company,
      subject: inquiry.subject,
      noteChars: inquiry.note.length,
    });
    return Response.json({
      ok: true,
      mode: "preview",
      message: "Preview mode: your inquiry was validated but email delivery is not configured yet.",
    });
  }

  const email = buildEmail(inquiry);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()).filter(Boolean),
        reply_to: inquiry.email,
        subject: email.subject,
        html: email.html,
        text: email.text,
      }),
    });
    if (!res.ok) {
      console.error("[contact] Resend responded with status", res.status);
      return Response.json({ ok: false, error: "We could not send your message right now. Please try again in a moment." }, { status: 502 });
    }
  } catch (err) {
    console.error("[contact] Resend request failed:", err instanceof Error ? err.message : "unknown error");
    return Response.json({ ok: false, error: "We could not send your message right now. Please try again in a moment." }, { status: 502 });
  }

  return Response.json({ ok: true, mode: "live" });
}
