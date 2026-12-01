import type { Metadata } from "next";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { JsonLd, Tag } from "../components/os/ui";
import { BgPhoto, Crumbs } from "../components/os/x";
import { RelatedArticles } from "../components/os/Related";
import { BRAND, ORG_REF, SITE_URL, breadcrumb } from "../lib/os/site";
import { ARTICLES, COMING, articleMeta } from "../lib/os/articles";
import { BLOG_POSTS } from "../lib/blog";
import { imgUrl } from "../lib/os/images";

const PATH = "/resources";
const TITLE = "Simpl Blog: Public Records and Sales for Building Services";
const DESCRIPTION =
  "Articles for owners of building-service companies: the public records that show a building is about to buy, state inspection lists, and where a team's week goes.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, images: [{ url: imgUrl("recordsFileCabinet"), width: 1600, height: 1065, alt: "An open filing cabinet drawer" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [imgUrl("recordsFileCabinet")] },
  alternates: { canonical: `${SITE_URL}${PATH}` },
};

/**
 * The resources hub (the header calls it Blog). /blog redirects here. The older
 * local-business guides keep their /blog/[slug] addresses and stay linked at the
 * bottom, so none is orphaned and nothing 404s.
 */
export default function ResourcesPage() {
  const crumbs = [{ name: "Blog", path: PATH }];
  const [lead, ...rest] = ARTICLES;
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "Blog",
              "@id": `${SITE_URL}${PATH}#blog`,
              name: `${BRAND} blog`,
              url: `${SITE_URL}${PATH}`,
              description: DESCRIPTION,
              publisher: ORG_REF,
              blogPost: ARTICLES.map((a) => ({
                "@type": "BlogPosting",
                headline: a.title,
                url: `${SITE_URL}/resources/${a.slug}`,
                image: imgUrl(articleMeta(a.slug).image),
                datePublished: a.updated,
                dateModified: a.updated,
                author: ORG_REF,
              })),
            },
            breadcrumb(crumbs),
          ]}
        />

        <section className="x-phero x-panel" style={{ paddingBottom: 40 }}>
          <div className="os-wrap">
            <div className="x-phero-copy" style={{ maxWidth: 860 }}>
              <Crumbs items={crumbs} />
              <span className="x-pill">Blog</span>
              <h1 className="os-h1">The {BRAND} blog: public records, sales and the busywork, <span className="x-hl">for building-service owners</span>.</h1>
              <p className="x-lede">Every number links to the record it came from. Every article says what a record does not show, too.</p>
            </div>
          </div>
        </section>

        <section className="x-sec--tight x-tone-ink" style={{ paddingTop: 0 }}>
          <div className="os-wrap">
            <Link href={`/resources/${lead.slug}`} className="x-band" style={{ marginTop: 0 }}>
              <div className="x-band-copy">
                <span className="x-card-meta">{lead.readMinutes} minute read</span>
                <h2 className="os-h2" style={{ fontSize: "clamp(26px, 2.8vw, 38px)" }}>{lead.title}</h2>
                <p>{lead.description}</p>
                <span className="os-textlink" style={{ textDecoration: "none" }}>Read the article</span>
              </div>
              <div className="x-band-photo" style={{ minHeight: 320 }}><BgPhoto k={articleMeta(lead.slug).image} sizes="(max-width: 860px) 100vw, 45vw" /></div>
            </Link>
            <div style={{ marginTop: 40 }}>
              <RelatedArticles heading="More articles" slugs={rest.map((a) => a.slug)} three />
            </div>
          </div>
        </section>

        <section className="x-sec x-tone-graphite" aria-labelledby="soon-h">
          <div className="os-wrap">
            <div className="x-head"><h2 id="soon-h" className="os-h2">In the works: <span className="x-hl">four articles</span> we are writing next.</h2></div>
            <ul className="x-pairs">
              {COMING.map((c) => (
                <li key={c.title}>
                  <span><Tag>Not published yet</Tag></span>
                  <h3>{c.title}</h3>
                  <p>{c.angle}</p>
                </li>
              ))}
            </ul>
            <p className="os-fine" style={{ marginTop: 24 }}>Want to see it running instead? <Link href="/success-stories" style={{ color: "var(--accent)" }}>Read the Noovis story</Link>.</p>
          </div>
        </section>

        <section className="x-sec x-tone-ink" aria-labelledby="old-h">
          <div className="os-wrap">
            <div className="x-head">
              <h2 id="old-h" className="os-h3">Earlier guides for local businesses.</h2>
              <p className="os-fine">Guides on local search, reviews and websites for single-location businesses. They are still here and still accurate.</p>
            </div>
            <div className="os-oldlist">
              {BLOG_POSTS.map((p) => <Link key={p.slug} href={`/blog/${p.slug}`}>{p.title}</Link>)}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
