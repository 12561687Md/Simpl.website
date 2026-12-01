import type { Metadata } from "next";
import { OG_IMAGE } from "../lib/og";
import Header from "../components/Header";
import Footer from "../components/Footer";
import GetStarted from "../components/os/GetStarted";
import { JsonLd } from "../components/os/ui";
import { BRAND, SITE_URL, breadcrumb } from "../lib/os/site";
import { bookingUrl } from "../lib/os/booking";

const TITLE = "Get Your Free Market Report | Simpl";
const DESCRIPTION =
  "One short form for your free market report, the free Simpl efficiency audit, or a call. A real person replies by the next business day and never shares your details.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { images: OG_IMAGE, title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/get-started` },
  alternates: { canonical: `${SITE_URL}/get-started` },
};

/**
 * The one form on the site (Matt, 2026-11-30). It gates the free demo, the free
 * efficiency audit and booking a call. The demo itself is not a public page and
 * is not linked or embedded anywhere: each prospect is sent their own link.
 *
 * /audit, /demo and /book all land here with the matching box ticked.
 */
export default function GetStartedPage() {
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd
          data={[
            breadcrumb([{ name: "Get started", path: "/get-started" }]),
            { "@context": "https://schema.org", "@type": "ContactPage", name: `Get started with ${BRAND}`, url: `${SITE_URL}/get-started`, description: DESCRIPTION },
          ]}
        />

        {/* The heading lives inside the form component, so it can change to
            "here is what happens next" once the form is sent. */}
        <section style={{ padding: "clamp(40px, 6vw, 88px) 0 clamp(64px, 8vw, 112px)" }}>
          <div className="os-wrap os-wrap--narrow">
            <GetStarted bookingUrl={bookingUrl()} />
          </div>
        </section>
      </main>
      <Footer showLeadForm={false} />
    </div>
  );
}
