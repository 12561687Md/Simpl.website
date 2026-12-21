import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaqList } from "../components/os/Sections";
import { JsonLd } from "../components/os/ui";
import { BgPhoto, Crumbs, Photo } from "../components/os/x";
import { ContactOptions } from "../components/os/Persuade";
import "../offer.css";
import { BRAND, SITE_URL, TEAM_EMAIL, TEAM_PHONE_DISPLAY, TEAM_PHONE_HREF, breadcrumb, webPageLd } from "../lib/os/site";
import { FAQS, FAQ_GROUPS, faqLd, faqsIn } from "../lib/os/faq";
import { imgUrl } from "../lib/os/images";

const PATH = "/faq";
const TITLE = "FAQ: How Commercial Service Companies Find and Win Work | Simpl";
const DESCRIPTION =
  "Straight answers on how commercial building services companies find work before the bid, use buying signals, sell to property managers and automate operations, plus how Simpl works, costs and keeps data safe.";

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

        <section className="x-hero x-hero--page">
          <div className="x-hero-media"><BgPhoto k="accessFingerprint" priority /></div>
          <div className="os-wrap x-hero-in" style={{ paddingTop: "calc(var(--os-header-h) + 48px)" }}>
            <Crumbs items={crumbs} />
              <h1 className="os-h1">{BRAND} FAQ: <span className="x-hl">straight answers</span> before the first call.</h1>
              <h2 className="x-lede x-hero-sub">{FAQS.length} questions owners and sales leads ask about finding and winning commercial work, and about us, answered in the first sentence, grouped by topic. Still stuck? Email <a href={`mailto:${TEAM_EMAIL}`} style={{ color: "var(--accent)", textUnderlineOffset: 4 }}>{TEAM_EMAIL}</a> or call <a href={TEAM_PHONE_HREF} style={{ color: "var(--accent)", textUnderlineOffset: 4 }}>{TEAM_PHONE_DISPLAY}</a>.</h2>
              <nav aria-label="FAQ topics" style={{ display: "flex", flexWrap: "wrap", gap: "10px 22px" }}>
                {FAQ_GROUPS.map((g) => <a key={g.id} href={`#${g.id}`} className="os-textlink">{g.title}</a>)}
              </nav>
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
            <h2 className="os-h2" style={{ fontSize: "var(--fs-2)", marginBottom: 20 }}>Still have a question? Ask a person on our team.</h2>
            <ContactOptions />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
