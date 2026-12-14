import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaqList } from "../components/os/Sections";
import { JsonLd } from "../components/os/ui";
import { Crumbs, Photo } from "../components/os/x";
import { ContactOptions } from "../components/os/Persuade";
import "../offer.css";
import { BRAND, SITE_URL, TEAM_EMAIL, TEAM_PHONE_DISPLAY, TEAM_PHONE_HREF, breadcrumb, webPageLd } from "../lib/os/site";
import { FAQS, FAQ_GROUPS, faqLd, faqsIn } from "../lib/os/faq";
import { imgUrl } from "../lib/os/images";

const PATH = "/faq";
const TITLE = "Simpl FAQ: Sales Intelligence for Building Services, Answered";
const DESCRIPTION =
  "Straight answers about Simpl: what it does, where the data comes from and how it is checked, setup and your CRM, contract terms, support, cost and data security.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, images: [{ url: imgUrl("accessFingerprint"), width: 1600, height: 1360, alt: "A fingerprint access reader beside a glass security door" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [imgUrl("accessFingerprint")] },
  alternates: { canonical: `${SITE_URL}${PATH}` },
};

export default function FaqPage() {
  const crumbs = [{ name: "FAQ", path: PATH }];
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        {/* The same list renders the answers and the FAQPage schema. */}
        <JsonLd data={[webPageLd(PATH, TITLE, DESCRIPTION), faqLd(FAQS, PATH), breadcrumb(crumbs)]} />

        <section className="x-phero x-panel">
          <div className="os-wrap x-phero-grid">
            <div className="x-phero-copy">
              <Crumbs items={crumbs} />
              <h1 className="os-h1">{BRAND} FAQ: <span className="x-hl">straight answers</span> before the first call.</h1>
              <p className="x-lede">{FAQS.length} questions owners and sales leads ask us, answered in the first sentence, grouped by topic. Still stuck? Email <a href={`mailto:${TEAM_EMAIL}`} style={{ color: "var(--accent)", textUnderlineOffset: 4 }}>{TEAM_EMAIL}</a> or call <a href={TEAM_PHONE_HREF} style={{ color: "var(--accent)", textUnderlineOffset: 4 }}>{TEAM_PHONE_DISPLAY}</a>.</p>
              <nav aria-label="FAQ topics" style={{ display: "flex", flexWrap: "wrap", gap: "10px 22px" }}>
                {FAQ_GROUPS.map((g) => <a key={g.id} href={`#${g.id}`} className="os-textlink">{g.title}</a>)}
              </nav>
            </div>
            <Photo k="accessFingerprint" offset className="x-phero-photo" priority sizes="(max-width: 960px) 100vw, 46vw" />
          </div>
        </section>

        <section className="x-sec x-tone-graphite">
          <div className="os-wrap x-faq-groups x-faq-boxed">
            {FAQ_GROUPS.map((g) => (
              <div key={g.id} id={g.id} className="x-faq-group" style={{ scrollMarginTop: 100 }}>
                <h2>{g.title}</h2>
                <FaqList items={faqsIn(g.id)} />
              </div>
            ))}
          </div>
          <div className="os-wrap" style={{ marginTop: 56 }}>
            <h2 className="os-h2" style={{ fontSize: "clamp(24px, 2.4vw, 32px)", marginBottom: 20 }}>Still have a question? Ask a person on our team.</h2>
            <ContactOptions />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
