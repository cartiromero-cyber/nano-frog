import { supabaseAdmin } from "@/lib/supabase/admin";

/**
 * Durable lead-event audit trail (supabase/lead_events.sql).
 *
 * Design rules:
 * - BEST-EFFORT and NON-THROWING: the audit trail must never break the
 *   pipeline it audits. Failures fall back to structured console logging,
 *   which Vercel retains short-term.
 * - NO PII in events: identifiers, counts, and sanitized error strings only.
 *   The lead row itself is the PII store; events reference it by id.
 */

export type LeadEventType =
  | "SUBMISSION_RECEIVED" | "VALIDATION_PASSED" | "VALIDATION_FAILED"
  | "PERSISTENCE_ATTEMPTED" | "PERSISTENCE_SUCCEEDED" | "PERSISTENCE_FAILED"
  | "NOTIFICATION_ATTEMPTED" | "NOTIFICATION_SENT" | "NOTIFICATION_FAILED" | "NOTIFICATION_SKIPPED"
  | "CLIENT_SUCCESS_RETURNED" | "CLIENT_ERROR_RETURNED"
  | "DUPLICATE_DETECTED" | "RATE_LIMITED" | "HONEYPOT_REJECTED";

export interface LeadEvent {
  leadId?: string;
  submissionId?: string;
  eventType: LeadEventType;
  source?: string;
  route?: string;
  status?: string;
  errorCode?: string;
  /** Sanitized before storage: truncated, never raw payloads. */
  errorMessage?: string;
  /** Safe metadata only — field NAMES, counts, reference codes. Never values of PII fields. */
  metadata?: Record<string, unknown>;
}

const environment = () =>
  process.env.VERCEL_ENV || (process.env.NODE_ENV === "production" ? "production" : "development");

const sanitize = (s?: string) => (s ? s.replace(/\s+/g, " ").slice(0, 300) : undefined);

export async function logLeadEvent(ev: LeadEvent): Promise<void> {
  const row = {
    lead_id: ev.leadId ?? null,
    submission_id: ev.submissionId ?? null,
    event_type: ev.eventType,
    source: ev.source ?? null,
    route: ev.route ?? null,
    environment: environment(),
    status: ev.status ?? null,
    error_code: ev.errorCode ?? null,
    error_message_sanitized: sanitize(ev.errorMessage) ?? null,
    metadata: ev.metadata ?? {},
  };
  try {
    const db = supabaseAdmin();
    if (!db) {
      console.log("[LEAD-EVENT:log-only]", JSON.stringify(row));
      return;
    }
    const { error } = await db.from("lead_events").insert(row);
    if (error) console.error("[LEAD-EVENT:insert-failed]", error.message, JSON.stringify(row));
  } catch (err) {
    console.error("[LEAD-EVENT:error]", err, JSON.stringify(row));
  }
}

/**
 * Customer-friendly reference, e.g. ELY-20260813-K7Q2M. Unambiguous alphabet
 * (no 0/O/1/I/L). Cosmetic only — the UUID submission_id is the real key.
 */
export function makeReference(date = new Date()): string {
  const alphabet = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
  let tail = "";
  for (let i = 0; i < 5; i++) tail += alphabet[Math.floor(Math.random() * alphabet.length)];
  const ymd = date.toISOString().slice(0, 10).replace(/-/g, "");
  return `ELY-${ymd}-${tail}`;
}
