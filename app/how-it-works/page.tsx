import type { Metadata } from "next";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaqList, Pairs, SystemsTable } from "../components/os/Sections";
import { ProofLine } from "../components/os/Offer";
import { PROOF_OPERATIONS } from "../lib/os/pageproof";
import { faqLd, faqsById } from "../lib/os/faq";
import "../offer.css";
import { JsonLd, TextLink } from "../components/os/ui";
import { Boxes, Crumbs, Photo, ReportCtas, THead } from "../components/os/x";
import { BRAND, CTA, ORG_REF, SITE_URL, breadcrumb, webPageLd } from "../lib/os/site";
import { IMG, imgUrl } from "../lib/os/images";

const PATH = "/how-it-works";
const TITLE = "How Simpl Works: From Free Audit to a Working System";
const DESCRIPTION =
  "How Simpl works in five steps: a free audit, a build around the tools you already use, a short launch, a release every week, and a monthly review.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, images: [{ url: imgUrl("techAtPanel"), width: 1600, height: 1360, alt: IMG.techAtPanel.alt }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [imgUrl("techAtPanel")] },
  alternates: { canonical: `${SITE_URL}${PATH}` },
};

/* No timing claim in the headline: "weeks, not quarters" waits for Matt. */
const STEPS = [
  { name: "The audit (free)", text: "Six questions on the site, then a call with the same fifteen questions we ask every company. You get a one-page build plan and a flat quote." },
  { name: "The build", text: "We research what drives your sales, connect your systems, and build your first workflow on your real files." },
  { name: "Launch", text: "Your people sign in with an emailed code and take a short guided tour of what is there. Nobody installs anything." },
  { name: "Weekly releases", text: "One bundle of improvements a week, with plain notes. Fixes ship the day we find them, and the layout never moves without notice." },
  { name: "Monthly review", text: "What your team did with the system, what it is worth to you, and what we build next." },
];

/* Round 8 (playbook A5, C5): the objections people raise about the process. */
const FAQ = faqsById("what-does-team-do", "how-long", "change-crm", "improvements", "cost", "cancel");

const HOOD = [
  { title: "Your market, kept current", text: "Inspections, new construction, buildings changing hands, contracts ending and funded projects, refreshed from hourly to monthly depending on how fast each one changes." },
  { title: "Software we wrote for your trade", text: "Not a general tool with your logo on it. The scoring, the reasons and the reports are built for how your trade buys." },
  { title: "Software that reads and drafts fast", text: "It reads long documents and writes first drafts for our team. It does not make the call, and nothing reaches your screen without proof." },
  { title: "A person on everything that leaves", text: "Anything that goes to your customer is checked by a person first. Every fact carries its proof." },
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
            faqLd(FAQ, PATH),
            {
              "@context": "https://schema.org",
              "@type": "HowTo",
              name: `How ${BRAND} works`,
              description: DESCRIPTION,
              image: imgUrl("techAtPanel"),
              provider: ORG_REF,
              step: STEPS.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })),
            },
          ]}
        />

        <section className="x-phero x-panel">
          <div className="os-wrap x-phero-grid">
            <div className="x-phero-copy">
              <Crumbs items={crumbs} />
              <span className="x-pill">How it works</span>
              <h1 className="os-h1">How {BRAND} works: from a free audit to <span className="x-hl">a system your team uses every day</span>.</h1>
              <p className="x-lede">Five steps. You answer questions and review what we build; we do the rest, and we keep it right after it is live.</p>
              <ReportCtas secondary={CTA.audit} />
            </div>
            <Photo k="techAtPanel" offset className="x-phero-photo" priority sizes="(max-width: 960px) 100vw, 46vw" />
          </div>
        </section>

        <section className="x-sec x-tone-graphite" aria-labelledby="steps-h">
          <div className="os-wrap">
            <THead id="steps-h" ghost="Process" title={<>The five steps, <span className="x-hl">in order</span>.</>} />
            <Boxes cols={5} items={STEPS.map((s) => ({ title: s.name, text: s.text }))} />
            <div style={{ marginTop: 28 }}><ProofLine p={PROOF_OPERATIONS} /></div>
          </div>
        </section>

        <section className="x-sec x-tone-navy" aria-labelledby="hood-h">
          <div className="os-wrap">
            <THead id="hood-h" title={<>What runs <span className="x-hl">under the hood</span> of every {BRAND} system.</>} />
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
          <div className="os-wrap">
            <div className="x-row-copy os-reveal" style={{ maxWidth: 760 }}>
              <h2 id="sec-h" className="os-h2">Security: your data in its own service and its own database.</h2>
              <p>Never mixed with another company&apos;s. Sign-in is by emailed one-time code, and we never sell your information. The details are in our <Link href="/privacy" style={{ color: "var(--accent)" }}>privacy policy</Link>.</p>
              <TextLink href="/faq#terms-and-security">More on terms, cost and security</TextLink>
            </div>
          </div>
        </section>

        <section className="x-sec x-tone-navy" aria-labelledby="hfaq-h">
          <div className="os-wrap x-faq-split">
            <div>
              <h2 id="hfaq-h" className="os-h2">Questions about <span className="x-hl">the process</span>.</h2>
              <p className="x-lede">What owners ask before they agree to a build plan.</p>
              <ReportCtas secondary={CTA.audit} />
            </div>
            <FaqList items={FAQ} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
