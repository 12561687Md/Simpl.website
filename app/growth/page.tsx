import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaqList } from "../components/os/Sections";
import { JsonLd, TextLink } from "../components/os/ui";
import { Boxes, Crumbs, Photo, ReportCtas, THead } from "../components/os/x";
import { RelatedArticles } from "../components/os/Related";
import { BRAND, OFFERS, SITE_URL, breadcrumb, serviceLd, webPageLd } from "../lib/os/site";
import { PUBLIC_RECORDS } from "../lib/os/records";
import { Screen } from "../components/os/Proof";
import { faqLd, faqsById } from "../lib/os/faq";
import { STORY } from "../lib/os/casestudy";
import { imgUrl, screensLd, type ImgKey } from "../lib/os/images";

const PATH = "/growth";
const TITLE = "Public-Record Sales Leads for Building Services | Simpl";
const DESCRIPTION =
  "Simpl Growth gives elevator, fire, low-voltage and concrete scanning sales teams a daily list of buildings with a dated, public reason to buy, and its record.";
const ANSWER =
  "Simpl Growth is a private call list for the sales team of a commercial building-service company. Every night it reads the public records for your trade and territory, such as inspections, budgets, contracts and permits. Every morning it shows which buildings to call, the dated reason, the record behind it, and who to ask for.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, images: [{ url: imgUrl("growthRepCall"), width: 1600, height: 900, alt: "A salesman on a phone call at his desk" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [imgUrl("growthRepCall")] },
  alternates: { canonical: `${SITE_URL}${PATH}` },
};

const EXAMPLE = PUBLIC_RECORDS.find((r) => r.id === "miller-senate")!;
const FAQ = faqsById("what-is-market-intelligence", "lead-list-vs-simpl", "where-does-data-come-from", "right-contact", "how-current", "competitor-same-data");

const SEES = [
  { title: "A short list, ranked by readiness", text: "Not a database to dig through. The accounts most ready to buy sit at the top, and the list is short enough to finish." },
  { title: "The reason, with the record", text: "\"Failed inspection in July.\" \"Funded this fiscal year.\" \"Contract ends in 120 days.\" Each one opens its public source." },
  { title: "Who to ask for", text: "A person shows only when two independent sources agree on who decides. Otherwise you see the company, and we say so." },
  { title: "The whole portfolio", text: "Win one building and see every other building that owner or manager runs in your territory." },
];

/** The product screens on this page. The same list feeds the structured data. */
const SHOT_LEAD: { k: ImgKey; name: string; caption: string }[] = [
  { k: "shotCall", name: "The call list", caption: "Buildings ranked by the strongest reason to call. The reason is written out, with its date, beside each one." },
];
const SHOTS: { k: ImgKey; name: string; caption: string }[] = [
  { k: "shotRecord", name: "The record", caption: "One elevator, every inspection, straight from the state's list." },
  { k: "shotDue", name: "Coming due", caption: "Annual inspections in the next 90 days, week by week, with the best time to call." },
  { k: "shotContracts", name: "Contracts and bids", caption: "Public contracts by end date, and the bids that are open now." },
];

const TRADES = [
  { name: "Elevator service and modernization", reads: "State inspection results and certificates, state and county capital budgets, federal contract awards, ownership changes." },
  { name: "IT, network and low voltage", reads: "Commercial and electrical permits, E-Rate filings, phone exchanges on a carrier's retirement notice, contracts ending." },
  { name: "Fire and life safety", reads: "New construction and filed plans, ownership changes, public inspection findings where the state publishes them." },
  { name: "Concrete scanning and utility locating", reads: "Filed plans and permits by county, read at the permit stage, before coring and anchoring start." },
  { name: "Suppliers to senior living", reads: "CMS federal facility data, state licensing records, new communities and changes of ownership." },
];

const MONTHLY = [
  { title: "Records re-read", text: "Your sources are read again on a schedule, so the list is never last quarter's." },
  { title: "Reasons re-checked", text: "A reason that stops being true comes off. A new one goes on with its date and its source." },
  { title: "A weekly release", text: "One bundle of improvements a week, with plain notes on what changed." },
  { title: "A monthly review", text: "What your team did with the list, and what we build next." },
];

export default function GrowthPage() {
  const crumbs = [{ name: OFFERS.growth.name, path: PATH }];
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd data={[webPageLd(PATH, TITLE, DESCRIPTION), serviceLd(OFFERS.growth, ANSWER, "/img/tower-daylight.jpg"), breadcrumb(crumbs), faqLd(FAQ, PATH), ...screensLd([...SHOT_LEAD, ...SHOTS])]} />

        <section className="x-phero x-panel">
          <div className="os-wrap x-phero-grid">
            <div className="x-phero-copy">
              <Crumbs items={crumbs} />
              <span className="x-pill">The Growth offer</span>
              <h1 className="os-h1">Sales intelligence for <span className="x-hl">elevator, fire, low-voltage and concrete scanning</span> companies.</h1>
              <p className="x-lede">{OFFERS.growth.name}: know which buildings to call this morning, why now, and who to ask for. Built from public records and run for you.</p>
              <ReportCtas secondary={{ label: "See it running for Noovis", href: "/success-stories" }} />
            </div>
            <Photo k="growthRepCall" offset className="x-phero-photo" priority sizes="(max-width: 960px) 100vw, 46vw" />
          </div>
        </section>

        <section className="x-sec--tight x-tone-ink">
          <div className="os-wrap">
            <div className="x-answer os-reveal">
              <h2>What is {OFFERS.growth.name}?</h2>
              <div>
                <p>{ANSWER}</p>
                <p>It is built for owners and sales leads at B2B service companies who are tired of calling from memory and old lists.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="x-sec x-tone-navy" aria-labelledby="sees-h">
          <div className="os-wrap">
            <THead id="sees-h" center ghost="Benefits" title={<>What your sales team sees <span className="x-hl">every morning</span>.</>} lede="One screen your reps can work through before lunch. Each line is something true they can say in the first ten seconds of a call." />
            <div className="x-mini os-reveal">
              {SEES.map((s) => (
                <div key={s.title}><h3>{s.title}</h3><p>{s.text}</p></div>
              ))}
            </div>
            {/* The screens themselves: real captures, not drawings. */}
            <div style={{ marginTop: "clamp(28px, 4vw, 48px)" }}>
              {SHOT_LEAD.map((x) => <Screen key={x.k} k={x.k} lead title={x.name} caption={x.caption} sizes="(max-width: 640px) 230vw, (max-width: 1240px) 94vw, 1120px" />)}
              <div className="t-shots t-shots--3">
                {SHOTS.map((x) => <Screen key={x.k} k={x.k} zoom title={x.name} caption={x.caption} sizes="(max-width: 640px) 210vw, (max-width: 900px) 135vw, 560px" />)}
              </div>
              <p className="os-fine" style={{ marginTop: 18 }}>Captures of the elevator system we built on Maryland&apos;s public inspection records. Contact details are cropped out; building names and inspection facts are public state records.</p>
            </div>
          </div>
        </section>

        <section className="x-sec x-tone-ink" aria-labelledby="records-h" id="records">
          <div className="os-wrap x-check">
            <div className="os-reveal">
              <h2 id="records-h" className="os-h2" style={{ marginBottom: 16 }}>The <span className="x-hl">public records</span> we read, trade by trade.</h2>
              <p className="x-lede" style={{ marginBottom: 28 }}>Every trade buys on a different signal. Your system is built from the records that move your sales, in your state. If we have not built your trade yet, we say so and build it during setup.</p>
              <ul className="x-records">
                {TRADES.map((t) => (
                  <li key={t.name}><b>{t.name}</b><span>{t.reads}</span></li>
                ))}
              </ul>
            </div>
            <div className="os-reveal" style={{ display: "grid", gap: 20 }}>
              <Screen k="workSixState" title="One client's market" sizes="(max-width: 900px) 100vw, 46vw" caption="In the system we built for them: every new reason to call across six states." />
              {/* The one example of a dated reason (Matt, 2026-12-01: one at most,
                  framed as an example of the work, not as site proof). */}
              <div className="t-example">
                <span className="x-pill">An example of a dated reason</span>
                <p><strong>{EXAMPLE.place}.</strong> {EXAMPLE.reason}</p>
                <a href={EXAMPLE.url} target="_blank" rel="noopener noreferrer">{EXAMPLE.sourceName}, {EXAMPLE.sourceWhere} <ArrowUpRight size={13} aria-hidden="true" /></a>
              </div>
            </div>
          </div>
        </section>

        <section className="x-sec x-tone-graphite" aria-labelledby="crm-h">
          <div className="os-wrap x-rows">
            <div className="x-row">
              <Photo k="opsReportReview" offset className="x-row-photo" sizes="(max-width: 900px) 100vw, 50vw" />
              <div className="x-row-copy os-reveal">
                <h2 id="crm-h" className="os-h2">It writes itself into <span className="x-hl">the CRM you already use</span>.</h2>
                <p>Your team keeps the software it knows. The account, the reason, the call note and the next task arrive without anyone typing them twice. No CRM yet? We set one up inside your system.</p>
                <ul>
                  <li><Check size={18} aria-hidden="true" />Log a call and set the follow-up in one tap</li>
                  <li><Check size={18} aria-hidden="true" />A one-page brief to print before the meeting</li>
                  <li><Check size={18} aria-hidden="true" />Every call kept in the account&apos;s history</li>
                </ul>
                <TextLink href="/how-it-works">How setup works</TextLink>
              </div>
            </div>
          </div>
        </section>

        <section className="x-sec x-tone-steel" aria-labelledby="month-h">
          <div className="os-wrap">
            <THead id="month-h" ghost="Process" title={<>What you get <span className="x-hl">every month</span> with {OFFERS.growth.name}.</>} lede="Public data is not exclusive, and we do not sell territory lockouts. What stays yours: your accounts, notes and lists, private to your company." />
            <Boxes items={MONTHLY} />
            <p className="os-fine" style={{ marginTop: 28 }}>
              Running today for {STORY.client}, a Maryland network integrator. <a href="/success-stories" style={{ color: "var(--accent)" }}>Read how it works for them</a>. Want the back office handled too? See <a href={OFFERS.operations.href} style={{ color: "var(--accent)" }}>{OFFERS.operations.name}</a>, or both together in <a href={OFFERS.enterprise.href} style={{ color: "var(--accent)" }}>{OFFERS.enterprise.name}</a>.
            </p>
          </div>
        </section>

        <section className="x-sec x-tone-ink" aria-labelledby="gfaq-h">
          <div className="os-wrap x-faq-split">
            <div className="os-reveal">
              <span className="x-pill">Common questions</span>
              <h2 id="gfaq-h" className="os-h2">Questions about <span className="x-hl">{OFFERS.growth.name}</span>.</h2>
              <p className="x-lede">The ones sales leads ask before the first call.</p>
              <ReportCtas secondary={null} under={false} />
            </div>
            <FaqList items={FAQ} />
          </div>
        </section>

        <section className="x-sec x-tone-graphite">
          <div className="os-wrap">
            <RelatedArticles heading="Read before your first call" slugs={["public-records-that-show-a-building-is-about-to-buy", "624-failed-elevators-montgomery-county", "your-reps-need-a-reason-to-call"]} three />
          </div>
        </section>
      </main>
      <Footer close={{ title: `Which buildings in your territory would ${BRAND} put on Monday's list?`, text: "Your free market report shows the public records for your trade and state, and opens on screen the moment you ask." }} />
    </div>
  );
}
