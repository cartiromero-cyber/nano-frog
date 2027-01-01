export default function HowItWorks() {
 return (
 <section className="pad mist" id="how"
 dangerouslySetInnerHTML={{ __html: `
 <div class="wrap">
 <div class="shead reveal">
 <span class="eyebrow">Your free assessment</span>
 <h2>What happens during the assessment?</h2>
 </div>
 <div class="steps">
 <div class="step reveal"><span class="sn"><span class="sdot"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg></span>01</span><h3>Tell us what changed</h3><p>We’ll ask what you’ve noticed and review any estimates you bring.</p></div>
 <div class="step reveal"><span class="sn"><span class="sdot"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="8" r="2"/><circle cx="17" cy="6" r="2"/><circle cx="14" cy="16" r="2"/><path d="M8 8h7M16 8l-2 6"/></svg></span>02</span><h3>Look beyond the problem spot</h3><p>We photograph the areas we can safely inspect. Is the wear limited to a few shingles or spread across several sections?</p></div>
 <div class="step reveal"><span class="sn"><span class="sdot"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 12l4-2"/></svg></span>03</span><h3>Walk through the photos</h3><p>We’ll explain what the photos show, what we couldn’t confirm and whether anything needs a closer look.</p></div>
 </div>
 </div>
` }}
 />
 );
}
