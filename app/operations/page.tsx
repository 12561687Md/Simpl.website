import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaqList, Pairs } from "../components/os/Sections";
import { Btn, JsonLd, TextLink } from "../components/os/ui";
import { Crumbs } from "../components/os/x";
import { RelatedArticles } from "../components/os/Related";
import { Arrive, ModuleGrid, OfferHero, StatBand, Steps } from "../components/os/Offer";
import { CONSULT, CTA, OFFERS, SITE_URL, breadcrumb, serviceLd, webPageLd } from "../lib/os/site";
import { faqLd, faqsById } from "../lib/os/faq";
import { imgUrl } from "../lib/os/images";
import { modulesFor } from "../lib/os/modules";
import { Compare, type CompareCol, type CompareRow } from "../components/os/Persuade";
import { FOR_WHO, PROOF_OPERATIONS, audienceOf } from "../lib/os/pageproof";
import "../offer.css";

const PATH = "/operations";
const TITLE = "Simpl Operations: Back-Office Automation for Service Companies | Simpl";
const DESCRIPTION =
  "Simpl Operations takes field reports, after-hours calls, morning numbers and renewal dates off your team, one workflow at a time, inside the tools you already use.";
const ANSWER =
  "Simpl Operations helps B2B service companies run more efficiently. We take one piece of repeat work your people do by hand, such as field reports, after-hours calls or the owner's morning numbers, and build the system that does it inside the tools you already use. A person still approves anything a customer sees.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, images: [{ url: imgUrl("opsFieldTech"), width: 1600, height: 1067, alt: "A technician kneeling to inspect stainless steel equipment in a large plant room" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [imgUrl("opsFieldTech")] },
  alternates: { canonical: `${SITE_URL}${PATH}` },
};

const FAQ = faqsById("how-long", "what-does-team-do", "change-crm", "data-safe", "improvements");
const MODS = modulesFor("operations");

const STEPS = [
  { title: "The consultation", text: "One call. We find the repeat work that costs your team the most hours each week." },
  { title: "The first workflow", text: "We build it on your real files, inside the tools you already use, and prove it before the next one." },
  { title: "Every week", text: "Something else comes off your team's plate, with plain notes on what changed." },
];

/* Round 8, playbook B1 + C3: the alternatives an owner actually weighs, "leave it as is" included. */
const CMP_COLS: CompareCol[] = [{ name: "Hiring office help" }, { name: "Another software tool" }, { name: "Leaving it as is" }, { name: OFFERS.operations.name, ours: true }];
const CMP_ROWS: CompareRow[] = [
  { label: "Who does the repeat work", cells: ["A new hire, by hand", "Your team, inside one more tool", "Your techs and office, after hours", "A system we build inside the tools you already use"] },
  { label: "Setup", cells: ["Recruiting and training", "Your team configures it", "None", "We build it on your real files"] },
  { label: "Before a customer sees it", cells: ["Depends on the person", "Whatever the settings send", "Whoever has time", "A person on your team approves every draft"] },
  { label: "Gets better over time", cells: ["With experience", "When the vendor ships updates", "No", "A release every week, with plain notes"] },
  { label: "Terms", cells: ["Salary and benefits", "Set by the vendor", "The hours it costs you", "Three months, then month to month"] },
];

const RULES = [
  { title: "We start with the costliest hours", text: "We rank your bottlenecks by hours and by risk, build the first workflow, prove it, then move to the next." },
  { title: "We stay out of what is not ours", text: "Not your people's inboxes, not your customers' private data beyond what a workflow needs, and never safety-critical judgment." },
  { title: "A person signs off", text: "Reports and customer messages are drafted for a person to read, edit and send. Anything unsure is flagged, not guessed." },
  { title: "You understand every piece", text: "If a workflow cannot be explained in one sentence, we have not finished building it." },
];

export default function OperationsPage() {
  const crumbs = [{ name: OFFERS.operations.name, path: PATH }];
  return (
    <div className="os">
      <Header />
      <main className="os-main" style={{ paddingTop: 0 }}>
        <JsonLd
          data={[
            webPageLd(PATH, TITLE, DESCRIPTION),
            { ...serviceLd(OFFERS.operations, ANSWER, "/img/ops-field-tech.jpg", audienceOf(FOR_WHO.operations)), hasOfferCatalog: { "@type": "OfferCatalog", name: `${OFFERS.operations.name} modules`, itemListElement: MODS.map((m) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: m.name, description: m.promise, url: `${SITE_URL}/operations/${m.slug}` } })) } },
            breadcrumb(crumbs),
            faqLd(FAQ, PATH),
          ]}
        />

        <OfferHero
          bg="opsFieldTech"
          card="workerHardHat"
          crumbs={<Crumbs items={crumbs} />}
          pill={OFFERS.operations.name}
          title={<>Run your business <span className="x-hl">more efficiently</span>.</>}
          lede="Give your people their evenings back. We take the reports, calls, morning numbers and renewal dates off your team, one workflow at a time."
          forWho={FOR_WHO.operations}
          proof={PROOF_OPERATIONS}
        />

        <section className="o-sec">
          <div className="os-wrap">
            <Arrive from="scale">
              <div className="x-answer">
                <h2>What is {OFFERS.operations.name}?</h2>
                <div>
                  <p>{ANSWER}</p>
                  <p>One workflow at a time, starting with the one that costs your team the most hours, and a person on your team signs off on anything a customer sees.</p>
                </div>
              </div>
            </Arrive>
          </div>
        </section>

        <section id="modules" className="o-sec o-sec--deep" aria-labelledby="mods-h">
          <div className="os-wrap">
            <Arrive from="right" className="o-head">
              <h2 id="mods-h" className="os-h2">What we take <span className="x-hl">off your team</span>.</h2>
              <p>Each piece says plainly whether it runs today or is something we build for you during setup.</p>
            </Arrive>
            <ModuleGrid modules={MODS} />
          </div>
        </section>

        <StatBand title={<>Real counts from the systems <span className="x-hl">we build and run</span>.</>} />

        <section className="o-sec" aria-labelledby="how-h">
          <div className="os-wrap">
            <Arrive from="left" className="o-head">
              <h2 id="how-h" className="os-h2">One workflow at a time, <span className="x-hl">starting with the costliest</span>.</h2>
            </Arrive>
            <Steps items={STEPS} />
          </div>
        </section>

        <section className="o-sec o-sec--deep" aria-labelledby="rules-h">
          <div className="os-wrap">
            <Arrive from="right" className="o-head">
              <h2 id="rules-h" className="os-h2">How we choose what to build first, and <span className="x-hl">what we leave alone</span>.</h2>
            </Arrive>
            <Pairs items={RULES} />
            <div className="o-next">
              <TextLink href={OFFERS.growth.href}>Need more accounts too? See {OFFERS.growth.name}</TextLink>
              <TextLink href={OFFERS.enterprise.href}>Both, for every branch: {OFFERS.enterprise.name}</TextLink>
            </div>
          </div>
        </section>

        <section className="o-sec" aria-labelledby="cmp-h">
          <div className="os-wrap">
            <Arrive from="left" className="o-head">
              <h2 id="cmp-h" className="os-h2">{OFFERS.operations.name} next to <span className="x-hl">the usual ways to get hours back</span>.</h2>
              <p>What owners weigh us against, side by side, including doing nothing.</p>
            </Arrive>
            <Compare caption={`${OFFERS.operations.name} compared with hiring office help, another software tool and leaving it as is`} cols={CMP_COLS} rows={CMP_ROWS} />
            <div className="o-ctas o-cmp-cta">
              <Btn href={CONSULT.href}>{CONSULT.label}</Btn>
              <TextLink href={CTA.audit.href}>Find where your team&apos;s hours go, free</TextLink>
            </div>
          </div>
        </section>

        <section className="o-sec o-sec--deep" aria-labelledby="ofaq-h">
          <div className="os-wrap x-faq-split">
            <div>
              <span className="o-pill">Common questions</span>
              <h2 id="ofaq-h" className="os-h2">Questions about <span className="x-hl">{OFFERS.operations.name}</span>.</h2>
              <p className="x-lede">What owners ask before the first call.</p>
              <Btn href={CONSULT.href}>{CONSULT.label}</Btn>
            </div>
            <FaqList items={FAQ} />
          </div>
        </section>

        <section className="o-sec">
          <div className="os-wrap">
            <RelatedArticles heading="Read before your first call" slugs={["15-questions-that-show-where-your-week-goes", "your-reps-need-a-reason-to-call"]} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
