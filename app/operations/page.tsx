import type { Metadata } from "next";
import { Check } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaqList, Pairs } from "../components/os/Sections";
import { JsonLd, TextLink } from "../components/os/ui";
import { Crumbs, Photo, ReportCtas, THead } from "../components/os/x";
import { RelatedArticles } from "../components/os/Related";
import { CTA, OFFERS, SITE_URL, breadcrumb, serviceLd, webPageLd } from "../lib/os/site";
import { faqLd, faqsById } from "../lib/os/faq";
import { imgUrl } from "../lib/os/images";

const PATH = "/operations";
const TITLE = "Back-Office Automation for Service Companies | Simpl";
const DESCRIPTION =
  "Simpl Operations takes field reports, after-hours calls, follow-ups and renewal dates off your team, one workflow at a time, inside the tools you already use.";
const ANSWER =
  "Simpl Operations is back-office automation for B2B service companies, built and run for you. We take one piece of repeat work your people do by hand, such as field reports, after-hours calls or the owner's weekly numbers, and build the system that does it inside the tools you already use. A person still approves anything a customer sees.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, images: [{ url: imgUrl("opsFieldTech"), width: 1600, height: 1067, alt: "A technician inspecting equipment in a plant room" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [imgUrl("opsFieldTech")] },
  alternates: { canonical: `${SITE_URL}${PATH}` },
};

const FAQ = faqsById("how-long", "what-does-team-do", "change-crm", "ai", "data-safe", "improvements");

const MORE = [
  { title: "The morning brief", chip: "Ready now", text: "One email to the owner each morning: what happened yesterday, what is open, and what needs you today. No more asking five people." },
  { title: "Deadlines and renewals", chip: "Built with you", text: "Contracts, inspections and certificates on one calendar, with a warning before each one comes due." },
  { title: "Job tracker", chip: "Built with you", text: "From the first call to the invoice, one row per job, so nobody has to ask where a job stands." },
  { title: "Document vault", chip: "Built with you", text: "Insurance certificates, W-9s and licenses with their expiry dates, and a one-click packet for a new customer." },
];

const RULES = [
  { title: "We start with the costliest hours", text: "The audit ranks your bottlenecks by hours and by risk. We build the first workflow, prove it on your real files, then the next." },
  { title: "We stay out of what is not ours", text: "Not your people's inboxes, not your customers' private data beyond what a workflow needs, and never safety-critical judgment." },
  { title: "A person signs off", text: "Reports and customer messages are drafted for a person to read, edit and send. Anything unsure is flagged, not guessed." },
  { title: "You understand every piece", text: "You should not need a technical background to know what each workflow does. If it cannot be explained in a sentence, we have not finished." },
];

export default function OperationsPage() {
  const crumbs = [{ name: OFFERS.operations.name, path: PATH }];
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd data={[webPageLd(PATH, TITLE, DESCRIPTION), serviceLd(OFFERS.operations, ANSWER, "/img/ops-field-tech.jpg"), breadcrumb(crumbs), faqLd(FAQ, PATH)]} />

        <section className="x-phero x-phero--wide x-panel">
          <div className="os-wrap">
            <div className="x-phero-copy" style={{ maxWidth: 900 }}>
              <Crumbs items={crumbs} />
              <span className="x-pill">The Operations offer</span>
              <h1 className="os-h1">Back-office automation for service companies: <span className="x-hl">reports, calls and follow-ups, handled</span>.</h1>
              <p className="x-lede">{OFFERS.operations.name} gives your people their evenings back. One workflow at a time, starting with the one that costs you the most hours.</p>
              <ReportCtas secondary={CTA.audit} />
            </div>
            <Photo k="opsFieldTech" className="x-phero-photo" priority sizes="100vw" />
          </div>
        </section>

        <section className="x-sec--tight x-tone-ink">
          <div className="os-wrap">
            <div className="x-answer os-reveal">
              <h2>What is {OFFERS.operations.name}?</h2>
              <div>
                <p>{ANSWER}</p>
                <p>It fits field-service and building-service companies whose office and techs lose hours every week to paperwork, phone tag and chasing dates.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="x-sec x-tone-graphite" aria-labelledby="wf-h">
          <div className="os-wrap">
            <THead id="wf-h" ghost="Workflows" title={<>Workflows you can start with, and <span className="x-hl">which ones exist today</span>.</>} lede="Some are ready to install. Some we build with you during setup. Each one says which." />
            <div className="x-rows">
              <div className="x-row">
                <Photo k="buildCrew" offset className="x-row-photo" sizes="(max-width: 900px) 100vw, 50vw" />
                <div className="x-row-copy os-reveal">
                  <span className="x-chip x-chip--live">Ready now</span>
                  <h3>Field reports without the late night.</h3>
                  <p>The tech uploads the day&apos;s photos, scans and notes. A numbered report on your letterhead comes back as Word and PDF, each photo paired to its location and anything unsure flagged. A person reads it, edits it and sends it.</p>
                  <ul>
                    <li><Check size={18} aria-hidden="true" />Tuned on one of your finished jobs first</li>
                    <li><Check size={18} aria-hidden="true" />Your letterhead, your section order</li>
                  </ul>
                </div>
              </div>
              <div className="x-row x-row--flip">
                <Photo k="opsAfterHours" offset className="x-row-photo" sizes="(max-width: 900px) 100vw, 50vw" />
                <div className="x-row-copy os-reveal">
                  <span className="x-chip x-chip--build">Built and tested, in pilot</span>
                  <h3>After hours is when customers decide if you are any good.</h3>
                  <p>After-hours and overflow calls are answered, sorted and turned into a numbered ticket, and urgent ones page your on-call. The caller hears a real answer instead of a voicemail that waits until Monday.</p>
                  <ul>
                    <li><Check size={18} aria-hidden="true" />Every call becomes a ticket with a number</li>
                    <li><Check size={18} aria-hidden="true" />Your on-call rules, your numbers</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="x-sec x-tone-navy" aria-labelledby="more-h">
          <div className="os-wrap">
            <THead id="more-h" center title={<>Four more pieces of repeat work <span className="x-hl">we take off your team</span>.</>} />
            <div className="x-mini os-reveal">
              {MORE.map((m) => (
                <div key={m.title}>
                  <span className={`x-chip ${m.chip === "Ready now" ? "x-chip--live" : "x-chip--build"}`} style={{ width: "fit-content" }}>{m.chip}</span>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="x-sec x-tone-ink" aria-labelledby="rules-h">
          <div className="os-wrap">
            <THead id="rules-h" ghost="Why us" title={<>How we choose what to automate first, and <span className="x-hl">what we leave alone</span>.</>} />
            <Pairs items={RULES} />
            <div style={{ marginTop: 32, display: "flex", flexWrap: "wrap", gap: "14px 28px" }}>
              <TextLink href={CTA.audit.href}>{CTA.audit.label}</TextLink>
              <TextLink href={OFFERS.growth.href}>Need more accounts too? See {OFFERS.growth.name}</TextLink>
              <TextLink href={OFFERS.enterprise.href}>Both, for every branch: {OFFERS.enterprise.name}</TextLink>
            </div>
          </div>
        </section>

        <section className="x-sec x-tone-graphite" aria-labelledby="ofaq-h">
          <div className="os-wrap x-faq-split">
            <div className="os-reveal">
              <span className="x-pill">Common questions</span>
              <h2 id="ofaq-h" className="os-h2">Questions about <span className="x-hl">{OFFERS.operations.name}</span>.</h2>
              <p className="x-lede">What owners ask before the audit call.</p>
              <ReportCtas secondary={null} under={false} />
            </div>
            <FaqList items={FAQ} />
          </div>
        </section>

        <section className="x-sec x-tone-ink">
          <div className="os-wrap">
            <RelatedArticles heading="Read before your audit call" slugs={["15-questions-that-show-where-your-week-goes", "your-reps-need-a-reason-to-call"]} />
          </div>
        </section>
      </main>
      <Footer close={{ title: "Which job in your week would you hand off first?", text: "The free efficiency audit finds it in six questions and one call, and ends with a one-page build plan. Or start with your market report." }} />
    </div>
  );
}
