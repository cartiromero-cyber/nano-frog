import { validateAssessment } from "@/lib/validation";
import { createLeadHandler } from "@/lib/leadRoute";

export const runtime = "nodejs";

// Zero-loss contract: success is returned ONLY after the lead is durably
// persisted. Email is secondary. Full pipeline audit in lead_events.
export const POST = createLeadHandler({
  type: "assessment",
  route: "/api/leads/assessment",
  notifySubject: "New Free Roof Assessment request",
  successMessage: "Thanks! We’ll call or text within one business day to confirm your assessment window.",
  validate: validateAssessment,
  confirmToCustomer: true, // Change 014: simple homeowner confirmation
});
