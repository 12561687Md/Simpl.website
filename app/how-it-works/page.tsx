import type { Metadata } from "next";
import Link from "next/link";
import { OG_IMAGE } from "../lib/og";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { SystemsTable } from "../components/os/Sections";
import { CtaPair, Head, JsonLd } from "../components/os/ui";
import { BRAND, CATEGORY, SITE_URL, breadcrumb } from "../lib/os/site";

const DESCRIPTION =
  "How Simpl works: a free audit, setup around the tools you already use, a short launch, one bundle of improvements a week, and a monthly review.";

export const metadata: Metadata = {
  title: "How it works",
  description: DESCRIPTION,
  openGraph: { images: OG_IMAGE, title: `How ${BRAND} works`, description: DESCRIPTION, url: `${SITE_URL}/how-it-works` },
  alternates: { canonical: `${SITE_URL}/how-it-works` },
};

/**
 * The headline deliberately makes no timing claim. The brief's first choice was
 * "in weeks, not quarters", to be used only once Matt confirms the timeline
 * (open question 4). Until then this is the safe line.
 */
const STEPS = [
  {
    name: "The audit (free).",
    text: "Six questions on the site. Then a call with the same fifteen questions we ask every company. You get a one-page build plan and a quote.",
  },
  {
    name: "Setup.",
    text: "We research the records that drive your sales, connect your systems, and build your first workflow on your real files.",
  },
  {
    name: "Launch.",
    text: "Your people sign in by emailed code and take a short interactive tour of what is there.",
  },
  {
    name: "Weekly releases.",
    text: "One bundle of improvements a week, with notes. Fixes ship the day we find them. The layout never moves without notice.",
  },
  {
    name: "Monthly review.",
    text: "What your team did with it, and what we do next.",
  },
];

const HOOD = [
  { title: "Public records, read on a schedule.", text: "Inspections, permits, property sales, public contracts and budgets." },
  { title: "Software we wrote for your trade.", text: "Not a general tool with your logo on it." },
  { title: "AI where it reads and drafts faster than a person.", text: "It reads long records and writes first drafts. It does not make the call." },
  { title: "A person checking anything that goes to your customer.", text: "Every fact links to its source." },
];

export default function HowItWorksPage() {
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd
          data={[
            breadcrumb([{ name: "How it works", path: "/how-it-works" }]),
            {
              "@context": "https://schema.org",
              "@type": "HowTo",
              name: `How ${BRAND} works`,
              description: DESCRIPTION,
              step: STEPS.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name.replace(/\.$/, ""), text: s.text })),
            },
          ]}
        />

        <section className="os-pagehero os-pagehero--solo">
          <div className="os-wrap">
            <div className="os-pagehero-copy">
              <p className="os-cat">{BRAND}, {CATEGORY}</p>
              <h1 className="os-h1">From first call to a working system.</h1>
              <p className="os-lead">Five steps. You answer questions and review what we build. We do the rest, and we keep it right after it is live.</p>
              <CtaPair />
            </div>
          </div>
        </section>

        <section className="os-section--tight">
          <div className="os-wrap">
            <ol className="os-flow">
              {STEPS.map((s, i) => (
                <li key={s.name} className="os-reveal">
                  <span className="os-flow-n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h2 className="os-h3">{s.name}</h2>
                    <p className="os-lead">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="os-section os-section--soft">
          <div className="os-wrap">
            <Head title="What's under the hood." />
            <ul className="os-statements os-reveal">
              {HOOD.map((h) => (
                <li key={h.title}>
                  <h3 className="os-h3">{h.title}</h3>
                  <p>{h.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="os-section os-section--ruled">
          <div className="os-wrap">
            <Head title="Works with what you already run.">
              We connect to your systems. We don&apos;t replace them.
            </Head>
            <SystemsTable />
          </div>
        </section>

        <section className="os-section os-section--soft">
          <div className="os-wrap os-wrap--narrow">
            <div className="os-callout os-reveal">
              <h2 className="os-h3">Security.</h2>
              <p>Your data sits in its own service and its own database, never mixed with another company&apos;s. Sign-in is by emailed code.</p>
              <span className="os-fine">
                The details are in our <Link href="/privacy" style={{ textUnderlineOffset: 4 }}>privacy policy</Link>.
              </span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
