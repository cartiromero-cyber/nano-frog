export default function LearningCenterPreview() {
 return (
 <section className="pad" id="learn"
 dangerouslySetInnerHTML={{ __html: `
 <div class="wrap">
 <div class="shead reveal">
 <span class="eyebrow">Learning Center</span>
 <h2>Questions to ask before you sign.</h2>
 <p class="muted">Compare roof estimates, understand insurance paperwork and learn what affects repairability.</p>
 </div>
 <div class="lcgrid">
 <a class="lcard reveal" href="/roof-insurance/roof-age-and-insurance/"><div class="k">Insurance &amp; Roof Age</div><h3>Roof age &amp; your insurance</h3><p>Why roof age matters, coverage basics, and documentation that helps you prepare.</p><span class="go">Read &rarr;</span></a>
 <a class="lcard reveal" href="/roof-health-score/roof-aging-signs/"><div class="k">Roof Qualification</div><h3>Is my roof a candidate?</h3><p>Age, granules, brittleness, and the signs that mean preserve — or replace.</p><span class="go">Read &rarr;</span></a>
 <a class="lcard reveal" href="/learning-center/is-roof-preservation-a-scam/"><div class="k">Scam / Skeptic Questions</div><h3>Is roof preservation a scam?</h3><p>An honest look at what preservation can and can't do — no hype.</p><span class="go">Read &rarr;</span></a>
 <a class="lcard reveal" href="/learning-center/roof-preservation-vs-replacement/"><div class="k">Cost &amp; Savings</div><h3>Preservation vs. replacement cost</h3><p>How the math works, what affects price, and when it's worth it.</p><span class="go">Read &rarr;</span></a>
 <a class="lcard reveal" href="/learning-center/how-to-choose-a-roof-preservation-company/"><div class="k">Choosing a contractor</div><h3>What should I ask a roofer?</h3><p>Compare the inspection, scope and promises in writing.</p><span class="go">Read &rarr;</span></a>
 <a class="lcard reveal" href="/roof-insurance/questions-to-ask-your-insurer/"><div class="k">Insurance</div><h3>What should I ask my insurer?</h3><p>Take these questions to your carrier before work begins.</p><span class="go">Read &rarr;</span></a>
 </div>
 </div>
` }}
 />
 );
}
