import type { Metadata } from "next";
import { OG_IMAGE } from "../lib/og";
import Header from "../components/Header";
import Footer from "../components/Footer";
import MarketSample from "../components/os/MarketSample";
import { JsonLd, TextLink } from "../components/os/ui";
import { BRAND, CATEGORY, CTA, SITE_URL, breadcrumb } from "../lib/os/site";
import { RECORDS_CHECKED } from "../lib/os/records";

const TITLE = "See a live sample of your market";
const DESCRIPTION =
  "Real public records with the source behind every line: funded elevator projects in Maryland, a county capital plan, a federal contract, and the state's own inspection totals.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { images: OG_IMAGE, title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/demo` },
  alternates: { canonical: `${SITE_URL}/demo` },
};

/**
 * The secondary lead magnet. The sample is a static, sourced file (see
 * app/lib/os/records.ts), not a live endpoint: a public endpoint needs the same
 * guards as the scan routes, and that is not built. The page says "sample" and
 * prints the date every record was checked.
 */
export default function DemoPage() {
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd data={breadcrumb([{ name: "Live market sample", path: "/demo" }])} />

        <section className="os-pagehero os-pagehero--solo" style={{ paddingBottom: 36 }}>
          <div className="os-wrap">
            <div className="os-pagehero-copy">
              <p className="os-cat">{BRAND}, {CATEGORY}</p>
              <h1 className="os-h1">See what the public record says about your market.</h1>
              <p className="os-lead">
                This is a sample of what a sales team opens each morning: a place, a reason to call, and the record that proves it. It covers Maryland elevators today. Every line was opened and checked on {RECORDS_CHECKED}.
              </p>
            </div>
          </div>
        </section>

        <section style={{ paddingBottom: "clamp(56px, 7vw, 96px)" }}>
          <div className="os-wrap">
            <MarketSample />
          </div>
        </section>

        <section className="os-section--tight os-section--ruled">
          <div className="os-wrap os-wrap--narrow" style={{ display: "grid", gap: 16, justifyItems: "start" }}>
            <h2 className="os-h3">How to read this.</h2>
            <p className="os-body">
              Public money is the easiest reason to show in public, because the budget itself is the source. A working system adds the reasons that take real research: failed inspections, lapsed certificates, new owners, contracts ending. Those sit behind a sign-in, with the record attached to every one.
            </p>
            <p className="os-body">
              A signed contract is not an open bid. It is shown because it tells you what this work is worth and who is buying it.
            </p>
            <TextLink href={CTA.primary.href}>{CTA.primary.label}</TextLink>
          </div>
        </section>
      </main>
      <Footer showLeadForm={false} />
    </div>
  );
}
