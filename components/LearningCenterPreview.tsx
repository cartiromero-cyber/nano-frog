export default function LearningCenterPreview() {
 return (
 <section className="pad" id="learn"
 dangerouslySetInnerHTML={{ __html: `
 <div class="wrap">
 <div class="shead reveal">
 <span class="eyebrow">Learning Center</span>
 <h2>Have two estimates for the same roof?</h2>
 <p class="muted">Bring them both. We’ll help you compare the areas each contractor plans to work on, what’s included and which costs are still uncertain.</p>
 </div>
 <div class="lcgrid" id="why-elytra-shield">
 <a class="lcard reveal" href="/learning-center/how-to-choose-a-roof-preservation-company/"><div class="k">Contractor</div><h3>What work is included?</h3><span class="go">Questions to ask a roofer →</span></a>
 <a class="lcard reveal" href="/roof-insurance/questions-to-ask-your-insurer/"><div class="k">Insurance</div><h3>What will my policy cover?</h3><span class="go">Questions for your insurer →</span></a>
 <a class="lcard reveal" href="/learning-center/"><div class="k">Roof care</div><h3>What are my options?</h3><span class="go">Explore the Learning Center →</span></a></div></div>
` }}
 />
 );
}
