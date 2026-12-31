import { randomUUID } from "crypto";
import type { Lead, LeadType, LeadPayload } from "@/types";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { logLeadEvent, makeReference } from "@/lib/leadEvents";

/**
 * ZERO-LOSS LEAD CONTRACT (reliability hardening, Aug 2026)
 *
 * The old saveLead() caught persistence errors, logged them, and let the API
 * route return success anyway — a visitor could see "Request received" while
 * the lead existed only in short-lived serverless logs. That is now forbidden.
 *
 * New contract:
 * - saveLeadDurable() returns a TYPED result. ok:true means the row exists in
 *   the authoritative datastore (Supabase `leads`). Nothing else earns ok:true
 *   in production.
 * - Every attempt is traced in lead_events under a UUID submission_id plus a
 *   customer-friendly reference (ELY-YYYYMMDD-XXXXX).
 * - Email is SECONDARY and can never influence this result.
 * - Development convenience: with no store configured outside production, we
 *   return ok with durable:false so the form is testable locally. The API
 *   route refuses to treat durable:false as success in production.
 */

export interface LeadAttribution {
  sourcePage?: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  gclid?: string;
  gbraid?: string;
  wbraid?: string;
}

export type SaveLeadResult =
  | { ok: true; lead: Lead; submissionId: string; reference: string; durable: boolean; duplicateOf?: string }
  | { ok: false; code: "STORE_NOT_CONFIGURED" | "STORE_UNAVAILABLE" | "INSERT_FAILED"; message: string; submissionId: string };

const clean = (v: unknown): string | null => (typeof v === "string" && v.trim() ? v.trim().slice(0, 500) : null);

export async function saveLeadDurable(
  type: LeadType,
  data: LeadPayload,
  attribution: LeadAttribution = {},
  route = ""
): Promise<SaveLeadResult> {
  const submissionId = randomUUID();
  const reference = makeReference();
  const source = `website-${type}`;
  const isProd = (process.env.VERCEL_ENV || process.env.NODE_ENV) === "production";
  const lead: Lead = { id: submissionId, type, createdAt: new Date().toISOString(), data };

  await logLeadEvent({ submissionId, eventType: "PERSISTENCE_ATTEMPTED", source, route, metadata: { reference } });

  if (process.env.LEAD_STORE !== "supabase") {
    // Last-resort recovery record — still never the success path in production.
    console.error("[LEAD:ERROR] LEAD_STORE is not 'supabase' — lead NOT stored durably.", JSON.stringify(lead));
    if (isProd) {
      await logLeadEvent({ submissionId, eventType: "PERSISTENCE_FAILED", source, route, errorCode: "STORE_NOT_CONFIGURED", errorMessage: "LEAD_STORE env var is not set to supabase in production" });
      return { ok: false, code: "STORE_NOT_CONFIGURED", message: "Lead storage is not configured.", submissionId };
    }
    return { ok: true, lead, submissionId, reference, durable: false };
  }

  const db = supabaseAdmin();
  if (!db) {
    console.error("[LEAD:ERROR] LEAD_STORE=supabase but SUPABASE env vars are missing — lead NOT stored durably.", JSON.stringify(lead));
    if (isProd) {
      await logLeadEvent({ submissionId, eventType: "PERSISTENCE_FAILED", source, route, errorCode: "STORE_UNAVAILABLE", errorMessage: "Supabase admin client unavailable (missing URL or service-role key)" });
      return { ok: false, code: "STORE_UNAVAILABLE", message: "Lead storage is unavailable.", submissionId };
    }
    return { ok: true, lead, submissionId, reference, durable: false };
  }

  const d = data as { name?: string; email?: string; phone?: string; address?: string; city?: string };

  // Duplicate detection (24h window, same email or phone). Documented behavior:
  // duplicates are STILL SAVED — zero-loss beats dedupe — but flagged in the
  // audit trail so the CRM/report can group them.
  let duplicateOf: string | undefined;
  try {
    const since = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
    const email = clean(d.email)?.toLowerCase();
    const phone = clean(d.phone);
    if (email || phone) {
      let q = db.from("leads").select("id").gte("created_at", since).limit(1);
      if (email && phone) q = q.or(`email.ilike.${email},phone.eq.${phone}`);
      else if (email) q = q.ilike("email", email);
      else if (phone) q = q.eq("phone", phone);
      const { data: dupes } = await q;
      if (dupes && dupes.length) duplicateOf = dupes[0].id as string;
    }
  } catch { /* dedupe is best-effort; never blocks persistence */ }

  const { error } = await db.from("leads").insert({
    id: lead.id,
    name: clean(d.name), email: clean(d.email), phone: clean(d.phone),
    address: clean(d.address), city: clean(d.city),
    source, status: "new",
    submission_id: submissionId,
    reference,
    source_page: clean(attribution.sourcePage),
    referrer: clean(attribution.referrer),
    utm_source: clean(attribution.utmSource),
    utm_medium: clean(attribution.utmMedium),
    utm_campaign: clean(attribution.utmCampaign),
    attribution: {
      ...(clean(attribution.utmContent) ? { utm_content: clean(attribution.utmContent) } : {}),
      ...(clean(attribution.utmTerm) ? { utm_term: clean(attribution.utmTerm) } : {}),
      ...(clean(attribution.gclid) ? { gclid: clean(attribution.gclid) } : {}),
      ...(clean(attribution.gbraid) ? { gbraid: clean(attribution.gbraid) } : {}),
      ...(clean(attribution.wbraid) ? { wbraid: clean(attribution.wbraid) } : {}),
    },
    notification_status: "pending",
  });

  if (error) {
    // NEVER swallowed: loud log (recovery record) + durable event + typed failure.
    console.error("[LEAD:ERROR] Supabase insert failed — lead NOT stored durably.", error.message, JSON.stringify(lead));
    await logLeadEvent({ submissionId, eventType: "PERSISTENCE_FAILED", source, route, errorCode: "INSERT_FAILED", errorMessage: error.message });
    return { ok: false, code: "INSERT_FAILED", message: "Could not save the lead.", submissionId };
  }

  await logLeadEvent({ leadId: lead.id, submissionId, eventType: "PERSISTENCE_SUCCEEDED", source, route, metadata: { reference } });
  if (duplicateOf) {
    await logLeadEvent({ leadId: lead.id, submissionId, eventType: "DUPLICATE_DETECTED", source, route, metadata: { duplicate_of: duplicateOf } });
  }
  return { ok: true, lead, submissionId, reference, durable: true, duplicateOf };
}

/** Record the outcome of the (secondary) notification attempt on the lead row. */
export async function recordNotificationStatus(leadId: string, status: "sent" | "failed" | "skipped"): Promise<void> {
  try {
    const db = supabaseAdmin();
    if (!db) return;
    await db.from("leads").update({ notification_status: status, last_notification_at: new Date().toISOString() }).eq("id", leadId);
  } catch (err) {
    console.error("[LEAD:notif-status-error]", err);
  }
}
