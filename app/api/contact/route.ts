import { validateContact } from "@/lib/validation";
import { createLeadHandler } from "@/lib/leadRoute";

export const runtime = "nodejs";

// Zero-loss contract — see lib/leadRoute.ts. (Form currently unmounted; the
// endpoint stays live and audited so nothing sent here can vanish.)
export const POST = createLeadHandler({
  type: "contact",
  route: "/api/contact",
  notifySubject: "New Contact Message",
  successMessage: "Thanks for reaching out — we’ll get back to you soon.",
  validate: validateContact,
});
