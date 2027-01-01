export default function ElytraShieldDifference() {
 return (
 <section className="pad dark" id="difference"
 dangerouslySetInnerHTML={{ __html: `
 <div class="nano" style="position:absolute;inset:0;opacity:.4"></div>
 <div class="wrap" style="position:relative;z-index:2">
 <div class="shead reveal">
 <span class="eyebrow lt">The Elytra Shield difference</span>
 <h2>See what we see.</h2>
 <p class="muted">A photo of a damaged shingle tells only part of the story. Here’s what we look at before recommending work.</p>
 </div>
 <div class="diffgrid">
 <div class="dcard reveal"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 12l4-2"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/></svg></div><h3>The problem area</h3><p>We document visible damage and where you’ve seen signs of water.</p></div>
 <div class="dcard reveal"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg></div><h3>Nearby shingles</h3><p>Their condition helps us judge whether a repair could disturb adjacent material.</p></div>
 <div class="dcard reveal"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="8" r="2"/><circle cx="17" cy="6" r="2"/><circle cx="14" cy="16" r="2"/><path d="M8 8h7M16 8l-2 6"/></svg></div><h3>The whole roof</h3><p>Is wear limited to one slope or spread across the roof? That can change the recommendation.</p></div>
 <div class="dcard reveal"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></svg></div><h3>Your Roof Health Report™</h3><p>Keep the photos and written findings to compare with another contractor’s proposal. <a href="/sample-report"><u>See a sample →</u></a></p></div>
 </div>
 </div>
` }}
 />
 );
}
