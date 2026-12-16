import type { Metadata } from "next";
import Image from "next/image";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { FaqList, Pairs } from "../../components/os/Sections";
import { Btn, JsonLd, TextLink } from "../../components/os/ui";
import { Crumbs } from "../../components/os/x";
import { RelatedArticles } from "../../components/os/Related";
import { Arrive, OfferHero, Steps } from "../../components/os/Offer";
import { LABEL, OFFERS, SITE_URL, SLOGAN, TERRITORY, breadcrumb, serviceLd, webPageLd } from "../../lib/os/site";
import { faqLd, type Faq } from "../../lib/os/faq";
import { IMG, imgUrl, screensLd, type ImgKey } from "../../lib/os/images";
import "../../offer.css";

/** Articles for elevator sales and service leads (SEO pass 2026-12-16: industry -> articles). */
const READ = ["elevator-inspection-certificate-expiry-sales-signal", "copper-pots-line-retirement-sales-reason", "service-contract-renewal-calendar"];

/**
 * The elevator industry page (2026-12-14, for the first Ohio and Iowa cold
 * emails on 12-15). Every fact here comes from the elevator records store
 * (Simpl.master products/elevator-intel: README, markets.yaml) and the cold
 * email playbook section 2.1. No client is named and no client logo shows:
 * the screens are the privacy-checked captures in public/img/product (sample
 * company name), plus one crop of the launch film's out-of-service still.
 *
 * Matt 12-14 (hard rule): public copy never says how we get the information
 * (no records requests, agencies, data sources or "public records" methods).
 * Say what the team knows and delivers; sources come out once someone works
 * with us.
 *
 * Counts are dated. To refresh a state, recount in the store and change the
 * number and the date together.
 */

const PATH = "/industries/elevator";
const TITLE = "Elevator Service and Modernization Sales Leads | Simpl";
const DESCRIPTION =
  "Know who's buying first. Simpl shows elevator companies in Ohio, Iowa, Maryland, New Jersey and Virginia which buildings have a reason to call them now, ranked.";
const ANSWER =
  "Simpl Growth for elevator companies finds the buildings in your territory with a dated reason to call you: a failed inspection, an elevator sealed or out of service, a certificate past due, or a contract ending. Our team ranks them and puts them in front of your sales team every morning, with the reason and the date on every row.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, images: [{ url: imgUrl("indElevHome"), width: IMG.indElevHome.w, height: IMG.indElevHome.h, alt: IMG.indElevHome.alt }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [imgUrl("indElevHome")] },
  alternates: { canonical: `${SITE_URL}${PATH}` },
};

/** The moments that start an elevator sale (what the elevator system flags today). */
const SIGNALS = [
  { title: "Failed, and failing again", text: "Elevators that failed their newest inspection, or failed more than once this year, with the date and the registration number." },
  { title: "Sealed or out of service", text: "Units sealed or locked out, plus the ones that are likely down: a failed complaint inspection with no pass since." },
  { title: "Certificates past due or coming due", text: "Certificates already lapsed, and annual inspections due in the next 90 days, laid out week by week." },
  { title: "Contracts ending and open bids", text: "Government and institutional elevator contracts ending in the next 12 months, the company that holds each one, and open bids with their due dates." },
  { title: "Who services it today", text: "The service company on each elevator wherever we can confirm it, so your rep knows whose account they are calling." },
  { title: "Older units and new owners", text: "Units 25 years or older with repeat failures, and buildings sold in the last 12 months: two common openings for a modernization talk." },
];

/** The screens, in the order a rep uses them. */
const SHOTS: { k: ImgKey; name: string; caption: string }[] = [
  { k: "indElevHome", name: "Home", caption: "The best building to call now, this week's new failures and lapsed certificates, and what comes due next." },
  { k: "shotCall", name: "Call list", caption: "Every building ranked, strongest reason first, with the reason written out in plain words." },
  { k: "shotMap", name: "Territory board", caption: "Your buildings on a map, clustered by branch and county." },
  { k: "indElevOut", name: "Out of service", caption: "Elevators sealed or likely down, each with the failed inspection and a number to call." },
  { k: "indElevDue", name: "Inspection calendar", caption: "Annual inspections due in the next 90 days, week by week, with the best time to call." },
];

/** States we cover today. Counts dated; to refresh, recount and change the number and the date together. */
const STATES = [
  { st: "Ohio", n: "38,520", unit: "elevators tracked statewide", what: "Who maintains each elevator, certificate dates, and units out of service.", asOf: "Counted Dec 7, 2026" },
  { st: "Iowa", n: "12,229", unit: "elevators and lifts in 7,902 buildings", what: "979 with an open safety order and 35 locked out, with the company that ran each unit's last safety test.", asOf: "Counted Dec 11, 2026" },
  { st: "New Jersey", n: "43,298", unit: "elevator devices tracked statewide", what: "The maintenance company on each device, lockouts, and violations from 2025 and 2026.", asOf: "Counted Dec 6, 2026" },
  { st: "Maryland", n: "26,249", unit: "elevators tracked statewide", what: "Every 2026 inspection result, certificate dates, sealed units, and elevator contracts ending.", asOf: "Counted Dec 6, 2026" },
  { st: "Virginia", n: "739", unit: "lifts in Prince William County", what: "The contractor on each lift where we can confirm it. Other Virginia counties are not built yet.", asOf: "Counted Dec 6, 2026" },
];

const STEPS = [
  { title: "The call", text: "30 minutes. Tell us your branches, the counties you cover, and the work you want more of: service contracts, repairs or modernizations." },
  { title: "Your territory, built", text: "Our team builds your territory: your branches on the map, the buildings with a reason to call, and which ones a competitor services today." },
  { title: "Every week after", text: "Your reps open a short, ranked list with the reason and the date on every row. We keep it current and improve it every week." },
];

const FAQ: Faq[] = [
  {
    id: "elevator-states",
    group: "data-and-proof",
    q: "Which states do you cover for elevator companies?",
    a: "Ohio, Iowa, New Jersey and Maryland statewide, and Prince William County in Virginia. If you work somewhere else, tell us on the call. Our team checks what we can build for your state before we promise you anything.",
  },
  {
    id: "elevator-who-services",
    group: "data-and-proof",
    q: "Can you show which company services each elevator today?",
    a: "Yes, for most elevators. Where we can confirm the company, it shows on the building with how sure we are. Where we cannot, we mark it unknown rather than guess, so your rep never opens a call on a wrong assumption.",
  },
  {
    id: "elevator-made-up",
    group: "data-and-proof",
    q: "Is any of it made up or estimated?",
    a: "No. A reason only shows when we can back it with the date and the details, and our team keeps the proof behind every line. Estimates, such as a deal size, are labeled as estimates and never shown as facts.",
  },
  {
    id: "elevator-competitors",
    group: "growth",
    q: "Do you sell the same list to my competitors?",
    a: "We do not sell territory lockouts, and we say so before you sign. What stays yours is everything your team adds: your accounts, notes, call history and lists are private to your company and never shown to anyone else, including other elevator companies we work with.",
  },
  {
    id: "elevator-what-on-call",
    group: "working-with-simpl",
    q: "What happens on the first call?",
    a: "A 30 minute call with our team. We open the counties you cover and show you the buildings with a failed inspection, a certificate past due or an elevator out of service, then what we would build for your branches. No slides, no pressure.",
  },
];

const STATE_LD = ["Ohio", "Iowa", "New Jersey", "Maryland", "Virginia"].map((name) => ({ "@type": "State", name }));

export default function ElevatorIndustryPage() {
  const crumbs = [{ name: "Elevator companies", path: PATH }];
  const service = {
    ...serviceLd({ name: `${OFFERS.growth.name} for elevator companies`, promise: SLOGAN, href: PATH }, ANSWER, IMG.indElevHome.src, "Elevator service, repair and modernization companies"),
    serviceType: "Sales intelligence for elevator service and modernization companies",
    areaServed: STATE_LD,
    isRelatedTo: { "@id": `${SITE_URL}${OFFERS.growth.href}#service` },
  };

  return (
    <div className="os">
      <Header />
      <main className="os-main" style={{ paddingTop: 0 }}>
        <JsonLd data={[{ ...webPageLd(PATH, TITLE, DESCRIPTION), significantLink: READ.map((r) => `${SITE_URL}/resources/${r}`) }, service, breadcrumb(crumbs), faqLd(FAQ, PATH), ...screensLd(SHOTS)]} />

        <OfferHero
          bg="tradeElevatorAtrium"
          card="elevPanel"
          crumbs={<Crumbs items={crumbs} />}
          label={LABEL}
          pill="For elevator service and modernization companies"
          title={<>Elevator service and modernization leads: <span className="x-hl">know which buildings are buying first</span>.</>}
          lede="Failed inspections, elevators out of service, certificates past due, contracts ending. We rank the buildings in your territory with a reason to call and put them in front of your sales team every morning."
          primary={TERRITORY}
          ghost={{ label: "See the screens", href: "#screens" }}
          forWho="Built for owners, VP Sales and branch sales managers at independent and regional elevator service, repair and modernization companies."
        />

        <section className="o-sec">
          <div className="os-wrap">
            <Arrive from="scale">
              <div className="x-answer">
                <h2>What Simpl does for elevator companies</h2>
                <div>
                  <p>{ANSWER}</p>
                  <p>It is running today for an elevator service company, under its own brand. Every screen below is that system, shown with Maryland buildings under a sample company name.</p>
                </div>
              </div>
            </Arrive>
          </div>
        </section>

        <section className="o-sec o-sec--deep" aria-labelledby="sig-h">
          <div className="os-wrap">
            <Arrive from="left" className="o-head">
              <h2 id="sig-h" className="os-h2">The moments that start <span className="x-hl">an elevator sale</span>.</h2>
              <p>Each one is dated. Your rep sees the reason and the date before they pick up the phone.</p>
            </Arrive>
            <Pairs items={SIGNALS} />
          </div>
        </section>

        <section id="screens" className="o-sec" aria-labelledby="scr-h">
          <div className="os-wrap">
            <Arrive from="right" className="o-head">
              <h2 id="scr-h" className="os-h2">What your team opens <span className="x-hl">every morning</span>.</h2>
              <p>Real screens from the elevator system we built and run. Your version carries your branches, your counties and your logo.</p>
            </Arrive>
            <ul className="ind-shots">
              {SHOTS.map((s, i) => {
                const img = IMG[s.k];
                return (
                  <li key={s.k} className={i === 0 ? "ind-shot ind-shot--lead" : "ind-shot"}>
                    <figure>
                      <div className="ind-shot-frame">
                        <Image
                          src={img.src}
                          alt={img.alt}
                          width={img.w}
                          height={img.h}
                          sizes={i === 0 ? "(max-width: 900px) 100vw, 1200px" : "(max-width: 900px) 100vw, 600px"}
                          loading="lazy"
                          style={{ width: "100%", height: "auto" }}
                        />
                      </div>
                      <figcaption>
                        <strong>{s.name}</strong>
                        <span>{s.caption}</span>
                      </figcaption>
                    </figure>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="o-sec o-sec--deep" aria-labelledby="st-h">
          <div className="os-wrap">
            <Arrive from="left" className="o-head">
              <h2 id="st-h" className="os-h2">Five states <span className="x-hl">covered today</span>.</h2>
              <p>Every number below is a real count from the elevator system we run, with the day we counted it.</p>
            </Arrive>
            <ul className="ind-states">
              {STATES.map((s) => (
                <li key={s.st}>
                  <h3>{s.st}</h3>
                  <p className="ind-state-n"><strong>{s.n}</strong> <span>{s.unit}</span></p>
                  <p>{s.what}</p>
                  <p className="ind-state-asof">{s.asOf}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="o-sec" aria-labelledby="start-h">
          <div className="os-wrap">
            <Arrive from="right" className="o-head">
              <h2 id="start-h" className="os-h2">Start with <span className="x-hl">your own service area</span>.</h2>
              <p>On the first call we open the counties you cover: the buildings with a failed inspection, a certificate past due or an elevator out of service, ready to call.</p>
            </Arrive>
            <Steps items={STEPS} />
            <div className="o-ctas o-cmp-cta">
              <Btn href={TERRITORY.href}>{TERRITORY.label}</Btn>
              <TextLink href={OFFERS.growth.href}>Everything in {OFFERS.growth.name}</TextLink>
            </div>
            <p className="ind-under">{TERRITORY.under}</p>
          </div>
        </section>

        <section className="x-sec x-tone-graphite">
          <div className="os-wrap">
            <RelatedArticles heading="Read before your first call" slugs={READ} three />
          </div>
        </section>

        <section className="o-sec o-sec--deep" aria-labelledby="efaq-h">
          <div className="os-wrap x-faq-split">
            <div>
              <h2 id="efaq-h" className="os-h2">Before you <span className="x-hl">book the call</span>.</h2>
              <p className="x-lede">What elevator owners and sales leads ask us first.</p>
              <Btn href={TERRITORY.href}>{TERRITORY.label}</Btn>
            </div>
            <FaqList items={FAQ} />
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
