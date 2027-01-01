export default function RoofHealthScore() {
 return (
 <section className="pad dark" id="score"
 dangerouslySetInnerHTML={{ __html: `
 <div class="nano" style="position:absolute;inset:0;opacity:.4"></div>
 <div class="wrap" style="position:relative;z-index:2">
 <div class="shead center reveal">
 <span class="eyebrow lt" style="justify-content:center">Roof Health Assessment™</span>
 <h2>See how we reached our recommendation.</h2>
 <p class="muted">Your Roof Health Report™ puts the photos beside our findings. Your Roof Health Score™ summarizes the roof’s condition.</p>
 </div>
 <div class="reveal" style="max-width:760px;margin:46px auto 0">
 <div class="scorecard" id="preservation-difference">
 <div class="sc-top"><span class="sc-brand">Roof Health Assessment™</span><span class="sc-tag">Example only</span></div>
 <div class="gauge-wrap">
 <div class="gauge">
 <svg width="150" height="150" viewBox="0 0 150 150">
 <circle cx="75" cy="75" r="64" fill="none" stroke="rgba(255,255,255.12)" stroke-width="12"/>
 <circle class="gauge-arc" cx="75" cy="75" r="64" fill="none" stroke="var(--score)" stroke-width="12" stroke-linecap="round" stroke-dasharray="402" stroke-dashoffset="402"/>
 </svg>
 <div class="gval"><span class="gnum" data-count="78">78</span><span class="gden">/ 100</span></div>
 </div>
 <div>
 <div class="sc-status">Roof condition</div>
 <div class="sc-statpill">Sample assessment</div>
 <div class="sc-note">A high score can’t rule out a leak or tell you by itself whether a repair will work.</div>
 </div>
 </div>
 <div class="sc-factors">
 <div class="factor"><span class="fl">Roof age</span><span class="bar"><i data-w="62"></i></span><span class="fv">Moderate</span></div>
 <div class="factor"><span class="fl">Granule condition</span><span class="bar"><i data-w="74"></i></span><span class="fv">Fair</span></div>
 <div class="factor"><span class="fl">Flexibility</span><span class="bar"><i data-w="80"></i></span><span class="fv">Good</span></div>
 <div class="factor"><span class="fl">Leak history</span><span class="bar"><i data-w="88"></i></span><span class="fv">None noted</span></div>
 <div class="factor"><span class="fl">Ventilation</span><span class="bar"><i data-w="70"></i></span><span class="fv">Fair</span></div>
 <div class="factor"><span class="fl">Weather exposure</span><span class="bar"><i data-w="66"></i></span><span class="fv">Moderate</span></div>
 </div>
 </div>
 <p class="evidence">Ask us to show you which photo supports each recommendation. Keep the report, even if you choose another contractor.</p><div class="cta-row"><a href="/sample-report" class="btn btn-g">See a Sample Report</a><a href="/how-we-score" class="btn btn-o">How the score works</a></div></div></div>
` }}
 />
 );
}
