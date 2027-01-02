import GoogleTag from "@/components/GoogleTag";
import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import { CAMPAIGN_PAGES_PUBLIC } from "@/content/site";

export const metadata: Metadata = {
  title: "Roof Replacement Second Opinion — Elytra Shield",
  description: "Told you need a new roof? Get a photographed second opinion on whether your roof can be repaired.",
  robots: { index: CAMPAIGN_PAGES_PUBLIC, follow: true },
};

export default function Page() {
  return <><GoogleTag /><LandingPage c={{
    eyebrow: "Replacement second opinion · Middle Georgia",
    title: "Told you need a new roof? Get a second look first.",
    intro: "Sometimes replacement is the right call. Sometimes it isn’t. We photograph your roof, score its condition, and tell you in writing which one we think it is and why.",
    points: [
      { bold: "A written answer.", text: "Repair, monitor or replace, with the reasons." },
      { bold: "Photos you keep.", text: "Compare them with the quote you were given." },
      { bold: "A published method.", text: "You can read exactly how we score a roof." },
    ],
    form: { heading: "Request a second opinion", sub: "Four quick fields. We confirm a time by call or text.", cta: "Request My Second Opinion" },
    steps: [
      { title: "Send your details", text: "Have your quote handy if you’d like us to look at it with you." },
      { title: "We check the roof", text: "We photograph its condition and any damage." },
      { title: "You get the answer in writing", text: "If we agree you need a new roof, we’ll say so." },
      { title: "You choose what to do", text: "There’s no obligation, and you can use any contractor." },
    ],
    note: <>If your roof qualifies, we may recommend a combined repair and preservation plan. We don’t offer standalone repairs. You can review the photos and see <a href="/how-we-score" style={{ color: "var(--green)", fontWeight: 600 }}>how we score roofs</a>. This is a visual assessment, not an engineering report.</>,
  }} /></>;
}
