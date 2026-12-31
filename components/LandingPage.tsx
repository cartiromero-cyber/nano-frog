import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCTABar from "@/components/MobileCTABar";
import AssessmentForm from "@/components/forms/AssessmentForm";
import { PHONE, PHONE_TEL } from "@/content/site";

// Shared layout for the campaign pages. Same grid, cards and type as /book —
// no new colors, fonts or components.
export interface LandingContent {
  eyebrow: string; title: string; intro: ReactNode;
  points: { bold: string; text: string }[];
  steps: { title: string; text: string }[];
  note?: ReactNode;
  form?: { heading: string; sub: string; cta: string };
  aside?: ReactNode;
}
const Tick = () => (
  <span className="yes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg></span>
);

export default function LandingPage({ c, children }: { c: LandingContent; children?: ReactNode }) {
  return (
    <>
      <Header solid />
      <section className="pad mist" style={{ paddingTop: 150 }}>
        <div className="wrap qsplit">
          <div>
            <span className="eyebrow">{c.eyebrow}</span>
            <h1 style={{ margin: "16px 0 14px", fontSize: "clamp(1.9rem, 4vw, 3rem)" }}>{c.title}</h1>
            <p className="muted">{c.intro}</p>
            {PHONE ? <p style={{ marginTop: 16 }}><a className="btn btn-o" href={PHONE_TEL}>Call {PHONE}</a></p> : null}
            <ul className="qcheck">
              {c.points.map((p) => <li key={p.bold}><Tick /><div><b>{p.bold}</b> {p.text}</div></li>)}
            </ul>
          </div>
          <div className="calc" id="request" style={{ alignSelf: "start", scrollMarginTop: children ? 96 : undefined }}>
            {c.form ? (
              <>
                <div style={{ fontFamily: "var(--disp)", fontWeight: 600, color: "var(--ink)", marginBottom: 6 }}>{c.form.heading}</div>
                <div className="muted" style={{ fontSize: ".82rem", marginBottom: 14 }}>{c.form.sub}</div>
                <AssessmentForm cta={c.form.cta} />
              </>
            ) : c.aside}
          </div>
        </div>
      </section>
      <section className="pad">
        <div className="wrap">
          <div className="shead"><span className="eyebrow">What happens next</span></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 18, marginTop: 24 }}>
            {c.steps.map((s, i) => (
              <div key={s.title} style={{ background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 14, padding: "22px 20px" }}>
                <div style={{ fontFamily: "var(--disp)", fontWeight: 700, color: "var(--green)" }}>{i + 1}</div>
                <h3 style={{ fontSize: "1.04rem", margin: "6px 0" }}>{s.title}</h3>
                <p style={{ fontSize: ".9rem", color: "var(--muted)", lineHeight: 1.6 }}>{s.text}</p>
              </div>
            ))}
          </div>
          {c.note ? <p className="muted" style={{ marginTop: 26, fontSize: ".88rem", maxWidth: "70ch" }}>{c.note}</p> : null}
        </div>
      </section>
      {children}
      <Footer />
      <MobileCTABar />
    </>
  );
}
