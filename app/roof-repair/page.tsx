import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import { CAMPAIGN_PAGES_PUBLIC } from "@/content/site";

export const metadata: Metadata = {
  title: "Roof Leak Repair in Warner Robins and Macon — Elytra Shield",
  description: "Roof leaking? Find out what is wrong before you pay for a new roof. Photos, a plain explanation and one written price.",
  robots: { index: CAMPAIGN_PAGES_PUBLIC, follow: true },
};

export default function Page() {
  return <LandingPage c={{
    eyebrow: "Roof leak repair · Middle Georgia",
    title: "Roof leaking? Find out what’s wrong before you replace it.",
    intro: "We look for the cause, photograph it, and give you one written price to repair it. If a repair isn’t the right answer, we’ll tell you that too.",
    points: [
      { bold: "Photos of the problem.", text: "You see what we see." },
      { bold: "One written price.", text: "You approve it before any work begins." },
      { bold: "Repair on its own.", text: "You never have to buy anything else." },
    ],
    form: { heading: "Request a leak visit", sub: "Four quick fields. We confirm a time by call or text.", cta: "Request My Leak Visit" },
    steps: [
      { title: "Tell us about the leak", text: "Send the form or call. If water is coming in, move belongings and catch the water. Please stay off the roof." },
      { title: "We find the cause", text: "We check shingles, flashing, pipe boots and the area around the leak, with photos." },
      { title: "You get a written price", text: "It says what we’ll repair, what isn’t included and what it costs." },
      { title: "You decide", text: "Repair it with us, take the photos to someone else, or wait." },
    ],
    note: "Serving Macon, Warner Robins, Centerville, Bonaire, Perry and Byron. Some leaks need more than one visit to trace, and some roofs are past repair. We don’t handle insurance claims for you.",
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
          <h2 id="repair-decision">Would a repair solve the problem?</h2>
          <p className="muted">
            A single failed pipe seal on an otherwise sound roof may need only a local repair.
            Widespread wear, soft roof decking or leaks that keep returning can change that
            recommendation. We’ll show you the photos and explain what a repair would cover.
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
            <div><a className="btn btn-g" href="#request">Request My Leak Visit</a></div>
            <div><a className="btn btn-o" href="/second-opinion">Get a Second Opinion</a></div>
          </div>
        </div>
      </div>
    </section>
  </LandingPage>;
}
