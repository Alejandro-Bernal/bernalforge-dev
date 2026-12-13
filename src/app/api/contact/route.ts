import type { NextRequest } from "next/server";
import {
  budgetLabel,
  escapeHtml,
  serviceLabel,
  timelineLabel,
  validateContact,
  type ContactInquiry,
} from "@/lib/contact";

export const dynamic = "force-dynamic";

/* -------------------------------------------------------------------------
 * Simple in-memory sliding-window rate limit: 5 requests / 15 minutes / IP.
 * Good enough for a single Node server. On multi-instance or serverless
 * hosting each instance has its own memory, so swap this for a shared store
 * such as Upstash Redis (@upstash/ratelimit) in multi-instance production.
 * ----------------------------------------------------------------------- */
const RATE_LIMIT = 5;
const WINDOW_MS = 15 * 60 * 1000;
const hits = new Map<string, number[]>();

function clientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]!.trim();
  return req.headers.get("x-real-ip") ?? req.headers.get("cf-connecting-ip") ?? "unknown";
}

function checkRateLimit(ip: string, now: number): { ok: boolean; retryAfter: number } {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    hits.set(ip, recent);
    const retryAfter = Math.max(1, Math.ceil((recent[0]! + WINDOW_MS - now) / 1000));
    return { ok: false, retryAfter };
  }
  recent.push(now);
  hits.set(ip, recent);
  // Opportunistic cleanup so the map cannot grow forever.
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  return { ok: true, retryAfter: 0 };
}

const MAX_BODY_BYTES = 32 * 1024;

function buildEmail(d: ContactInquiry) {
  const rows: Array<[string, string]> = [
    ["Name", d.name],
    ["Email", d.email],
    ["Company", d.company ?? "—"],
    ["Service", serviceLabel(d.service)],
    ["Budget", budgetLabel(d.budget)],
    ["Timeline", timelineLabel(d.timeline)],
  ];
  const text =
    "New project inquiry from " + d.name + "\n\n" +
    rows.map(([k, v]) => k + ": " + v).join("\n") +
    "\n\nMessage:\n" + d.message + "\n";
  const html =
    '<div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;line-height:1.5">' +
    "<h2>New project inquiry</h2><table cellpadding=\"6\" style=\"border-collapse:collapse\">" +
    rows
      .map(([k, v]) => '<tr><td style="font-weight:600;vertical-align:top">' + escapeHtml(k) + "</td><td>" + escapeHtml(v) + "</td></tr>")
      .join("") +
    '</table><h3>Message</h3><p style="white-space:pre-wrap">' + escapeHtml(d.message).replace(/\r?\n/g, "<br>") + "</p></div>";
  return { subject: "New inquiry: " + d.name + " (" + serviceLabel(d.service) + ")", text, html };
}

export async function POST(request: NextRequest) {
  const now = Date.now();

  const limit = checkRateLimit(clientIp(request), now);
  if (!limit.ok) {
    return Response.json(
      { ok: false, error: "Too many messages from this connection. Please try again later." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return Response.json({ ok: false, error: "Request too large." }, { status: 413 });
  }
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const result = validateContact(body, now);
  if (!result.ok && result.spam) {
    // Honeypot filled: pretend success so the bot does not learn it was caught.
    return Response.json({ ok: true });
  }
  if (!result.ok) {
    if (result.tooFast && Object.keys(result.fieldErrors).length === 0) {
      return Response.json(
        { ok: false, error: "That was submitted very quickly. Please review your message and try again.", fieldErrors: {} },
        { status: 400 },
      );
    }
    return Response.json(
      { ok: false, error: "Please fix the highlighted fields.", fieldErrors: result.fieldErrors },
      { status: 400 },
    );
  }

  const inquiry = result.data;
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Bernalforge <onboarding@resend.dev>";
  const email = buildEmail(inquiry);

  if (!apiKey || !to) {
    console.info("[contact] preview mode (RESEND_API_KEY / CONTACT_TO_EMAIL not set). Inquiry received:", {
      name: inquiry.name,
      email: inquiry.email,
      company: inquiry.company,
      service: inquiry.service,
      budget: inquiry.budget,
      timeline: inquiry.timeline,
      messageChars: inquiry.message.length,
    });
    return Response.json({
      ok: true,
      mode: "preview",
      message: "Preview mode: your inquiry was validated but email delivery is not configured yet.",
    });
  }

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
      return Response.json(
        { ok: false, error: "We could not send your message right now. Please try again in a moment." },
        { status: 502 },
      );
    }
  } catch (err) {
    console.error("[contact] Resend request failed:", err instanceof Error ? err.message : "unknown error");
    return Response.json(
      { ok: false, error: "We could not send your message right now. Please try again in a moment." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true, mode: "live" });
}
