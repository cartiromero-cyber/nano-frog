export default function HowItWorks() {
 return (
 <section className="pad mist" id="how"
 dangerouslySetInnerHTML={{ __html: `
 <div class="wrap">
 <div class="shead reveal">
 <span class="eyebrow">Your free assessment</span>
 <h2>From your first question to a written answer.</h2>
 </div>
 <div class="steps">
 <div class="step reveal"><span class="sn"><span class="sdot"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg></span>01</span><h3>Tell us</h3><p>Describe the issue and when you noticed it.</p></div>
 <div class="step reveal"><span class="sn"><span class="sdot"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="8" r="2"/><circle cx="17" cy="6" r="2"/><circle cx="14" cy="16" r="2"/><path d="M8 8h7M16 8l-2 6"/></svg></span>02</span><h3>Bring your estimate</h3><p>Have a contractor quote or insurance estimate handy if you have one.</p></div>
 <div class="step reveal"><span class="sn"><span class="sdot"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 12l4-2"/></svg></span>03</span><h3>Inspect</h3><p>We check the affected area and surrounding shingles where safely accessible.</p></div>
 <div class="step reveal"><span class="sn"><span class="sdot"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/></svg></span>04</span><h3>Review</h3><p>Walk through the photos, score and anything that still needs investigation.</p></div>
 <div class="step reveal"><span class="sn"><span class="sdot"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l3 8 4-16 3 8h4"/></svg></span>05</span><h3>Decide</h3><p>Compare your options. If a simple repair is enough, we’ll tell you so you can hire a repair contractor.</p></div>
 </div>
 </div>
` }}
 />
 );
}
