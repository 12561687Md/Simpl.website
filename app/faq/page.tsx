import type { Metadata } from "next";
import { OG_IMAGE } from "../lib/og";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaqList } from "../components/os/Sections";
import { CtaPair, JsonLd } from "../components/os/ui";
import { BRAND, CATEGORY, SITE_URL, breadcrumb } from "../lib/os/site";
import { FAQS, faqLd } from "../lib/os/faq";

const DESCRIPTION =
  "Twelve direct answers about Simpl: what it does, where the information comes from, how contacts are proven, terms, data safety, and what the free audit ends with.";

export const metadata: Metadata = {
  title: "FAQ",
  description: DESCRIPTION,
  openGraph: { images: OG_IMAGE, title: `${BRAND} FAQ`, description: DESCRIPTION, url: `${SITE_URL}/faq` },
  alternates: { canonical: `${SITE_URL}/faq` },
};

export default function FaqPage() {
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        {/* The same list renders the answers and the FAQPage schema. */}
        <JsonLd data={[faqLd(FAQS), breadcrumb([{ name: "FAQ", path: "/faq" }])]} />

        <section className="os-pagehero os-pagehero--solo">
          <div className="os-wrap os-wrap--narrow">
            <div className="os-pagehero-copy">
              <p className="os-cat">{BRAND}, {CATEGORY}</p>
              <h1 className="os-h1">Straight answers.</h1>
              <p className="os-lead">Twelve questions owners ask before the first call.</p>
            </div>
          </div>
        </section>

        <section style={{ paddingBottom: "clamp(64px, 8vw, 112px)" }}>
          <div className="os-wrap os-wrap--narrow">
            <FaqList items={FAQS} />
            <div style={{ marginTop: 48 }}><CtaPair /></div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
