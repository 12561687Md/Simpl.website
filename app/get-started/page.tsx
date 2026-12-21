import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { OG_IMAGE } from "../lib/og";
import Header from "../components/Header";
import Footer from "../components/Footer";
import GetStarted from "../components/os/GetStarted";
import { JsonLd } from "../components/os/ui";
import { ContactOptions } from "../components/os/Persuade";
import "../offer.css";
import "./gs.css";
import { BRAND, ORG_REF, SITE_URL, breadcrumb } from "../lib/os/site";
import { bookingUrl } from "../lib/os/booking";

const TITLE = "Get Started: Free Efficiency Audit or a Call | Simpl";
const DESCRIPTION =
  "One short form for the free Simpl efficiency audit or a call. A real person replies by the next business day and never shares your details.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { images: OG_IMAGE, title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/get-started` },
  alternates: { canonical: `${SITE_URL}/get-started` },
};

/**
 * The audit and call form (Matt, 2026-11-30). Since 2026-12-01 the market
 * report has its own instant page, /report, so ?want=report (and the older
 * ?want=demo) go straight there; links already sent keep working.
 *
 * /audit and /book land here with the matching box ticked.
 */
export default async function GetStartedPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const want = (await searchParams).want;
  if (want === "report" || want === "demo") redirect("/report");
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd
          data={[
            breadcrumb([{ name: "Get started", path: "/get-started" }]),
            { "@context": "https://schema.org", "@type": "ContactPage", name: `Get started with ${BRAND}`, url: `${SITE_URL}/get-started`, description: DESCRIPTION, mainEntity: ORG_REF },
          ]}
        />

        {/* The heading lives inside the form component, so it can change to
            "here is what happens next" once the form is sent. */}
        <section className="x-phero x-panel gs" style={{ padding: "clamp(32px, 5vw, 72px) 0 clamp(56px, 7vw, 96px)" }}>
          <div className="os-wrap t-contact">
            <div className="t-contact-form">
              <GetStarted bookingUrl={bookingUrl()} />
              <p className="os-fine" style={{ marginTop: 28 }}>
                Looking for your free market report? <Link href="/report" style={{ color: "var(--accent)" }}>It opens on screen the moment you ask</Link>.
              </p>
            </div>
            <aside className="t-contact-side" aria-label="What happens after you send the form">
              <ul className="x-rules">
                <li><div><strong>A real person reads it.</strong><p>Every form goes to the {BRAND} team, not a queue.</p></div></li>
                <li><div><strong>A reply by the next business day.</strong><p>With your audit questions, or two times for a call.</p></div></li>
                <li><div><strong>Your details stay with us.</strong><p>We never sell or share them.</p></div></li>
                <li><div><strong>Why we ask what you sell and where.</strong><p>So the audit or the call is about your trade and your territory, not a generic demo.</p></div></li>
              </ul>
              <p className="t-contact-or">Rather talk to a person now?</p>
              <ContactOptions compact />
            </aside>
          </div>
        </section>
      </main>
      <Footer showLeadForm={false} />
    </div>
  );
}
