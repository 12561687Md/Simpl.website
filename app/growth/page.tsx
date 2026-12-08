import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaqList } from "../components/os/Sections";
import { Btn, JsonLd, TextLink } from "../components/os/ui";
import { Crumbs } from "../components/os/x";
import { RelatedArticles } from "../components/os/Related";
import { Arrive, ModuleGrid, OfferHero, StatBand, Steps } from "../components/os/Offer";
import { CONSULT, OFFERS, SITE_URL, breadcrumb, serviceLd, webPageLd } from "../lib/os/site";
import { faqLd, faqsById } from "../lib/os/faq";
import { IMG, imgUrl } from "../lib/os/images";
import { modulesFor } from "../lib/os/modules";
import { Compare, TradeGrid, type CompareCol, type CompareRow } from "../components/os/Persuade";
import { FOR_WHO, PROOF_GROWTH, audienceOf } from "../lib/os/pageproof";
import "../offer.css";

const PATH = "/growth";
const TITLE = "Simpl Growth: Find Buyers First for Building Services | Simpl";
const DESCRIPTION =
  "Simpl Growth finds the commercial buildings about to buy before your competitors hear about it, then runs the call lists and follow-up for your sales team.";
const ANSWER =
  "Simpl Growth helps commercial building service companies generate and capture more revenue. We map every building in your territory from public records for your trade, spot the ones with a dated reason to buy, and put a short, ranked call list with a brief on each account in front of your team every morning.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, images: [{ url: imgUrl("rebarWorker"), width: 1920, height: 1080, alt: IMG.rebarWorker.alt }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [imgUrl("rebarWorker")] },
  alternates: { canonical: `${SITE_URL}${PATH}` },
};

const FAQ = faqsById("what-is-market-intelligence", "lead-list-vs-simpl", "where-does-data-come-from", "right-contact", "how-current", "competitor-same-data");
const MODS = modulesFor("growth");

/* Round 8, playbook B1 + C3: the alternatives a sales lead actually weighs. */
const CMP_COLS: CompareCol[] = [{ name: "Hiring an SDR" }, { name: "A data tool" }, { name: "An agency" }, { name: OFFERS.growth.name, ours: true }];
const CMP_ROWS: CompareRow[] = [
  { label: "Where the accounts come from", cells: ["Whatever list they can build or buy", "A national database across every industry", "The agency's own research", "The public records for your trade and your state"] },
  { label: "The reason to call", cells: ["Researched one account at a time", "Contact details and broad intent signals", "Campaign messaging", "A dated reason and the record behind it, on every row"] },
  { label: "Knows your trade", cells: ["Learns it on the job", "Built for every industry", "Varies by agency", "Built only for companies that sell to buildings"] },
  { label: "Who keeps it current", cells: ["The rep, between calls", "Your team, through exports and cleanup", "The agency, on its schedule", "Our team, re-reading each source on a schedule"] },
  { label: "What you manage", cells: ["Hiring, training and turnover", "Seats, exports and list cleanup", "Briefs, meetings and reports", "A weekly release and a monthly review"] },
  { label: "Terms", cells: ["Salary and benefits", "Set by the vendor", "Set by the agency", "Three months, then month to month"] },
];

const STEPS = [
  { title: "The consultation", text: "One call. We learn what you sell, where, and which signals start a buying cycle in your trade." },
  { title: "The build", text: "Our team builds your market from the public records for your trade and state, and checks it by hand." },
  { title: "Every morning", text: "Your reps open a short, ranked list with the reason and a brief on each account. We improve it every week." },
];

export default function GrowthPage() {
  const crumbs = [{ name: OFFERS.growth.name, path: PATH }];
  return (
    <div className="os">
      <Header />
      <main className="os-main" style={{ paddingTop: 0 }}>
        <JsonLd
          data={[
            webPageLd(PATH, TITLE, DESCRIPTION),
            { ...serviceLd(OFFERS.growth, ANSWER, "/img/rebarWorker.webp", audienceOf(FOR_WHO.growth)), hasOfferCatalog: { "@type": "OfferCatalog", name: `${OFFERS.growth.name} modules`, itemListElement: MODS.map((m) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: m.name, description: m.promise, url: `${SITE_URL}/growth/${m.slug}` } })) } },
            breadcrumb(crumbs),
            faqLd(FAQ, PATH),
          ]}
        />

        <OfferHero
          bg="rebarWorker"
          card="fireHorn"
          crumbs={<Crumbs items={crumbs} />}
          pill={OFFERS.growth.name}
          title={<>Generate and capture <span className="x-hl">more revenue</span>.</>}
          lede="We find the buildings about to buy before your competitors hear about it, then hand your team a short call list every morning with the reason and who to ask for."
          forWho={FOR_WHO.growth}
          proof={PROOF_GROWTH}
        />

        <section className="o-sec">
          <div className="os-wrap">
            <Arrive from="scale">
              <div className="x-answer">
                <h2>What is {OFFERS.growth.name}?</h2>
                <div>
                  <p>{ANSWER}</p>
                  <p>Find your trade further down, then see how we compare with hiring an SDR, a data tool or an agency.</p>
                </div>
              </div>
            </Arrive>
          </div>
        </section>

        <section id="modules" className="o-sec o-sec--deep" aria-labelledby="mods-h">
          <div className="os-wrap">
            <Arrive from="left" className="o-head">
              <h2 id="mods-h" className="os-h2">What we build <span className="x-hl">for your sales team</span>.</h2>
              <p>Each piece says plainly whether it runs for clients today or is something we build for you during setup.</p>
            </Arrive>
            <ModuleGrid modules={MODS} />
          </div>
        </section>

        <section className="o-sec" aria-labelledby="trades-h">
          <div className="os-wrap">
            <Arrive from="right" className="o-head">
              <h2 id="trades-h" className="os-h2">Find your trade, and <span className="x-hl">the records we watch for it</span>.</h2>
              <p>Every trade buys on a different signal. Each card links to how we read the records for yours.</p>
            </Arrive>
            <TradeGrid />
          </div>
        </section>

        <StatBand title={<>Real counts from the systems <span className="x-hl">we build and run</span>.</>} />

        <section className="o-sec o-sec--deep" aria-labelledby="how-h">
          <div className="os-wrap">
            <Arrive from="right" className="o-head">
              <h2 id="how-h" className="os-h2">From one call to <span className="x-hl">a fuller pipeline</span>.</h2>
            </Arrive>
            <Steps items={STEPS} />
            <div className="o-next">
              <TextLink href={OFFERS.operations.href}>Want the back office handled too? See {OFFERS.operations.name}</TextLink>
              <TextLink href={OFFERS.enterprise.href}>Both, under your brand: {OFFERS.enterprise.name}</TextLink>
            </div>
          </div>
        </section>

        <section className="o-sec" aria-labelledby="cmp-h">
          <div className="os-wrap">
            <Arrive from="left" className="o-head">
              <h2 id="cmp-h" className="os-h2">{OFFERS.growth.name} next to <span className="x-hl">the usual ways to fill a pipeline</span>.</h2>
              <p>What sales leads weigh us against, side by side.</p>
            </Arrive>
            <Compare caption={`${OFFERS.growth.name} compared with hiring an SDR, a data tool and an agency`} cols={CMP_COLS} rows={CMP_ROWS} />
            <div className="o-ctas o-cmp-cta">
              <Btn href={CONSULT.href}>{CONSULT.label}</Btn>
              <TextLink href="/report">See which buildings in your market are about to buy</TextLink>
            </div>
          </div>
        </section>

        <section className="o-sec o-sec--deep" aria-labelledby="gfaq-h">
          <div className="os-wrap x-faq-split">
            <div>
              <span className="o-pill">Common questions</span>
              <h2 id="gfaq-h" className="os-h2">Questions about <span className="x-hl">{OFFERS.growth.name}</span>.</h2>
              <p className="x-lede">The ones sales leads ask before the first call.</p>
              <Btn href={CONSULT.href}>{CONSULT.label}</Btn>
            </div>
            <FaqList items={FAQ} />
          </div>
        </section>

        <section className="o-sec">
          <div className="os-wrap">
            <RelatedArticles heading="Read before your first call" slugs={["public-records-that-show-a-building-is-about-to-buy", "624-failed-elevators-montgomery-county", "your-reps-need-a-reason-to-call"]} three />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
