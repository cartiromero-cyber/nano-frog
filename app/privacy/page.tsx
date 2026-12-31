import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CAMPAIGN_PAGES_PUBLIC } from "@/content/site";

// DRAFT for founder/attorney review. Describes what the code actually does today.
export const metadata: Metadata = {
  title: "Privacy — Elytra Shield",
  description: "What Elytra Shield collects when you request a visit, and how it is used.",
  robots: { index: CAMPAIGN_PAGES_PUBLIC, follow: true },
};
const ITEMS: [string, string][] = [
  ["What we collect", "Your name, phone, email and property address when you send a form. We also record which page or ad brought you here. If you become a customer, we keep photos and notes about your roof."],
  ["How we use it", "To contact you about your request, visit and quote, do the work, keep a record of it, and see which advertising works."],
  ["Calls and texts", "When you send a form, you agree we may call or text you about that request. Reply STOP to end texts. Agreeing is not a condition of buying anything."],
  ["Who sees it", "The people who work on your request, and the companies that run our website, database, email and advertising tools. We do not sell your information."],
  ["Photos", "We ask your permission before using a photo of your home in advertising."],
  ["Your choices", "Ask us to correct or delete your information by replying to any email from us. We may need to keep records of completed work."],
];
export default function PrivacyPage() {
  return (
    <>
      <Header solid />
      <section className="pad mist" style={{ paddingTop: 150 }}>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <span className="eyebrow">Privacy</span>
          <h1 style={{ margin: "16px 0 14px", fontSize: "clamp(1.9rem, 4vw, 3rem)" }}>Your information.</h1>
          {ITEMS.map(([h, t]) => (
            <div key={h} style={{ marginTop: 22 }}><h3 style={{ fontSize: "1.04rem" }}>{h}</h3><p className="muted" style={{ marginTop: 6 }}>{t}</p></div>
          ))}
          <p className="muted" style={{ marginTop: 26, fontSize: ".85rem" }}>Last updated December 22, 2026.</p>
        </div>
      </section>
      <Footer />
    </>
  );
}
