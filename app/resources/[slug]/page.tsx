import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OG_IMAGE } from "../../lib/og";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { Btn, JsonLd, TextLink } from "../../components/os/ui";
import { BRAND, CTA, SITE_URL, breadcrumb } from "../../lib/os/site";
import { ARTICLES, getArticle } from "../../lib/os/articles";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

// Only the slugs above exist. Anything else is a 404, not an empty page.
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  const url = `${SITE_URL}/resources/${a.slug}`;
  return {
    title: a.title,
    description: a.description,
    openGraph: { type: "article", images: OG_IMAGE, title: a.title, description: a.description, url, modifiedTime: a.updated },
    alternates: { canonical: url },
  };
}

function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

export default async function ArticlePage({ params }: { params: Params }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const url = `${SITE_URL}/resources/${a.slug}`;
  const cta = a.cta === "demo" ? CTA.secondary : CTA.primary;
  const other = a.cta === "demo" ? CTA.primary : CTA.secondary;

  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: a.title,
              description: a.description,
              datePublished: a.updated,
              dateModified: a.updated,
              mainEntityOfPage: url,
              author: { "@type": "Organization", name: BRAND, url: SITE_URL },
              publisher: { "@type": "Organization", name: BRAND, url: SITE_URL },
            },
            breadcrumb([{ name: "Resources", path: "/resources" }, { name: a.title, path: `/resources/${a.slug}` }]),
          ]}
        />

        <article>
          <section className="os-pagehero os-pagehero--solo" style={{ paddingBottom: 28 }}>
            <div className="os-wrap os-wrap--narrow">
              <div className="os-pagehero-copy">
                <nav className="os-crumbs" aria-label="Breadcrumb">
                  <Link href="/resources">Resources</Link>
                  <span aria-hidden="true">/</span>
                  <span>{a.readMinutes} minute read</span>
                </nav>
                <h1 className="os-h1" style={{ fontSize: "clamp(32px, 4.2vw, 52px)" }}>{a.title}</h1>
                <p className="os-lead">{a.description}</p>
                <p className="os-fine">Updated {formatDate(a.updated)}</p>
              </div>
            </div>
          </section>

          <section style={{ paddingBottom: "clamp(56px, 7vw, 96px)" }}>
            <div className="os-wrap os-wrap--narrow">
              <div className="os-prose">
                <ul className="os-keyfacts" aria-label="Key facts" style={{ listStyle: "none", paddingLeft: 24 }}>
                  {a.keyFacts.map((k) => <li key={k}>{k}</li>)}
                </ul>

                {a.blocks.map((b, i) => (
                  <div key={i} style={{ display: "grid", gap: 18 }}>
                    {b.heading ? <h2>{b.heading}</h2> : null}
                    {b.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                    {b.list ? (
                      b.ordered ? <ol>{b.list.map((x) => <li key={x}>{x}</li>)}</ol> : <ul>{b.list.map((x) => <li key={x}>{x}</li>)}</ul>
                    ) : null}
                  </div>
                ))}

                {a.sources.length ? (
                  <div style={{ display: "grid", gap: 12, marginTop: 12, paddingTop: 24, borderTop: "1px solid var(--rule)" }}>
                    <h2 style={{ fontSize: 20, marginTop: 0 }}>Sources</h2>
                    <ul className="os-sources" style={{ listStyle: "none", paddingLeft: 0 }}>
                      {a.sources.map((s) => (
                        <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className="os-cta-row" style={{ marginTop: 20, paddingTop: 28, borderTop: "1px solid var(--rule)" }}>
                  <Btn href={cta.href}>{cta.label}</Btn>
                  <TextLink href={other.href}>{other.label}</TextLink>
                </div>
              </div>
            </div>
          </section>
        </article>
      </main>
      <Footer showLeadForm={false} />
    </div>
  );
}
