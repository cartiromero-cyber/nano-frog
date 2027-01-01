import { PHONE, PHONE_TEL } from "@/content/site";

export default function CTASection() {
 // Changes 001 + 003 (approved): both buttons now go somewhere real — the booking page,
 // and click-to-call when NEXT_PUBLIC_PHONE is configured (falls back to /book until then).
 const talkHref = PHONE ? PHONE_TEL : "/book";
 const talkLabel = PHONE ? `Call ${PHONE}` : "Talk to Elytra Shield";
 return (
 <section className="pad fcta" id="assess"
 dangerouslySetInnerHTML={{ __html: `
 <div class="nano"></div>
 <div class="wrap">
 <div class="reveal">
 <span class="eyebrow lt" style="justify-content:center">No obligation · Documented · Honest</span>
 <h2>Know Before You Replace.</h2>
 <p>Request a free Roof Health Assessment™ in Macon, Warner Robins, Centerville, Bonaire, Perry or Byron.</p>
 <div style="max-width:640px;margin:26px auto 0;text-align:left">
 <div style="font-family:var(--disp);font-weight:600;color:#fff;text-align:center;margin-bottom:14px">What you’ll take away</div>
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px 26px;font-size:.92rem;color:var(--muted-d)">
 <span>✓ Photos of visible damage</span>
 <span>✓ Roof Health Score™</span>
 <span>✓ Written recommendation</span>
 <span>✓ A report you keep</span>
 </div>
 <p style="text-align:center;font-size:.8rem;color:var(--muted-d);margin-top:14px">We offer combined repair and preservation for eligible roofs. We don’t provide standalone repair or emergency dispatch.</p>
 <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:16px">
 <span style="border:1px solid rgba(126,217,87,.5);border-radius:999px;padding:7px 16px;font-size:.78rem;color:rgba(234,242,248,.9)"><b style="color:var(--score)">✓</b> No obligation</span>
 <span style="border:1px solid rgba(126,217,87,.5);border-radius:999px;padding:7px 16px;font-size:.78rem;color:rgba(234,242,248,.9)"><b style="color:var(--score)">✓</b> Photo documentation</span>
 <span style="border:1px solid rgba(126,217,87,.5);border-radius:999px;padding:7px 16px;font-size:.78rem;color:rgba(234,242,248,.9)"><b style="color:var(--score)">✓</b> Written findings</span>
 </div>
 </div>
 <div class="cta-row">
 <a class="btn btn-g btn-pulse" href="/book">Request My Free Assessment
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
 <a class="btn btn-o" href="${talkHref}">${talkLabel}</a>
 </div>
 </div>
 </div>
` }}
 />
 );
}
