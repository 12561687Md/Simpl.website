import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { JsonLd, TextLink } from "../components/os/ui";
import { BgPhoto, Crumbs, Photo } from "../components/os/x";
import { BRAND, ORG_REF, POSITIONING, SITE_URL, breadcrumb } from "../lib/os/site";
import { imgUrl } from "../lib/os/images";
import { ContactOptions, TradeGrid } from "../components/os/Persuade";
import { FounderSection } from "../components/os/Founder";
import "../offer.css";

const PATH = "/why-simpl";
const TITLE = "About Us: Built and Run for Building Service Companies | Simpl";
const DESCRIPTION =
  "Why owners pick Simpl: we build and run the system for elevator, fire, low-voltage, security, HVAC and concrete scanning companies, every reason to call is backed by proof, and the terms are plain.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, images: [{ url: imgUrl("cablesRack"), width: 1920, height: 1080, alt: "Network cables plugged into a rack of servers" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [imgUrl("cablesRack")] },
  alternates: { canonical: `${SITE_URL}${PATH}` },
};

/* Re-curated from the live site's About page (branch main): the stance lines
   that still hold for the B2B offer, rewritten for building services. */
const REASONS = [
  { title: "We do the work.", text: "Most software hands you a login and a help article. We build the system, load it with your market, and keep it right every week." },
  { title: "You should understand every line without a research degree.", text: "Each reason to call is one plain sentence with a date and its proof. If we cannot explain it simply, it does not go on your list." },
  { title: "Nothing you have to take on faith.", text: "Every reason is backed by proof our team checked, and the full scoring guide is yours to read. If we cannot prove it, it does not show." },
  { title: "If we are not making you money, we should not be taking yours.", text: "Three months, then month to month. No credits, no lookup caps, no territory games, and no long contract holding you in." },
  { title: "Lean on purpose.", text: "You are not paying for an account manager, a sales team, or an office. You work directly with the people who build your system." },
  { title: "We never sell your information.", text: "Your accounts, notes and lists are private to your company. Only market facts anyone could find, and referrals you approve, are ever shared." },
];

export default function WhySimplPage() {
  const crumbs = [{ name: "About Us", path: PATH }];
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd
          data={[
            breadcrumb(crumbs),
            { "@context": "https://schema.org", "@type": "AboutPage", "@id": `${SITE_URL}${PATH}#webpage`, name: TITLE, url: `${SITE_URL}${PATH}`, description: DESCRIPTION, about: ORG_REF, mainEntity: ORG_REF, isPartOf: { "@id": `${SITE_URL}/#website` } },
            { "@context": "https://schema.org", "@type": "Person", "@id": `${SITE_URL}${PATH}#founder`, name: "Matt DuBois", jobTitle: "Founder & CEO", image: `${SITE_URL}/team/matt-dubois.png`, worksFor: ORG_REF, url: `${SITE_URL}${PATH}` },
          ]}
        />

        <section className="x-hero" style={{ minHeight: "min(70svh, 720px)" }}>
          <div className="x-hero-media"><BgPhoto k="cablesRack" priority /></div>
          <div className="os-wrap x-hero-in" style={{ paddingTop: "calc(var(--os-header-h) + 48px)" }}>
            <Crumbs items={crumbs} />
            <h1 className="os-h1" style={{ maxWidth: 980 }}>Why {BRAND}: built for building-service companies that have run the same way for twenty years, and <span className="x-hl">want it to run better</span>.</h1>
            <p className="x-lede">{POSITIONING}. Nobody tells you a building in your territory just failed its inspection. That is why we built {BRAND}.</p>
          </div>
        </section>

        <section className="x-sec x-tone-graphite" aria-labelledby="who-h">
          <div className="os-wrap">
            <div className="x-head os-reveal">
              <h2 id="who-h" className="os-h2">Who we build for.</h2>
              <p className="x-lede">Companies that sell a service to commercial buildings. Each trade buys on a different record, so each gets its own system.</p>
            </div>
            <TradeGrid />
          </div>
        </section>

        <FounderSection />

        <section className="x-sec x-tone-ink" aria-labelledby="why-h">
          <div className="os-wrap x-check">
            <div className="os-reveal x-check-side" style={{ display: "grid", gap: 20, alignContent: "start" }}>
              <h2 id="why-h" className="os-h2">Six things we hold ourselves to.</h2>
              <p className="x-lede">{BRAND} is a market intelligence partner for companies that sell to commercial buildings. We find the buildings in your trade and territory with a dated reason to buy, and run the follow-through with your team.</p>
              <Photo k="stepRun" sizes="(max-width: 900px) 100vw, 40vw" offset />
            </div>
            <ul className="x-steps os-reveal" style={{ alignContent: "start" }}>
              {REASONS.map((r, i) => (
                <li key={r.title}>
                  <span className="x-step-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <div><h3>{r.title}</h3><p>{r.text}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="x-sec x-tone-navy" aria-labelledby="proof-h">
          <div className="os-wrap">
            <div className="x-check">
              <div className="x-row-copy os-reveal">
                <h2 id="proof-h" className="os-h2">Proof, not promises: a system running for a real client.</h2>
                <p>A Mid-Atlantic network integrator runs its market on a private {BRAND} portal under its own brand. The story shows exactly what we built and what is not live yet.</p>
                <TextLink href="/success-stories/noovis">Read the success story</TextLink>
              </div>
              <Photo k="stepCall" sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
          </div>
          <div className="os-wrap" style={{ marginTop: 56 }}>
            <h2 className="os-h2" style={{ fontSize: "var(--fs-2)", marginBottom: 20 }}>See the buildings in <span className="x-hl">your territory</span> before you sign anything.</h2>
            <ContactOptions />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
