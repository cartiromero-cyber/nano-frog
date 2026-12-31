import type { Lead } from "@/types";

/**
 * Email is SECONDARY (zero-loss lead contract): a notification failure must
 * never erase or invalidate a persisted lead. Both senders now return a typed
 * outcome so routes can record NOTIFICATION_SENT / _FAILED / _SKIPPED in the
 * durable lead_events audit trail instead of failures vanishing into logs.
 */
export type EmailOutcome = { status: "sent" | "failed" | "skipped"; detail?: string };

/**
 * Change 014 (approved, simple): booking confirmation to the homeowner when they
 * provided an email. Env-gated — "skipped" until Resend is configured.
 */
export async function sendBookingConfirmation(lead: Lead): Promise<EmailOutcome> {
  const key = process.env.RESEND_API_KEY;
  const email = (lead.data as { email?: string }).email;
  if (!key || !email) {
    console.log("[EMAIL:confirmation-skipped]", lead.id);
    return { status: "skipped", detail: !key ? "RESEND_API_KEY not set" : "no homeowner email" };
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.LEAD_FROM_EMAIL || "leads@elytrashield.us",
        to: email,
        subject: "Your free Roof Health Assessment — request received",
        html:
          `<div style="background:#F2F7FA;padding:24px 10px;font-family:Inter,Arial,sans-serif;color:#16314A">` +
          `<div style="max-width:560px;margin:auto;background:#fff;border:1px solid #E2EBF1;border-radius:14px;overflow:hidden">` +
          `<div style="background:#0B1320;border-bottom:4px solid #39B54A;padding:16px 22px">` +
          `<table style="border-collapse:collapse"><tr>` +
          `<td style="padding-right:12px"><img src="${(process.env.NEXT_PUBLIC_SITE_URL || "https://elytrashield.us")}/assets/elytra-shield-icon.png" width="42" height="42" alt="Elytra Shield" style="display:block;border-radius:8px" /></td>` +
          `<td><div style="color:#fff;font-size:19px;font-weight:800;letter-spacing:.02em">ELYTRA SHIELD</div>` +
          `<div style="color:#39B54A;font-size:9px;letter-spacing:.28em;margin-top:2px">ROOF PRESERVATION</div></td>` +
          `</tr></table></div>` +
          `<div style="padding:28px 24px;font-size:16px;line-height:1.55">` +
          `<h1 style="font:800 26px/1.2 Montserrat,Arial,sans-serif;color:#0B1320;margin:0 0 14px">We received your request.</h1>` +
          `<p style="margin:0 0 22px">Thanks for requesting a free Roof Health Assessment. We’ll call or text within <strong>one business day</strong> to confirm a time that works for you.</p>` +
          `<div style="background:#F2F7FA;border-left:4px solid #39B54A;padding:16px 18px"><strong>What to expect</strong><br>The visit takes about 30 minutes. You’ll get a written Roof Health Report™ to keep, whatever we find.</div>` +
          `<p style="margin:22px 0 0">If you need a new roof, we’ll tell you.</p></div>` +
          `<div style="padding:18px 24px;border-top:1px solid #E2EBF1;font-size:14px"><strong>Protect What Protects Your Home.</strong><br><a style="color:#2E6FB7" href="https://elytrashield.us/">elytrashield.us</a></div></div></div>`,
        text:
          "Thanks for requesting a free Elytra Shield Roof Health Assessment.\n\n" +
          "What happens next:\n" +
          "1. We'll call or text within one business day to confirm your assessment window.\n" +
          "2. The visit takes about 30 minutes.\n" +
          "3. You receive a documented Roof Health Report(tm) — yours to keep, whatever it says.\n\n" +
          "If you need a new roof, we'll tell you.\n\n— Elytra Shield · Roof Preservation",
      }),
    });
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      console.error("[EMAIL:confirmation-failed]", res.status, body.slice(0, 200));
      return { status: "failed", detail: `Resend HTTP ${res.status}` };
    }
    return { status: "sent" };
  } catch (err) {
    console.error("[EMAIL:error]", err);
    return { status: "failed", detail: err instanceof Error ? err.message : "unknown error" };
  }
}

/**
 * Instant internal lead notification (owner audit request): fires immediately from the
 * /api/leads/assessment route with (1) a branded HTML body showing every captured field
 * and (2) an Elytra Shield–branded PDF attachment (lib/leadPdf.ts) for download/filing.
 * Env-gated: "skipped" until RESEND_API_KEY + LEAD_NOTIFY_EMAIL are set.
 * Accepts an optional customer reference for subject-line traceability.
 */
export async function sendLeadNotification(subject: string, lead: Lead, reference?: string): Promise<EmailOutcome> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_NOTIFY_EMAIL;
  if (!key || !to) {
    console.log("[EMAIL:skipped]", subject, lead.id);
    return { status: "skipped", detail: !key ? "RESEND_API_KEY not set" : "LEAD_NOTIFY_EMAIL not set" };
  }
  const d = lead.data as { name?: string; phone?: string; email?: string; address?: string };
  const esc = (s?: string) => String(s ?? "—").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const row = (label: string, value?: string, link?: string) =>
    `<tr><td style="padding:8px 14px;color:#5C6F7E;font-size:12px;letter-spacing:.06em;border-bottom:1px solid #E2EBF1">${label}</td>` +
    `<td style="padding:8px 14px;color:#0B1320;font-weight:600;border-bottom:1px solid #E2EBF1">${link ? `<a href="${link}" style="color:#39B54A">${esc(value)}</a>` : esc(value)}</td></tr>`;
  const html =
    `<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;border:1px solid #E2EBF1;border-radius:12px;overflow:hidden">` +
    `<div style="background:#0B1320;border-bottom:4px solid #39B54A;padding:16px 22px">` +
    `<table style="border-collapse:collapse"><tr>` +
    `<td style="padding-right:12px"><img src="${(process.env.NEXT_PUBLIC_SITE_URL || "https://elytrashield.us")}/assets/elytra-shield-icon.png" width="42" height="42" alt="Elytra Shield" style="display:block;border-radius:8px" /></td>` +
    `<td><div style="color:#fff;font-size:19px;font-weight:800;letter-spacing:.02em">ELYTRA SHIELD</div>` +
    `<div style="color:#39B54A;font-size:9px;letter-spacing:.28em;margin-top:2px">ROOF PRESERVATION</div></td>` +
    `</tr></table></div>` +
    `<div style="padding:20px 22px">` +
    `<div style="font-size:16px;font-weight:700;color:#0B1320;margin-bottom:4px">New Roof Health Assessment request</div>` +
    `<div style="font-size:12px;color:#5C6F7E;margin-bottom:14px">Contact within one business day to confirm the window. Full details attached as PDF.</div>` +
    `<table style="width:100%;border-collapse:collapse">` +
    row("NAME", d.name) +
    row("PHONE", d.phone, d.phone ? `tel:${d.phone}` : undefined) +
    row("EMAIL", d.email, d.email ? `mailto:${d.email}` : undefined) +
    row("PROPERTY ADDRESS", d.address) +
    row("RECEIVED", new Date(lead.createdAt).toLocaleString()) +
    row("LEAD ID", lead.id) +
    (reference ? row("REFERENCE", reference) : "") +
    `</table>` +
    `<div style="font-size:10px;color:#5C6F7E;margin-top:14px">No photo, no score · Inspectors are never paid on treatment sales · The homeowner receives the entire score.</div>` +
    `</div></div>`;
  try {
    const { buildLeadPdfBase64 } = await import("./leadPdf");
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.LEAD_FROM_EMAIL || "leads@elytrashield.us",
        to,
        subject: reference ? `${subject} [${reference}]` : subject,
        html,
        text: `New ${lead.type} lead (${lead.id})${reference ? ` ref ${reference}` : ""}\n\n` + JSON.stringify(lead.data, null, 2),
        attachments: [{ filename: `elytra-lead-${lead.id.slice(0, 8)}.pdf`, content: buildLeadPdfBase64(lead) }],
      }),
    });
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      console.error("[EMAIL:notify-failed]", res.status, body.slice(0, 200));
      return { status: "failed", detail: `Resend HTTP ${res.status}` };
    }
    return { status: "sent" };
  } catch (err) {
    console.error("[EMAIL:error]", err);
    return { status: "failed", detail: err instanceof Error ? err.message : "unknown error" };
  }
}
