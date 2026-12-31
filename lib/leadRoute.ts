import { NextRequest, NextResponse } from "next/server";
import type { LeadType, LeadPayload } from "@/types";
import { saveLeadDurable, recordNotificationStatus, type LeadAttribution } from "@/lib/leads";
import { sendLeadNotification, sendBookingConfirmation } from "@/lib/email";
import { checkRateLimit } from "@/lib/rateLimit";
import { logLeadEvent } from "@/lib/leadEvents";

/**
 * Shared public-lead route handler — the ZERO-LOSS CONTRACT in one place.
 *
 *   receive → rate-limit → honeypot → validate → PERSIST (authoritative)
 *   → respond success ONLY IF PERSISTED → notifications as secondary workflow
 *
 * Rules enforced here:
 * - ok:true ⇔ the lead row exists in Supabase (production). No exceptions.
 * - Persistence failure returns HTTP 500 { ok:false, code:"LEAD_PERSISTENCE_FAILED" } —
 *   a controlled error with no database internals leaked to the browser.
 * - Email failures are recorded (lead_events + leads.notification_status) and
 *   NEVER convert a saved lead into a client-facing error.
 * - Every stage emits a durable audit event keyed by submission_id.
 */

interface LeadRouteConfig {
  type: LeadType;
  route: string;
  notifySubject: string;
  successMessage: string;
  validate: (data: Record<string, unknown>) => { valid: boolean; errors?: Record<string, string> };
  /** Send the homeowner-facing confirmation email too (assessment bookings). */
  confirmToCustomer?: boolean;
}

function extractAttribution(data: Record<string, unknown>): LeadAttribution {
  const a = (data._attribution ?? {}) as Record<string, unknown>;
  const s = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim().slice(0, 300) : undefined);
  return {
    sourcePage: s(a.sourcePage), referrer: s(a.referrer),
    utmSource: s(a.utmSource), utmMedium: s(a.utmMedium), utmCampaign: s(a.utmCampaign),
    utmContent: s(a.utmContent), utmTerm: s(a.utmTerm),
    gclid: s(a.gclid), gbraid: s(a.gbraid), wbraid: s(a.wbraid),
  };
}

export function createLeadHandler(cfg: LeadRouteConfig) {
  return async function POST(req: NextRequest) {
    const source = `website-${cfg.type}`;
    try {
      if (!(await checkRateLimit(req))) {
        await logLeadEvent({ eventType: "RATE_LIMITED", source, route: cfg.route });
        return NextResponse.json({ ok: false, error: "Too many requests. Please try again in a moment." }, { status: 429 });
      }
      const data = (await req.json().catch(() => null)) as Record<string, unknown> | null;
      if (!data) return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });

      // Honeypot: bots see success (so they stop), humans are unaffected. Audited.
      if (typeof data.company === "string" && data.company.trim() !== "") {
        await logLeadEvent({ eventType: "HONEYPOT_REJECTED", source, route: cfg.route });
        return NextResponse.json({ ok: true });
      }

      const { valid, errors } = cfg.validate(data);
      if (!valid) {
        await logLeadEvent({ eventType: "VALIDATION_FAILED", source, route: cfg.route, metadata: { fields: Object.keys(errors ?? {}) } });
        return NextResponse.json({ ok: false, errors }, { status: 400 });
      }

      // ── AUTHORITATIVE PERSISTENCE ──────────────────────────────────
      const attribution = extractAttribution(data);
      delete data._attribution;
      const saved = await saveLeadDurable(cfg.type, data as unknown as LeadPayload, attribution, cfg.route);

      if (!saved.ok) {
        await logLeadEvent({ submissionId: saved.submissionId, eventType: "CLIENT_ERROR_RETURNED", source, route: cfg.route, errorCode: "LEAD_PERSISTENCE_FAILED" });
        return NextResponse.json(
          {
            ok: false,
            code: "LEAD_PERSISTENCE_FAILED",
            error: "We couldn't save your request just now. Nothing was lost on your end — please try again in a moment.",
          },
          { status: 500 }
        );
      }

      // ── SECONDARY WORKFLOW: notifications (can never undo success) ──
      const { lead, submissionId, reference } = saved;
      await logLeadEvent({ leadId: lead.id, submissionId, eventType: "NOTIFICATION_ATTEMPTED", source, route: cfg.route });
      const notify = await sendLeadNotification(cfg.notifySubject, lead, reference);
      await logLeadEvent({
        leadId: lead.id, submissionId, source, route: cfg.route,
        eventType: notify.status === "sent" ? "NOTIFICATION_SENT" : notify.status === "failed" ? "NOTIFICATION_FAILED" : "NOTIFICATION_SKIPPED",
        errorMessage: notify.detail,
      });
      if (saved.durable) await recordNotificationStatus(lead.id, notify.status);
      if (cfg.confirmToCustomer) await sendBookingConfirmation(lead); // best-effort; outcome logged inside

      await logLeadEvent({ leadId: lead.id, submissionId, eventType: "CLIENT_SUCCESS_RETURNED", source, route: cfg.route, metadata: { reference } });
      return NextResponse.json({ ok: true, id: lead.id, submissionId, reference, message: cfg.successMessage });
    } catch (err) {
      console.error(`[LEAD-ROUTE:${cfg.route}]`, err);
      await logLeadEvent({ eventType: "CLIENT_ERROR_RETURNED", source, route: cfg.route, errorCode: "UNHANDLED", errorMessage: err instanceof Error ? err.message : "unknown" });
      return NextResponse.json(
        { ok: false, error: "Something went wrong. Please call us or try again shortly." },
        { status: 500 }
      );
    }
  };
}
