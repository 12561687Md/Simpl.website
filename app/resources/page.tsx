import type { Metadata } from "next";
import Link from "next/link";
import { OG_IMAGE } from "../lib/og";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Head, JsonLd, Tag } from "../components/os/ui";
import { BRAND, CATEGORY, SITE_URL, breadcrumb } from "../lib/os/site";
import { ARTICLES, COMING } from "../lib/os/articles";
import { BLOG_POSTS } from "../lib/blog";

const DESCRIPTION =
  "Articles for owners of B2B service companies: the public records worth reading, what a state's inspection list really shows, and the fifteen questions that show where a team's week goes.";

export const metadata: Metadata = {
  title: "Resources",
  description: DESCRIPTION,
  openGraph: { images: OG_IMAGE, title: `${BRAND} resources`, description: DESCRIPTION, url: `${SITE_URL}/resources` },
  alternates: { canonical: `${SITE_URL}/resources` },
};

/**
 * The resources hub. /blog redirects here. The older local-business guides keep
 * their /blog/[slug] addresses and stay linked from the bottom of this page, so
 * none of them is orphaned and nothing 404s.
 */
export default function ResourcesPage() {
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "Blog",
              name: `${BRAND} resources`,
              url: `${SITE_URL}/resources`,
              blogPost: ARTICLES.map((a) => ({
                "@type": "BlogPosting",
                headline: a.title,
                url: `${SITE_URL}/resources/${a.slug}`,
                datePublished: a.updated,
                dateModified: a.updated,
              })),
            },
            breadcrumb([{ name: "Resources", path: "/resources" }]),
          ]}
        />

        <section className="os-pagehero os-pagehero--solo">
          <div className="os-wrap">
            <div className="os-pagehero-copy">
              <p className="os-cat">{BRAND}, {CATEGORY}</p>
              <h1 className="os-h1">Worth reading before the first call.</h1>
              <p className="os-lead">Written for owners of B2B service companies. Every number links to the record it came from.</p>
            </div>
          </div>
        </section>

        <section style={{ paddingBottom: "clamp(56px, 7vw, 96px)" }}>
          <div className="os-wrap">
            <div className="os-articles">
              {ARTICLES.map((a) => (
                <Link key={a.slug} href={`/resources/${a.slug}`} className="os-article-card os-reveal">
                  <span className="os-fine">{a.readMinutes} minute read</span>
                  <h2 className="os-h3">{a.title}</h2>
                  <p>{a.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="os-section os-section--soft">
          <div className="os-wrap">
            <Head title="In the works." />
            <div className="os-articles">
              {COMING.map((c) => (
                <div key={c.title} className="os-article-card os-article-card--soon os-reveal">
                  <span><Tag>Not published yet</Tag></span>
                  <h3 className="os-h3">{c.title}</h3>
                  <p>{c.angle}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="os-section os-section--ruled">
          <div className="os-wrap">
            <Head title="Guides for local businesses.">
              Earlier guides on local search, reviews and websites for single-location businesses. They are still here and still accurate.
            </Head>
            <div className="os-oldlist">
              {BLOG_POSTS.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`}>{p.title}</Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
