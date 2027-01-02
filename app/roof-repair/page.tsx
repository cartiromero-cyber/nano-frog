import GoogleTag from "@/components/GoogleTag";
import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import { CAMPAIGN_PAGES_PUBLIC } from "@/content/site";

export const metadata: Metadata = {
  title: "Roof Leak Repair & Preservation in Warner Robins and Macon — Elytra Shield",
  description: "See whether a leak calls for a simple repair, combined repair and preservation, or replacement. Get photos and a written recommendation in Middle Georgia.",
  robots: { index: CAMPAIGN_PAGES_PUBLIC, follow: true },
};

export default function Page() {
  return <><GoogleTag /><LandingPage c={{
    eyebrow: "Roof leak repair & preservation · Middle Georgia",
    title: "Keep the roof that you already have.",
    intro: "Does the same ceiling stain come back every time it rains? Before you commit to a new roof, let’s look at where water may be getting in and how much of the roof is still sound.",
    points: [
      { bold: "Water coming in now?", text: "Seek immediate local help. We don’t provide emergency dispatch. Don’t wait for a form reply." },
      { bold: "One combined plan.", text: "If your roof qualifies, we’ll explain how a combined plan would address the damaged area and care for the surrounding shingles. We don’t offer standalone repairs." },
      { bold: "A written second opinion.", text: "Bring your insurer’s repair estimate or a replacement quote. We’ll compare it with the photos and explain any additional costs. Your insurer decides coverage." },
    ],
    form: { heading: "Request a free roof assessment", sub: "For non-emergency visits. We’ll confirm a time by call or text.", cta: "Request My Free Assessment" },
    steps: [
      { title: "Tell us what changed", text: "When we call, tell us when the stain first appeared and whether it has grown." },
      { title: "Look beyond the leak", text: "We photograph visible damage and check the surrounding shingles. Some leaks take more than one visit to trace." },
      { title: "Compare the options", text: "If a simple repair is enough, we’ll tell you so you can hire a repair contractor. If replacement makes more sense, we’ll explain why." },
      { title: "Take the report", text: "Keep your photos and written findings. If your roof qualifies, review the scope, price and exclusions before deciding." },
    ],
    note: "Serving Macon, Warner Robins, Centerville, Bonaire, Perry and Byron.",
  }}>
    <section className="pad mist" aria-labelledby="leak-guide">
      <div className="wrap qsplit">
        <div className="shead">
          <span className="eyebrow">Tracing a roof leak</span>
          <h2 id="leak-guide">A ceiling stain is only the first clue.</h2>
          <p className="muted">
            Water can travel along a rafter before it drips onto your ceiling.
            The stain gives us a starting point. We also look farther up the roof
            for the opening where rain gets in.
          </p>
        </div>
        <div>
          <ul className="qcheck">
            <li><div><h3>Vents and pipes</h3>
              <p className="muted">The rubber seal around a vent pipe can split while the shingles around it still look sound.</p>
            </div></li>
            <li><div><h3>Chimneys and walls</h3>
              <p className="muted">We check the metal flashing where the roof meets a chimney or wall. A gap can let wind-driven rain underneath.</p>
            </div></li>
            <li><div><h3>Shingles and valleys</h3>
              <p className="muted">We look for damaged shingles and check the channels where two roof slopes meet and rainwater collects.</p>
            </div></li>
          </ul>
        </div>
      </div>
    </section>
    <section className="pad" aria-labelledby="repair-decision">
      <div className="wrap qsplit">
        <div className="shead">
          <span className="eyebrow">Repair or replace</span>
          <h2 id="repair-decision">Where does preservation fit?</h2>
          <p className="muted">
            A single failed pipe seal on an otherwise sound roof may need only a local repair.
            When the damage is local and the surrounding shingles still have useful life,
            repair addresses the damaged area and preservation helps care for the rest.
            Preservation alone cannot stop a leak or rebuild damaged decking. <a href="/faq/"><u>Read the preservation FAQ</u></a>
          </p>
        </div>
        <div className="shead">
          <span className="eyebrow">Before we visit</span>
          <h2>Tell us when it leaks.</h2>
          <p className="muted">
            Does the spot grow with every shower, or only when the wind blows from one direction?
            If you can, take an indoor photo of the stain and note when it appeared.
            Please stay off the roof. You can request a visit without photos.
          </p>
          <div className="qcheck">
            <div><a className="btn btn-g" href="#request">Request My Free Assessment</a></div>
            <div><a className="btn btn-o" href="/second-opinion">Get a Second Opinion</a></div>
          </div>
        </div>
      </div>
    </section>
  </LandingPage></>;
}
