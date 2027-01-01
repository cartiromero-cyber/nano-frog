export default function ElytraShieldDifference() {
 return (
 <section className="pad dark" id="difference"
 dangerouslySetInnerHTML={{ __html: `
 <div class="nano" style="position:absolute;inset:0;opacity:.4"></div>
 <div class="wrap" style="position:relative;z-index:2">
 <div class="shead reveal">
 <span class="eyebrow lt">The Elytra Shield difference</span>
 <h2>What can you do with the findings?</h2>
 </div>
 <div class="diffgrid" id="qualify">
 <div class="dcard reveal"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 12l4-2"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/></svg></div><h3>Repair</h3><p>If a small repair is all you need, we’ll show you what to ask a repair contractor. We don’t sell repairs separately.</p></div>
 <div class="dcard reveal"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg></div><h3>Maintenance</h3><p>If the roof is sound, you may only need to monitor it for now. We’ll explain what changes to watch for and what upkeep might be needed.</p></div>
 <div class="dcard reveal"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="8" r="2"/><circle cx="17" cy="6" r="2"/><circle cx="14" cy="16" r="2"/><path d="M8 8h7M16 8l-2 6"/></svg></div><h3 id="what-is-elytra-shield">Preservation</h3><p>Preservation is care for shingles that still have useful life. It can’t fix a leak or repair damaged decking.</p></div>
 <div class="dcard reveal"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></svg></div><h3 id="preserve-first">Replacement</h3><p>Replacement may make sense when damage is widespread. We’ll point out the findings behind that recommendation.</p></div>
 </div>
 <p class="availability">If your roof qualifies, we’ll show you how a combined repair and preservation plan could help you keep the roof you already have.</p></div>
` }}
 />
 );
}
