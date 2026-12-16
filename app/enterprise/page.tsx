import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaqList, Pairs } from "../components/os/Sections";
import { Btn, JsonLd, TextLink } from "../components/os/ui";
import { Crumbs } from "../components/os/x";
import { Arrive, ModuleGrid, OfferHero, StatBand, Steps } from "../components/os/Offer";
import { BRAND, CONSULT, OFFERS, SITE_URL, breadcrumb, serviceLd, webPageLd } from "../lib/os/site";
import { faqLd, faqsById } from "../lib/os/faq";
import { imgUrl } from "../lib/os/images";
import { MODULES, moduleHref } from "../lib/os/modules";
import { FOR_WHO, PROOF_ENTERPRISE, audienceOf } from "../lib/os/pageproof";
import "../offer.css";

const PATH = "/enterprise";
const TITLE = "Simpl Enterprise: One Custom-Branded System for Your Company | Simpl";
const DESCRIPTION =
  "Simpl Enterprise is Simpl Growth and Simpl Operations together in one custom-branded portal: your logo, your colors, your web address, with more logins, more of your systems connected, and a new website plus a year of SEO included.";
const ANSWER =
  "Simpl Enterprise is Simpl Growth and Simpl Operations together in one custom-branded portal, so you can run and grow the whole company from one system. Growth and Operations each run in the Simpl portal. Enterprise is white-labeled to your company: your logo, your colors and your own web address. It also includes a new website for your company and your first year of SEO, at no extra cost.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, images: [{ url: imgUrl("elevCabins"), width: 1920, height: 1080, alt: "Two elevator cars standing in an open steel shaft structure" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [imgUrl("elevCabins")] },
  alternates: { canonical: `${SITE_URL}${PATH}` },
};

const FAQ = faqsById("growth-vs-operations", "data-safe", "competitor-same-data", "terms");

const DIFFERENT = [
  { title: "A new website and a year of SEO, included", text: "We build your company a new website and run your SEO for the first year at no extra cost, so the buildings your team calls find a company that looks like the leader when they look you up." },
  { title: "Your logo, your colors, your domain", text: `Every screen carries your logo and colors, at your own web address, with "Powered by ${BRAND}" underneath. Printed briefs carry your logo too.` },
  { title: "Room for the whole team", text: "More logins than Growth or Operations alone, so sales, service and management work from the same portal, with a territory and call list for each branch." },
  { title: "More of your systems connected", text: "Your CRM, your field service tool, your ticketing and your phones, working from the same record." },
  { title: "A monthly review", text: "Accounts worked, tickets closed and hours returned on one page, and what we build next." },
];

const STEPS = [
  { title: "The consultation", text: "One call with the owner. We map your branches, your sales and your service desk." },
  { title: "Start where it pays", text: "We build the Growth or Operations piece that pays back fastest first, in your custom-branded portal." },
  { title: "Grow into one system", text: "Each month another piece joins the same portal, until the whole company runs from one place." },
];

export default function EnterprisePage() {
  const crumbs = [{ name: OFFERS.enterprise.name, path: PATH }];
  return (
    <div className="os">
      <Header />
      <main className="os-main" style={{ paddingTop: 0 }}>
        <JsonLd
          data={[
            webPageLd(PATH, TITLE, DESCRIPTION),
            { ...serviceLd(OFFERS.enterprise, ANSWER, "/img/elevCabins.webp", audienceOf(FOR_WHO.enterprise)), hasOfferCatalog: { "@type": "OfferCatalog", name: `${OFFERS.enterprise.name}: what is inside`, itemListElement: [...MODULES.map((m) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: m.name, description: m.promise, url: `${SITE_URL}${moduleHref(m)}` } })), { "@type": "Offer", price: 0, priceCurrency: "USD", description: "Included with Simpl Enterprise", itemOffered: { "@type": "Service", name: "New company website and first year of SEO", description: "A new website for your company and your SEO run for the first year, included with Simpl Enterprise." } }] } },
            breadcrumb(crumbs),
            faqLd(FAQ, PATH),
          ]}
        />

        <OfferHero
          bg="elevCabins"
          card="seniorCampus"
          crumbs={<Crumbs items={crumbs} />}
          pill={OFFERS.enterprise.name}
          title={<>Run and grow the whole company <span className="x-hl">from one system</span>.</>}
          lede="Growth and Operations together in one custom-branded portal: your logo, your colors, your web address. Plus a new website and your first year of SEO, included."
          ghost={{ label: "See what is inside", href: "#modules" }}
          forWho={FOR_WHO.enterprise}
          proof={PROOF_ENTERPRISE}
        />

        <section className="o-sec">
          <div className="os-wrap">
            <Arrive from="scale">
              <div className="x-answer">
                <h2>What is {OFFERS.enterprise.name}?</h2>
                <div>
                  <p>{ANSWER}</p>
                  <p>Not there yet? Start with <a href={OFFERS.growth.href} style={{ color: "var(--accent)" }}>{OFFERS.growth.name}</a> or <a href={OFFERS.operations.href} style={{ color: "var(--accent)" }}>{OFFERS.operations.name}</a> and grow into it.</p>
                </div>
              </div>
            </Arrive>
          </div>
        </section>

        <section className="o-sec o-sec--deep" aria-labelledby="diff-h">
          <div className="os-wrap">
            <Arrive from="left" className="o-head">
              <h2 id="diff-h" className="os-h2">What changes when the portal is <span className="x-hl">custom-branded to you</span>.</h2>
            </Arrive>
            <Pairs items={DIFFERENT} />
          </div>
        </section>

        <section id="modules" className="o-sec" aria-labelledby="mods-h">
          <div className="os-wrap">
            <Arrive from="right" className="o-head">
              <h2 id="mods-h" className="os-h2">Everything in Growth and Operations, <span className="x-hl">in one portal</span>.</h2>
              <p>Each piece says plainly whether it runs for clients today or is something we build for you.</p>
            </Arrive>
            <ModuleGrid modules={MODULES} showOffer />
          </div>
        </section>

        <StatBand title={<>Real counts from the systems <span className="x-hl">we build and run</span>.</>} />

        <section className="o-sec" aria-labelledby="how-h">
          <div className="os-wrap">
            <Arrive from="left" className="o-head">
              <h2 id="how-h" className="os-h2">How the whole company <span className="x-hl">moves onto one system</span>.</h2>
            </Arrive>
            <Steps items={STEPS} />
            <div className="o-ctas o-cmp-cta">
              <Btn href={CONSULT.href}>{CONSULT.label}</Btn>
              <TextLink href={OFFERS.growth.href}>Start with {OFFERS.growth.name}</TextLink>
              <TextLink href={OFFERS.operations.href}>Start with {OFFERS.operations.name}</TextLink>
            </div>
          </div>
        </section>

        <section className="o-sec o-sec--deep" aria-labelledby="efaq-h">
          <div className="os-wrap x-faq-split">
            <div>
              <h2 id="efaq-h" className="os-h2">Questions about <span className="x-hl">{OFFERS.enterprise.name}</span>.</h2>
              <p className="x-lede">Terms, data and how Growth and Operations fit together.</p>
              <Btn href={CONSULT.href}>{CONSULT.label}</Btn>
            </div>
            <FaqList items={FAQ} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
