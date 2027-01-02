'use client';
import { useEffect, useRef, useState } from "react";
import { trackFormSubmit } from "@/lib/analytics";

const field = "w-full border rounded-md px-3 py-2 text-[15px]";
const label = "block text-sm font-medium mb-1";

// Change 002 rev B (owner decision): Required — Name, Phone, Property Address, Email.
// Zero-loss contract (Aug 2026): the success screen appears ONLY when the API
// confirms durable persistence. On failure the form stays mounted with every
// value preserved, a calm retry message, and a phone fallback when available.
// Attribution (utm_*, referrer, landing page) is captured silently — never
// asked of the customer.
export default function AssessmentForm({ cta = "Book My Free Assessment" }: { cta?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");
  const [reference, setReference] = useState("");
  const attribution = useRef<Record<string, string>>({});

  useEffect(() => {
    // Silent source attribution: URL params + referrer + landing path.
    try {
      const q = new URLSearchParams(window.location.search);
      const grab = (k: string) => q.get(k)?.slice(0, 200) || undefined;
      const a: Record<string, string | undefined> = {
        utmSource: grab("utm_source"), utmMedium: grab("utm_medium"), utmCampaign: grab("utm_campaign"),
        utmContent: grab("utm_content"), utmTerm: grab("utm_term"),
        gclid: grab("gclid"), gbraid: grab("gbraid"), wbraid: grab("wbraid"), // ad click ids: match a sale back to its ad
        referrer: document.referrer || undefined,
        sourcePage: window.location.pathname,
      };
      attribution.current = Object.fromEntries(Object.entries(a).filter(([, v]) => v)) as Record<string, string>;
    } catch { /* attribution is never worth breaking the form over */ }
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const f = new FormData(e.currentTarget);
    const payload = {
      name: f.get("name"),
      phone: f.get("phone"),
      address: f.get("address"),
      email: f.get("email"),
      company: f.get("company"), // honeypot
      _attribution: attribution.current,
    };
    try {
      const res = await fetch("/api/leads/assessment", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setStatus("ok"); setMsg(data.message || ""); setReference(data.reference || "");
        trackFormSubmit("assessment", data.reference);
      } else {
        setStatus("error");
        setMsg(data.error || (data.errors ? Object.values(data.errors as Record<string, string>).join(" ") : "Please check the form and try again."));
      }
    } catch {
      setStatus("error");
      setMsg("We couldn't reach our server. Your details are still in the form — please try again in a moment.");
    }
  }

  // Success — shown ONLY after the API confirmed the lead is durably saved.
  if (status === "ok") return (
    <div className="grid gap-2">
      <h3 style={{ fontFamily: "var(--disp)", color: "var(--ink)" }}>Request received.</h3>
      {reference ? (
        <p className="text-[15px]" style={{ color: "var(--muted)" }}>
          Your reference: <b style={{ color: "var(--ink)" }}>{reference}</b>
        </p>
      ) : null}
      <p className="text-[15px]" style={{ color: "var(--muted)" }}>{msg}</p>
      <p className="text-[15px]" style={{ color: "var(--muted)" }}>
        What happens next: we&rsquo;ll call or text within one business day to confirm your assessment window.
        The visit takes about 30 minutes, and the documented Roof Health Report&trade; is yours to keep —
        whatever it says.
      </p>
    </div>
  );

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div><label className={label}>Name</label><input name="name" required autoComplete="name" className={field} /></div>
      <div><label className={label}>Phone</label><input name="phone" required type="tel" autoComplete="tel" className={field} /></div>
      <div><label className={label}>Property address</label><input name="address" required autoComplete="street-address" placeholder="Street, city" className={field} /></div>
      <div><label className={label}>Email <span className="font-normal" style={{ color: "var(--muted)" }}>(your report is delivered here)</span></label>
        <input name="email" type="email" required autoComplete="email" className={field} /></div>
      <button type="submit" className="btn btn-g" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : status === "error" ? "Try Again" : cta}
      </button>
      <p className="text-sm" style={{ color: "var(--muted)", margin: 0 }}>Free · No obligation · No subscription · You keep the report</p>
      <p className="text-sm" style={{ color: "var(--muted)", margin: 0 }}>By sending this, you agree we may call or text you about your request. <a href="/privacy" style={{ textDecoration: "underline" }}>Privacy</a></p>
      {status === "error" && (
        <p className="text-sm" style={{ color: "#C0532E" }}>
          {msg} Your entries above are unchanged — nothing was lost on your side.
        </p>
      )}
    </form>
  );
}
