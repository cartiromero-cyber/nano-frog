export default function ProblemSection() {
 return (
 <section className="pad" id="problem"
 dangerouslySetInnerHTML={{ __html: `
 <div class="wrap">
 <div class="shead reveal">
 <span class="eyebrow">Middle Georgia homeowners</span>
 <h2>Can my roof be repaired, or do I need to replace it?</h2>
 <p class="muted">Start with the question you need answered. Bring any estimate you already have to your visit.</p>
 </div>
 <div class="grid4">
 <div class="pcard reveal"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg></div><h3>I’ve noticed a leak</h3><p>A ceiling stain can be several feet from the source. Tell us when it appears. If water is coming in now, seek immediate local help. Don’t wait for a form reply. <a href="/roof-repair"><u>Read the leak guide →</u></a></p></div>
 <div class="pcard reveal"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></div><h3>My insurer approved repairs</h3><p>We’ll compare the itemized estimate with what we see. We’ll explain additional work and costs separately. Your insurer decides coverage. <a href="/faq/#insurance"><u>Insurance questions →</u></a></p></div>
 <div class="pcard reveal"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/></svg></div><h3>I have a replacement quote</h3><p>Were you told the shingles are too brittle to repair? We’ll show you what we see around the damage and why that matters.</p></div>
 <div class="pcard reveal"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v9h14v-9"/><path d="M9 21v-6h6v6"/></svg></div><h3>I want a second opinion</h3><p>See what we photograph and how we explain the options before you schedule. <a href="/sample-report"><u>View the sample report →</u></a></p></div>
 </div>
 </div>
` }}
 />
 );
}
