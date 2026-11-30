import type { Metadata } from "next";
import { OG_IMAGE } from "../lib/og";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BuildYourSystem from "../components/os/BuildYourSystem";
import { BriefPanel, DeadlinePanel, ReportPanel, TicketPanel } from "../components/os/Panels";
import { Btn, Head, JsonLd, Tag, TextLink } from "../components/os/ui";
import { CATEGORY, CTA, OFFERS, SITE_URL, breadcrumb, serviceLd } from "../lib/os/site";

const DESCRIPTION =
  "Pick the work your team does by hand. We build the system that does it, wired into the tools you already use. One workflow at a time, starting with the one that costs you the most hours.";

export const metadata: Metadata = {
  title: `${OFFERS.operations.name}: run your business more efficiently`,
  description: DESCRIPTION,
  openGraph: { images: OG_IMAGE, title: `${OFFERS.operations.name}: run your business more efficiently`, description: DESCRIPTION, url: `${SITE_URL}/operations` },
  alternates: { canonical: `${SITE_URL}/operations` },
};

function State({ ready, note }: { ready: boolean; note?: string }) {
  return ready ? <Tag tone="ok">{note || "Ready now"}</Tag> : <Tag>Built with you</Tag>;
}

export default function OperationsPage() {
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd data={[serviceLd(OFFERS.operations, DESCRIPTION), breadcrumb([{ name: OFFERS.operations.name, path: "/operations" }])]} />

        <section className="os-pagehero">
          <div className="os-wrap os-pagehero-grid">
            <div className="os-pagehero-copy">
              <p className="os-cat">{OFFERS.operations.name}, {CATEGORY}</p>
              <h1 className="os-h1">{OFFERS.operations.promise}</h1>
              <p className="os-lead">{DESCRIPTION}</p>
              <div className="os-cta-row">
                <Btn href={CTA.operations.href}>{CTA.operations.label}</Btn>
                <TextLink href={CTA.secondary.href}>{CTA.secondary.label}</TextLink>
              </div>
            </div>
            <ReportPanel />
          </div>
        </section>

        <section className="os-section os-section--soft">
          <div className="os-wrap">
            <Head title="Workflows you can start with.">
              Each one is a piece of work your people do by hand today. Some are ready to install. Some we build with you during setup, and we say which.
            </Head>
            <div className="os-workflows">
              <article className="os-workflow os-workflow--wide os-reveal">
                <div className="os-workflow-copy">
                  <State ready note="Ready now, in pilot" />
                  <h3 className="os-h3">The front desk that never closes.</h3>
                  <p>After-hours and overflow calls are answered, sorted, and turned into a numbered ticket. Urgent ones page your on-call.</p>
                </div>
                <TicketPanel />
              </article>

              <article className="os-workflow os-reveal">
                <div className="os-workflow-copy">
                  <State ready />
                  <h3 className="os-h3">Field reports.</h3>
                  <p>Photos, scans and notes go in. A numbered report on your letterhead comes out, with anything unsure flagged for a person to check.</p>
                </div>
              </article>

              <article className="os-workflow os-reveal">
                <div className="os-workflow-copy">
                  <State ready={false} />
                  <h3 className="os-h3">Job tracker.</h3>
                  <p>From the call to the invoice, one row per job. Nobody has to ask where a job stands.</p>
                </div>
              </article>

              <article className="os-workflow os-workflow--wide os-reveal">
                <div className="os-workflow-copy">
                  <State ready />
                  <h3 className="os-h3">The morning brief.</h3>
                  <p>One email to the owner: what happened yesterday, what is open, what needs you.</p>
                </div>
                <BriefPanel />
              </article>

              <article className="os-workflow os-workflow--wide os-reveal">
                <div className="os-workflow-copy">
                  <State ready={false} />
                  <h3 className="os-h3">Deadlines and renewals.</h3>
                  <p>Contracts, inspections and certificates on one calendar, with a warning before each one.</p>
                </div>
                <DeadlinePanel />
              </article>

              <article className="os-workflow os-reveal" style={{ gridColumn: "1 / -1" }}>
                <div className="os-workflow-copy">
                  <State ready={false} />
                  <h3 className="os-h3">Document vault.</h3>
                  <p>Insurance certificates, W-9s and licenses, with expiry dates and a one-click packet for a new customer.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="os-section os-section--ruled">
          <div className="os-wrap">
            <Head title="Build your system.">
              Tap the problems you have. The panel assembles the system that answers them and carries your picks into the audit.
            </Head>
            <BuildYourSystem />
          </div>
        </section>

        <section className="os-section os-section--soft">
          <div className="os-wrap">
            <div className="os-split">
              <div className="os-reveal" style={{ display: "grid", gap: 16, alignContent: "start", justifyItems: "start" }}>
                <h2 className="os-h2">How we choose what to build.</h2>
                <p className="os-lead">The audit. We rank your bottlenecks by hours and by risk, and start with one.</p>
                <Btn href={CTA.operations.href}>{CTA.operations.label}</Btn>
              </div>
              <div className="os-callout os-reveal">
                <h2 className="os-h3">What we don&apos;t touch.</h2>
                <p>Your people&apos;s inboxes. Your customers&apos; private data beyond what the workflow needs. Safety-critical judgment.</p>
                <span className="os-fine">A person always signs off on a report before it goes to a customer.</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
