import { validateInsurance } from "@/lib/validation";
import { createLeadHandler } from "@/lib/leadRoute";

export const runtime = "nodejs";

// Zero-loss contract — see lib/leadRoute.ts. (Form currently unmounted; the
// endpoint stays live and audited so nothing sent here can vanish.)
export const POST = createLeadHandler({
  type: "insurance-review",
  route: "/api/leads/insurance-review",
  notifySubject: "New Roof Insurance Concern",
  successMessage: "Thanks! We’ll review your situation and follow up shortly.",
  validate: validateInsurance,
});
