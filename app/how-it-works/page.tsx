import type { Metadata } from "next";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Pairs, SystemsTable } from "../components/os/Sections";
import { JsonLd, TextLink } from "../components/os/ui";
import { Crumbs, Photo, ReportCtas } from "../components/os/x";
import { BRAND, CTA, ORG_REF, SITE_URL, breadcrumb, webPageLd } from "../lib/os/site";
import { imgUrl } from "../lib/os/images";

const PATH = "/how-it-works";
const TITLE = "How Simpl Works: From Free Audit to a Working System";
const DESCRIPTION =
  "How Simpl works in five steps: a free audit, a build around the tools you already use, a short launch, a release every week, and a monthly review. You never configure software.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, images: [{ url: imgUrl("auditConversation"), width: 1600, height: 900, alt: "Two men talking across a table" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [imgUrl("auditConversation")] },
  alternates: { canonical: `${SITE_URL}${PATH}` },
};

/* No timing claim in the headline: "weeks, not quarters" waits for Matt. */
const STEPS = [
  { name: "The audit (free)", text: "Six questions on the site, then a call with the same fifteen questions we ask every company. You get a one-page build plan and a flat quote." },
  { name: "The build", text: "We research the public records that drive your sales, connect your systems, and build your first workflow on your real files." },
  { name: "Launch", text: "Your people sign in with an emailed code and take a short guided tour of what is there. Nobody installs anything." },
  { name: "Weekly releases", text: "One bundle of improvements a week, with plain notes. Fixes ship the day we find them, and the layout never moves without notice." },
  { name: "Monthly review", text: "What your team did with the system, what it is worth to you, and what we build next." },
];

const HOOD = [
  { title: "Public records, read on a schedule", text: "Inspections, permits, property sales, public contracts and budgets, re-read from hourly to monthly depending on the source." },
  { title: "Software we wrote for your trade", text: "Not a general tool with your logo on it. The scoring, the reasons and the reports are built for how your trade buys." },
  { title: "AI where it reads and drafts faster", text: "It reads long records and writes first drafts. It does not make the call, and nothing reaches your screen without a source." },
  { title: "A person on everything that leaves", text: "Anything that goes to your customer is checked by a person first. Every fact links to the record it came from." },
];

export default function HowItWorksPage() {
  const crumbs = [{ name: "How it works", path: PATH }];
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd
          data={[
            webPageLd(PATH, TITLE, DESCRIPTION),
            breadcrumb(crumbs),
            {
              "@context": "https://schema.org",
              "@type": "HowTo",
              name: `How ${BRAND} works`,
              description: DESCRIPTION,
              image: imgUrl("auditConversation"),
              provider: ORG_REF,
              step: STEPS.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })),
            },
          ]}
        />

        <section className="x-phero">
          <div className="os-wrap x-phero-grid">
            <div className="x-phero-copy">
              <Crumbs items={crumbs} />
              <h1 className="os-h1">How {BRAND} works: from a free audit to a system your team uses every day.</h1>
              <p className="x-lede">Five steps. You answer questions and review what we build; we do the rest, and we keep it right after it is live.</p>
              <ReportCtas secondary={CTA.audit} />
            </div>
            <Photo k="auditConversation" className="x-phero-photo" priority sizes="(max-width: 960px) 100vw, 46vw" />
          </div>
        </section>

        <section className="x-sec x-tone-graphite" aria-labelledby="steps-h">
          <div className="os-wrap">
            <div className="x-head os-reveal"><h2 id="steps-h" className="os-h2">The five steps, in order.</h2></div>
            <div className="x-steps-wrap">
              <Photo k="buildCrew" className="x-steps-photo" sizes="(max-width: 900px) 100vw, 45vw" />
              <ol className="x-steps os-reveal">
                {STEPS.map((s, i) => (
                  <li key={s.name}>
                    <span className="x-step-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <div><h3>{s.name}</h3><p>{s.text}</p></div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="x-sec x-tone-navy" aria-labelledby="hood-h">
          <div className="os-wrap">
            <div className="x-head os-reveal"><h2 id="hood-h" className="os-h2">What runs under the hood of every {BRAND} system.</h2></div>
            <Pairs items={HOOD} />
          </div>
        </section>

        <section className="x-sec x-tone-ink" aria-labelledby="sys-h">
          <div className="os-wrap">
            <div className="x-head os-reveal">
              <h2 id="sys-h" className="os-h2">Works with the CRM, phones and files you already run.</h2>
              <p className="x-lede">We connect to your systems and do not replace them. &ldquo;Built during setup&rdquo; means we build that connection for you; it is not a ready-made integration, and these names do not imply a partnership.</p>
            </div>
            <SystemsTable />
          </div>
        </section>

        <section className="x-sec x-tone-graphite" aria-labelledby="sec-h">
          <div className="os-wrap x-row">
            <Photo k="opsAfterHours" className="x-row-photo" sizes="(max-width: 900px) 100vw, 50vw" />
            <div className="x-row-copy os-reveal">
              <h2 id="sec-h" className="os-h2">Security: your data in its own service and its own database.</h2>
              <p>Never mixed with another company&apos;s. Sign-in is by emailed one-time code, and we never sell your information. The details are in our <Link href="/privacy" style={{ color: "var(--accent)" }}>privacy policy</Link>.</p>
              <TextLink href="/faq#terms-and-security">More on terms, cost and security</TextLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
