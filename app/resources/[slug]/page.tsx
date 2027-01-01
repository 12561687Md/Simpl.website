import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { JsonLd } from "../../components/os/ui";
import { Crumbs, Photo, ReportCtas } from "../../components/os/x";
import { RelatedArticles } from "../../components/os/Related";
import { CTA, OFFERS, ORG_REF, SITE_URL, breadcrumb } from "../../lib/os/site";
import { ARTICLES, articleMeta, getArticle } from "../../lib/os/articles";
import { articleExtra } from "../../lib/os/article-refs";
import { IMG, imgUrl } from "../../lib/os/images";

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
  const m = articleMeta(a.slug);
  return {
    // Long titles drop the brand suffix so the whole title fits in a result.
    title: { absolute: a.title.length > 58 ? a.title : `${a.title} | Simpl` },
    description: a.description,
    openGraph: { type: "article", title: a.title, description: a.description, url, modifiedTime: a.updated, images: [{ url: imgUrl(m.image), width: IMG[m.image].w, height: IMG[m.image].h, alt: IMG[m.image].alt }] },
    twitter: { card: "summary_large_image", title: a.title, description: a.description, images: [imgUrl(m.image)] },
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
  const m = articleMeta(a.slug);
  const offer = OFFERS[m.offer];
  const ex = articleExtra(a.slug);
  const crumbs = [{ name: "Blog", path: "/blog" }, { name: a.title, path: `/resources/${a.slug}` }];

  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "Article",
              "@id": `${url}#article`,
              headline: a.title,
              description: a.description,
              image: [imgUrl(m.image)],
              datePublished: a.updated,
              dateModified: a.updated,
              mainEntityOfPage: url,
              author: ORG_REF,
              publisher: ORG_REF,
              isPartOf: { "@id": `${SITE_URL}/blog#blog` },
              articleSection: offer.name,
              about: { "@id": `${SITE_URL}${offer.href}#service` },
              inLanguage: "en-US",
              wordCount: a.blocks.flatMap((b) => [b.heading ?? "", ...(b.paragraphs ?? []), ...(b.list ?? [])]).join(" ").split(/\s+/).length,
              ...([...a.sources, ...(ex.refs ?? [])].length ? { citation: [...a.sources, ...(ex.refs ?? [])].map((s) => ({ "@type": "CreativeWork", name: s.label, url: s.href })) } : {}),
            },
            breadcrumb(crumbs),
            ...(a.faq?.length
              ? [{
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  "@id": `${url}#faq`,
                  mainEntity: a.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
                }]
              : []),
          ]}
        />

        <article>
          <section className="x-phero x-panel" style={{ paddingBottom: 40 }}>
            <div className="os-wrap os-wrap--narrow">
              <div className="x-phero-copy">
                <Crumbs items={crumbs} />
                <h1 className="os-h1">{a.title}</h1>
                <p className="x-lede">{a.description}</p>
                <p className="os-fine">Updated {formatDate(a.updated)}. {a.readMinutes} minute read. Written by the {`Simpl`} team.</p>
              </div>
            </div>
            <div className="os-wrap" style={{ maxWidth: 1060, marginTop: 32 }}>
              <Photo k={m.image} priority className="x-row-photo" sizes="(max-width: 1060px) 100vw, 1060px" />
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
                    {b.list ? (b.ordered ? <ol>{b.list.map((x) => <li key={x}>{x}</li>)}</ol> : <ul>{b.list.map((x) => <li key={x}>{x}</li>)}</ul>) : null}
                  </div>
                ))}

                {a.faq?.length ? (
                  <div style={{ display: "grid", gap: 18 }}>
                    <h2>Common questions</h2>
                    {a.faq.map((f) => (
                      <div key={f.q} style={{ display: "grid", gap: 6 }}>
                        <h3 style={{ fontSize: "var(--fs-1)", fontWeight: 600, lineHeight: 1.35 }}>{f.q}</h3>
                        <p>{f.a}</p>
                      </div>
                    ))}
                  </div>
                ) : null}

                <div className="x-answer" style={{ gridTemplateColumns: "1fr" }}>
                  <h2 style={{ marginTop: 0 }}>Where {offer.name} fits</h2>
                  <p>
                    {m.offer === "growth"
                      ? "Simpl Growth finds the buildings in your trade and territory with a dated reason to buy and puts them on one short list for your team every morning."
                      : "Simpl Operations takes the repeat work this article describes off your team, one workflow at a time, inside the tools you already use."}{" "}
                    <Link href={offer.href}>See {offer.name}</Link>
                    {ex.industry ? <>, see <Link href={ex.industry.href}>{ex.industry.label}</Link></> : null}
                    , or read <Link href="/success-stories/network-integrator">our success story</Link>.
                  </p>
                </div>

                {ex.refs?.length ? (
                  <div style={{ display: "grid", gap: 12 }}>
                    <h2>References</h2>
                    <ul>
                      {ex.refs.map((r) => <li key={r.href}><a href={r.href} target="_blank" rel="noopener">{r.label}</a></li>)}
                    </ul>
                  </div>
                ) : null}


                <div style={{ marginTop: 20, paddingTop: 28, borderTop: "1px solid var(--rule)" }}>
                  <ReportCtas secondary={a.cta === "audit" ? CTA.audit : CTA.howItWorks} />
                </div>
              </div>
            </div>
          </section>

          <section className="x-sec x-tone-graphite">
            <div className="os-wrap">
              <RelatedArticles heading="Keep reading" slugs={m.related} />
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
