import { PHONE, PHONE_TEL } from "@/content/site";

export default function Footer({home=false}: {home?: boolean}) {
 // Changes 003 + 004 (approved): every footer link now points to a real, existing page;
 // click-to-call renders when NEXT_PUBLIC_PHONE is configured. Design unchanged.
 const phoneRow = PHONE ? `<a href="${PHONE_TEL}" style="display:block;margin-top:10px;font-weight:600">${PHONE}</a>` : "";
 return (
 <footer
 dangerouslySetInnerHTML={{ __html: `
 <div class="wrap">
 <div class="fgrid">
 <div>
 <a href="/"><img src="/assets/elytra-shield-logo.png" alt="Elytra Shield — Roof Preservation" style="height:60px;width:auto;display:block"></a>
 <p class="fdesc">${home ? "Protect What Protects Your Home.™" : "Protect what protects your home. Advanced roof preservation, an honest Roof Health Assessment™, and documentation you keep."}</p>
 ${phoneRow}
 </div>
${home ? ` <div><h5>Homeowners</h5><a href="/roof-repair">Roof Repair &amp; Preservation</a><a href="#score">Roof Assessment</a><a href="/roof-insurance/">Roof Insurance</a></div>
 <div><h5>Compare options</h5><a href="/second-opinion">Second Opinion</a><a href="/sample-report">Sample Report</a><a href="/learning-center/">Learning Center</a></div>
 <div><h5>Company</h5><a href="/faq/">Frequently Asked Questions</a><a href="/privacy">Privacy</a></div>` : ` <div><h5>Homeowners</h5><a href="/roof-repair">Roof Repair &amp; Preservation</a><a href="/#what-is-elytra-shield">Roof Preservation</a><a href="/#qualify">Is My Roof a Candidate?</a><a href="/roof-insurance/">Roof &amp; Insurance</a><a href="/learning-center/roof-preservation-vs-replacement/">Cost vs. Replacement</a></div>
 <div><h5>Commercial</h5><a href="/learning-center/">Roof Asset Management</a><a href="/learning-center/roof-preservation-vs-replacement/">Restore vs. Replace</a><a href="/book">Request Assessment</a></div>
 <div><h5>Company</h5><a href="/faq/">Frequently Asked Questions</a><a href="/learning-center/">Learning Center</a><a href="/roof-health-score/">The Roof Health Assessment™</a><a href="/sample-report">Sample Report</a><a href="/book">Free Assessment</a></div>`}
 </div>
 <div class="fbot">
 <span>© 2026 Elytra Shield. All rights reserved. Elytra Shield is an independent roof-preservation service and is not affiliated with any shingle or product manufacturer.</span>
 <span>Inspection required. For qualifying roofs. Roof preservation is a maintenance treatment, not a roof replacement or guarantee of outcomes.</span>
 </div>
 </div>
` }}
 />
 );
}
