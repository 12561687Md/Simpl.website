import type { Metadata } from "next";
import { OG_IMAGE } from "../lib/og";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { CtaPair, JsonLd } from "../components/os/ui";
import { BRAND, CATEGORY, ORGANIZATION_LD, SITE_URL, breadcrumb } from "../lib/os/site";

const DESCRIPTION =
  "Why owners pick Simpl: we build the system and run it, every reason to call opens its record, the terms are plain, and you are not paying for an account manager, a sales team, or an office.";

export const metadata: Metadata = {
  title: `Why ${BRAND}`,
  description: DESCRIPTION,
  openGraph: { images: OG_IMAGE, title: `Why ${BRAND}`, description: DESCRIPTION, url: `${SITE_URL}/why-simpl` },
  alternates: { canonical: `${SITE_URL}/why-simpl` },
};

/**
 * No founder photo and no team grid on this page (2026-11-30). It is about how
 * the work is done, not who does it.
 */
const REASONS = [
  { title: "We do the work.", text: "Most software hands you a tool and a login. We build the system, load it, and keep it right." },
  { title: "We start with your day, not our product.", text: "The audit asks what your people do every morning." },
  { title: "Nothing you can't check.", text: "Every reason to call opens the record. If we can't prove it, it doesn't show." },
  { title: "Terms you can say out loud.", text: "Flat fee, three months then month to month, no credits, no caps, no territory games." },
  { title: "Lean on purpose.", text: "You're not paying for an account manager, a sales team, or an office." },
  { title: "One system that keeps growing.", text: "Improvements are free, every week." },
];

export default function WhySimplPage() {
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd
          data={[
            breadcrumb([{ name: `Why ${BRAND}`, path: "/why-simpl" }]),
            { "@context": "https://schema.org", "@type": "AboutPage", name: `Why ${BRAND}`, url: `${SITE_URL}/why-simpl`, description: DESCRIPTION, about: ORGANIZATION_LD },
          ]}
        />

        <section className="os-pagehero os-pagehero--solo">
          <div className="os-wrap">
            <div className="os-pagehero-copy">
              <p className="os-cat">{BRAND}, {CATEGORY}</p>
              <h1 className="os-h1">Built for companies that have run the same way for twenty years, and want it to run better.</h1>
            </div>
          </div>
        </section>

        <section className="os-section--tight" style={{ paddingBottom: "clamp(72px, 9vw, 128px)" }}>
          <div className="os-wrap">
            <ol className="os-flow">
              {REASONS.map((r, i) => (
                <li key={r.title} className="os-reveal">
                  <span className="os-flow-n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h2 className="os-h2">{r.title}</h2>
                    <p className="os-lead">{r.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div style={{ marginTop: 48 }}><CtaPair /></div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
