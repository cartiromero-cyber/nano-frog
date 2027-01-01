export default function ProblemSection() {
 return (
 <section className="pad" id="problem"
 dangerouslySetInnerHTML={{ __html: `
 <div class="wrap">
 <div class="shead reveal">
 <span class="eyebrow">Middle Georgia homeowners</span>
 <h2>What’s happening at your home?</h2>
 </div>
 <div class="grid4">
 <div class="pcard reveal"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg></div><h3>The same stain keeps coming back.</h3><p>We’ll help you understand why it keeps happening. If water is coming in now, contact an emergency roofer right away. <a href="/roof-repair">Read the leak guide →</a></p></div>
 <div class="pcard reveal"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></div><h3>You’ve been told your shingles are too brittle to repair.</h3><p>Bring the quote. We’ll look at the damage and the shingles a roofer would have to work around. <a href="/second-opinion">Get a second opinion →</a></p></div>
 <div class="pcard reveal"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/></svg></div><h3>Your insurer approved repairs.</h3><p>Bring the itemized estimate. We can compare it with what we see. Your insurer decides what’s covered. <a href="/faq/#insurance">Insurance questions →</a></p></div>
 <div class="pcard reveal"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v9h14v-9"/><path d="M9 21v-6h6v6"/></svg></div><h3>Your roof is getting older.</h3><p>If you’re wondering whether it’s time to act, start with what’s changed since the last inspection. <a href="#how">What we check →</a></p></div>
 </div>
 </div>
` }}
 />
 );
}
