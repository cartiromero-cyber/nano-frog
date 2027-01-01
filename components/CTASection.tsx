export default function CTASection() {
 return (
 <section className="pad fcta" id="assess"
 dangerouslySetInnerHTML={{ __html: `
 <div class="nano"></div>
 <div class="wrap">
 <div class="reveal">
 <span class="eyebrow lt" style="justify-content:center">Middle Georgia</span>
 <h2>Request your free roof assessment.</h2>
 <p>We serve Macon, Warner Robins, Centerville, Bonaire, Perry and Byron.</p>
 <p>Enter your name, phone, property address and email. We’ll call or text to arrange a visit. There’s no obligation to buy anything.</p>
 <div class="cta-row"><a class="btn btn-g btn-pulse" href="/book">Request Free Assessment</a></div></div></div>
` }}
 />
 );
}
