import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaqList } from "../components/os/Sections";
import { JsonLd, TextLink } from "../components/os/ui";
import { Boxes, Crumbs, Photo, ReportCtas, THead } from "../components/os/x";
import { RelatedArticles } from "../components/os/Related";
import { BRAND, OFFERS, SITE_URL, breadcrumb, serviceLd, webPageLd } from "../lib/os/site";
import { INSPECTION_FACTS, PUBLIC_RECORDS, RECORDS_CHECKED, REASON_LABEL, usd } from "../lib/os/records";
import { faqLd, faqsById } from "../lib/os/faq";
import { STORY } from "../lib/os/casestudy";
import { imgUrl } from "../lib/os/images";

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

const rec = (id: string) => PUBLIC_RECORDS.find((r) => r.id === id)!;
const FAQ = faqsById("what-is-market-intelligence", "lead-list-vs-simpl", "where-does-data-come-from", "right-contact", "how-current", "competitor-same-data");

const SEES = [
  { title: "A short list, ranked by readiness", text: "Not a database to dig through. The accounts most ready to buy sit at the top, and the list is short enough to finish." },
  { title: "The reason, with the record", text: "\"Failed inspection in July.\" \"Funded this fiscal year.\" \"Contract ends in 120 days.\" Each one opens its public source." },
  { title: "Who to ask for", text: "A person shows only when two independent sources agree on who decides. Otherwise you see the company, and we say so." },
  { title: "The whole portfolio", text: "Win one building and see every other building that owner or manager runs in your territory." },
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
        <JsonLd data={[webPageLd(PATH, TITLE, DESCRIPTION), serviceLd(OFFERS.growth, ANSWER, "/img/growth-rep-call.jpg"), breadcrumb(crumbs), faqLd(FAQ, PATH)]} />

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
                <p>It is built for owners and sales leads at B2B service companies who are tired of calling from memory and old lists. Updated {RECORDS_CHECKED}.</p>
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
              <Photo k="elevatorHall" offset className="x-row-photo" sizes="(max-width: 900px) 100vw, 50vw" />
              <div className="x-case-facts" aria-label="Montgomery County, Maryland elevators">
                {INSPECTION_FACTS.montgomery.map((f) => (
                  <div key={f.label}><strong>{f.value}</strong><span>{f.label}</span></div>
                ))}
              </div>
              <p className="os-fine">
                Montgomery County, Maryland. {INSPECTION_FACTS.window}. Source: {INSPECTION_FACTS.source}{" "}
                <a href={INSPECTION_FACTS.url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>{INSPECTION_FACTS.urlLabel} <ArrowUpRight size={13} aria-hidden="true" /></a>
              </p>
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
            <div className="x-row x-row--flip">
              <Photo k="siteFormwork" className="x-row-photo" sizes="(max-width: 900px) 100vw, 50vw" />
              <div className="x-row-copy os-reveal">
                <h2 className="os-h2">Four real records <span className="x-hl">your competitors are not reading</span>.</h2>
                <ul className="x-records" style={{ width: "100%" }}>
                  {["house-of-delegates", "revenue-admin", "patuxent", "ub-campus"].map(rec).map((r) => (
                    <li key={r.id}>
                      <b>{r.place}</b>
                      <em>{usd(r.amount)}</em>
                      <span>{REASON_LABEL[r.kind]}. {r.note || r.reason}</span>
                      <a href={r.url} target="_blank" rel="noopener noreferrer">{r.sourceName}, {r.sourceWhere}</a>
                    </li>
                  ))}
                </ul>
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
