import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { JsonLd, TextLink } from "../components/os/ui";
import { BgPhoto, Crumbs, Photo, ReportCtas } from "../components/os/x";
import { BRAND, ORG_REF, POSITIONING, SITE_URL, breadcrumb } from "../lib/os/site";
import { imgUrl } from "../lib/os/images";

const PATH = "/why-simpl";
const TITLE = "About Us: Built and Run for Building Service Companies | Simpl";
const DESCRIPTION =
  "Why owners pick Simpl: we build and run the system, every reason to call is backed by a record, the terms are plain, and you are not paying for an office.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, images: [{ url: imgUrl("closeOfficeNight"), width: 2000, height: 1125, alt: "An office building at night" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [imgUrl("closeOfficeNight")] },
  alternates: { canonical: `${SITE_URL}${PATH}` },
};

/* Re-curated from the live site's About page (branch main): the stance lines
   that still hold for the B2B offer, rewritten for building services. */
const REASONS = [
  { title: "We do the work.", text: "Most software hands you a login and a help article. We build the system, load it with your market, and keep it right every week." },
  { title: "You should understand every line without a records degree.", text: "Each reason to call is one plain sentence with a date and a link. If we cannot explain it simply, it does not go on your list." },
  { title: "Nothing you have to take on faith.", text: "Every reason is backed by a public record, and the full scoring guide is yours to read. If we cannot prove it, it does not show." },
  { title: "If we are not making you money, we should not be taking yours.", text: "Three months, then month to month. No credits, no lookup caps, no territory games, and no long contract holding you in." },
  { title: "Lean on purpose.", text: "You are not paying for an account manager, a sales team, or an office. You work directly with the people who build your system." },
  { title: "We never sell your information.", text: "Your accounts, notes and lists are private to your company. Only public records and referrals you approve are ever shared." },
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
            { "@context": "https://schema.org", "@type": "AboutPage", "@id": `${SITE_URL}${PATH}#webpage`, name: TITLE, url: `${SITE_URL}${PATH}`, description: DESCRIPTION, about: ORG_REF, isPartOf: { "@id": `${SITE_URL}/#website` } },
          ]}
        />

        <section className="x-hero" style={{ minHeight: "min(70svh, 720px)" }}>
          <div className="x-hero-media"><BgPhoto k="closeOfficeNight" priority /></div>
          <div className="os-wrap x-hero-in" style={{ paddingTop: "calc(var(--os-header-h) + 48px)" }}>
            <Crumbs items={crumbs} />
            <span className="x-pill">How we work</span>
            <h1 className="os-h1" style={{ maxWidth: 980 }}>Why {BRAND}: built for building-service companies that have run the same way for twenty years, and <span className="x-hl">want it to run better</span>.</h1>
            <p className="x-lede">{POSITIONING}. Nobody tells you a building in your territory just failed its inspection. That is why we built {BRAND}.</p>
          </div>
        </section>

        <section className="x-sec x-tone-graphite" aria-labelledby="why-h">
          <div className="os-wrap x-check">
            <div className="os-reveal" style={{ display: "grid", gap: 20, alignContent: "start" }}>
              <h2 id="why-h" className="os-h2">Six things we hold ourselves to.</h2>
              <Photo k="auditConversation" offset className="x-row-photo" sizes="(max-width: 900px) 100vw, 45vw" />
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
          <div className="os-wrap x-row">
            <div className="x-row-copy os-reveal">
              <h2 id="proof-h" className="os-h2">Proof, not promises: a system running for a real client.</h2>
              <p>A Mid-Atlantic network integrator runs its market on a private {BRAND} portal under its own brand. The story shows exactly what we built and what is not live yet.</p>
              <TextLink href="/success-stories">Read the success story</TextLink>
            </div>
            <Photo k="tradeLowVoltage" offset className="x-row-photo" sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div className="os-wrap" style={{ marginTop: 48 }}><ReportCtas /></div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
