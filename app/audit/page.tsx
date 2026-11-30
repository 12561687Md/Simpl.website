import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { OG_IMAGE } from "../lib/og";
import Header from "../components/Header";
import Footer from "../components/Footer";
import AuditFlow from "./AuditFlow";
import EfficiencyAudit from "../components/os/EfficiencyAudit";
import { JsonLd } from "../components/os/ui";
import { BRAND, CATEGORY, SITE_URL, breadcrumb } from "../lib/os/site";

/**
 * /audit is two things, told apart by one query parameter.
 *
 *   /audit              the Simpl Business Efficiency Audit: the primary lead
 *                       magnet of the three-offer site. Six questions, a first
 *                       read on screen, then the one-page plan by email.
 *
 *   /audit?place=...    the older Scanner V2 report (a local business's website
 *                       and Google profile). The parked local-business scanner
 *                       still sends people here, and links in emails already
 *                       sent point here, so it keeps working exactly as before.
 *
 * The scan report stays noindex. The efficiency audit is indexable.
 */
type Search = Promise<Record<string, string | string[] | undefined>>;

const TITLE = `Free ${BRAND} Business Efficiency Audit`;
const DESCRIPTION =
  "Six questions, four minutes. See where your team's hours go, using your own numbers, and get a one-page build plan and a quote.";

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const sp = await searchParams;
  if (sp.place) {
    return {
      title: `Your ${BRAND} Score`,
      description: "See exactly how many more customers your business could be winning online.",
      robots: { index: false, follow: false },
    };
  }
  return {
    title: TITLE,
    description: DESCRIPTION,
    openGraph: { images: OG_IMAGE, title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/audit` },
    alternates: { canonical: `${SITE_URL}/audit` },
  };
}

export default async function AuditPage({ searchParams }: { searchParams: Search }) {
  const sp = await searchParams;

  if (sp.place) {
    return (
      // useSearchParams needs a Suspense boundary or the whole route opts out of
      // static rendering at build time.
      <>
        <Suspense fallback={null}>
          <AuditFlow />
        </Suspense>
        {/* The report has no site footer, so the legal links live here. */}
        <nav aria-label="Legal" style={{ padding: "24px 20px 32px", textAlign: "center", fontSize: 12.5, color: "var(--muted)" }}>
          <Link href="/privacy" style={{ color: "inherit" }}>Privacy</Link>
          <span aria-hidden="true" style={{ margin: "0 8px" }}>&middot;</span>
          <Link href="/terms" style={{ color: "inherit" }}>Terms</Link>
        </nav>
      </>
    );
  }

  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd data={breadcrumb([{ name: "Free efficiency audit", path: "/audit" }])} />

        <section className="os-pagehero os-pagehero--solo" style={{ paddingBottom: 32 }}>
          <div className="os-wrap os-wrap--narrow">
            <div className="os-pagehero-copy">
              <p className="os-cat">{BRAND}, {CATEGORY}</p>
              <h1 className="os-h1">Find where your team&apos;s hours go.</h1>
              <p className="os-lead">
                Six questions, about four minutes. You see a first read right away, built from your own numbers. Your one-page build plan and quote follow by the next business day.
              </p>
            </div>
          </div>
        </section>

        <section style={{ paddingBottom: "clamp(64px, 8vw, 112px)" }}>
          <div className="os-wrap">
            <EfficiencyAudit />
            <p className="os-fine" style={{ maxWidth: 820, margin: "24px auto 0" }}>
              These are six of the fifteen questions we ask every company on the first call. Nothing is sent until you choose to send it.
            </p>
          </div>
        </section>
      </main>
      <Footer showLeadForm={false} />
    </div>
  );
}
