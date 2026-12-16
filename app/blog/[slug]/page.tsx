import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../../components/Header";
import FormRail from "../../components/os/FormRail";
import Footer from "../../components/Footer";
import { BLOG_POSTS, getPost } from "../../lib/blog";
import { RichText } from "../RichText";
import { Btn } from "../../components/os/ui";
import { CONSULT, CTA, OFFERS } from "../../lib/os/site";
import { blogFit } from "../../lib/blog-fit";

const mono = { fontFamily: "var(--font-jetbrains-mono), ui-monospace, monospace" };

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Not found | Simpl" };
  return {
    title: { absolute: `${post.metaTitle} | Simpl` },
    description: post.description,
    alternates: { canonical: `https://www.simpl.pro/blog/${post.slug}` },
    openGraph: {
      title: post.metaTitle,
      description: post.description,
      type: "article",
      images: [`https://www.simpl.pro${post.image}`],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `https://www.simpl.pro/blog/${post.slug}`;

  // Cluster interlinking: other posts in the same category, then fill from the
  // rest so there are always sibling links for crawlers to follow.
  const fit = blogFit(post.slug);
  const offer = OFFERS[fit.offer];
  const related = [
    ...BLOG_POSTS.filter((p) => p.slug !== post.slug && p.category === post.category),
    ...BLOG_POSTS.filter((p) => p.slug !== post.slug && p.category !== post.category),
  ].slice(0, 3);

  return (
    <div>
      <Header />
      <main>
        {/* BlogPosting + FAQPage + Breadcrumb. FAQPage is the AEO payload that
            gets this post quoted by answer engines. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "BlogPosting",
                "@id": `${url}#article`,
                headline: post.title,
                description: post.description,
                image: `https://www.simpl.pro${post.image}`,
                datePublished: post.updated,
                dateModified: post.updated,
                mainEntityOfPage: url,
                author: { "@id": "https://www.simpl.pro/#organization" },
                publisher: { "@id": "https://www.simpl.pro/#organization" },
                isPartOf: { "@id": "https://www.simpl.pro/blog#blog" },
                articleSection: post.category,
                inLanguage: "en-US",
                about: { "@id": `https://www.simpl.pro${offer.href}#service` },
                ...(fit.refs?.length ? { citation: fit.refs.map((r) => ({ "@type": "CreativeWork", name: r.label, url: r.href })) } : {}),
                wordCount: [post.intro, ...post.sections.flatMap((s) => s.paragraphs)].join(" ").split(/\s+/).length,
              },
              {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: post.faqs.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: { "@type": "Answer", text: f.a },
                })),
              },
              {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: "https://www.simpl.pro" },
                  { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.simpl.pro/blog" },
                  { "@type": "ListItem", position: 3, name: post.metaTitle, item: url },
                ],
              },
            ]),
          }}
        />

        <div className="blog-layout" style={{ maxWidth: 1240, margin: "0 auto", padding: "112px 32px 40px", display: "grid", gridTemplateColumns: "minmax(0, 1fr) 340px", gap: 48, alignItems: "start" }}>
        <article style={{ maxWidth: 760, margin: 0, padding: 0, minWidth: 0 }}>
          <div style={{ ...mono, fontSize: "var(--fs-1)", marginBottom: 22 }}>
            <Link href="/blog" style={{ color: "var(--muted)", textDecoration: "none" }}>
              ← All articles
            </Link>
          </div>
          <h1 style={{ margin: 0, fontSize: "var(--fs-2)", lineHeight: 1.1, letterSpacing: "-0.03em", fontWeight: 600 }}>
            {post.title}
          </h1>
          <p style={{ margin: "14px 0 0", fontSize: "var(--fs-1)", color: "var(--muted)" }}>
            {post.category} · {post.readMinutes} min read · Updated {new Date(post.updated).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          </p>
          <p style={{ margin: "22px 0 0", fontSize: "var(--fs-1)", lineHeight: 1.65, color: "var(--muted)" }}>{post.intro}</p>

          {/* Hero image */}
          <figure style={{ margin: "32px 0 0" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.image} alt={post.imageAlt} style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: 12, display: "block" }} />
          </figure>

          {/* Key takeaways box (answer-first, LLM-extractable) */}
          <aside style={{ marginTop: 36, padding: "24px 26px", borderRadius: 12, border: "1px solid var(--accent-line)", background: "var(--accent-soft)" }}>
            <div className="mono" style={{ fontSize: "var(--fs-1)", letterSpacing: 0, textTransform: "none", color: "var(--accent)", marginBottom: 14 }}>
              Key takeaways
            </div>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 12 }}>
              {post.keyTakeaways.map((t, i) => (
                <li key={i} style={{ display: "grid", gridTemplateColumns: "20px 1fr", gap: 10, alignItems: "start", fontSize: "var(--fs-1)", lineHeight: 1.55 }}>
                  <span aria-hidden="true" style={{ color: "var(--accent)", fontWeight: 700 }}>→</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </aside>

          {post.sections.map((s, si) => (
            <section key={s.heading} style={{ marginTop: 44 }}>
              <h2 style={{ margin: "0 0 16px", fontSize: "var(--fs-1)", fontWeight: 600, letterSpacing: "-0.015em", lineHeight: 1.25 }}>
                {s.heading}
              </h2>
              {s.paragraphs.map((p, i) => (
                <p key={i} style={{ margin: "0 0 16px", fontSize: "var(--fs-1)", lineHeight: 1.7 }}>
                  <RichText text={p} />
                </p>
              ))}

              {/* Mid-post contextual CTA, once, after the second section. */}
              {si === 1 && (
                <div style={{ margin: "8px 0 4px", padding: "20px 22px", borderRadius: 10, border: "1px solid var(--rule-strong)", background: "var(--bg-soft)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
                  <span style={{ fontSize: "var(--fs-1)", lineHeight: 1.5, maxWidth: 420 }}>
                    Want to know where your own week goes? Our free efficiency audit is six questions, then a one-page plan.
                  </span>
                  <Link href={CTA.audit.href} className="cta-primary" style={{ color: "var(--accent-ink)", textDecoration: "none", padding: "11px 20px", fontSize: "var(--fs-1)", fontWeight: 600, borderRadius: 999, whiteSpace: "nowrap" }}>
                    Get my free audit →
                  </Link>
                </div>
              )}
            </section>
          ))}

          {/* FAQ, rendered to match the FAQPage schema above. */}
          <section style={{ marginTop: 56 }}>
            <h2 style={{ margin: "0 0 24px", fontSize: "var(--fs-1)", fontWeight: 600, letterSpacing: "-0.015em" }}>
              Frequently asked
            </h2>
            <div style={{ borderTop: "1px solid var(--rule)" }}>
              {post.faqs.map((f) => (
                <div key={f.q} style={{ padding: "22px 0", borderBottom: "1px solid var(--rule)" }}>
                  <h3 style={{ margin: "0 0 8px", fontSize: "var(--fs-1)", fontWeight: 600, lineHeight: 1.3 }}>{f.q}</h3>
                  <p style={{ margin: 0, fontSize: "var(--fs-1)", lineHeight: 1.65, color: "var(--muted)" }}>{f.a}</p>
                </div>
              ))}
            </div>
          </section>


          {/* Where this fits: the service page this post supports, a story and a
              deeper read (internal links), then official references (external
              links to standards and reference pages only). lib/blog-fit.ts. */}
          <section style={{ marginTop: 56 }} aria-labelledby="fit-h">
            <h2 id="fit-h" style={{ margin: "0 0 12px", fontSize: "var(--fs-1)", fontWeight: 600, letterSpacing: "-0.015em" }}>
              Where {offer.name} fits
            </h2>
            <p style={{ margin: 0, fontSize: "var(--fs-1)", lineHeight: 1.7 }}>
              {fit.line}{" "}
              <Link href={offer.href}>See {offer.name}</Link>
              {fit.story ? <>, read <Link href={fit.story.href}>{fit.story.label}</Link></> : null}
              {fit.read ? <>, or go deeper with <Link href={fit.read.href}>{fit.read.label}</Link></> : null}.
            </p>
            {fit.refs?.length ? (
              <>
                <h3 style={{ margin: "28px 0 10px", fontSize: "var(--fs-1)", fontWeight: 600 }}>References</h3>
                <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 8, fontSize: "var(--fs-1)", lineHeight: 1.55, color: "var(--muted)" }}>
                  {fit.refs.map((r) => (
                    <li key={r.href}><a href={r.href} target="_blank" rel="noopener">{r.label}</a></li>
                  ))}
                </ul>
              </>
            ) : null}
          </section>

          {/* Conversion CTA */}
          <section style={{ marginTop: 56, padding: "32px 30px", borderRadius: 16, border: "1px solid var(--accent-line)", background: "linear-gradient(180deg, var(--bg-soft), var(--bg))" }}>
            <h2 style={{ margin: "0 0 10px", fontSize: "var(--fs-1)", fontWeight: 600, letterSpacing: "-0.02em" }}>
              Want our team to look at your market?
            </h2>
            <p style={{ margin: "0 0 20px", fontSize: "var(--fs-1)", lineHeight: 1.6, color: "var(--muted)", maxWidth: 520 }}>
              {CONSULT.under}
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Btn href={CONSULT.href}>{CONSULT.label}</Btn>
              <Btn href={offer.href} variant="ghost" arrow={false}>{`See ${offer.name}`}</Btn>
            </div>
          </section>

          {/* Related posts, cluster interlinking */}
          {related.length > 0 && (
            <section style={{ marginTop: 64 }}>
              <div className="mono" style={{ fontSize: "var(--fs-1)", letterSpacing: 0, textTransform: "none", color: "var(--muted)", marginBottom: 20 }}>
                Keep reading
              </div>
              <div style={{ display: "grid", gap: 14 }}>
                {related.map((r) => (
                  <Link key={r.slug} href={`/blog/${r.slug}`} style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px", borderRadius: 12, border: "1px solid var(--rule)", textDecoration: "none", color: "inherit" }} className="blog-related">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={r.image} alt={r.imageAlt} loading="lazy" style={{ width: 92, height: 62, objectFit: "cover", borderRadius: 8, flexShrink: 0 }} />
                    <span>
                      <span style={{ display: "block", fontSize: "var(--fs-1)", fontWeight: 600, lineHeight: 1.3, letterSpacing: "-0.01em" }}>{r.title}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>

        {/* The lead form rides the scroll on the right (Matt, 2026-12-16).
            Hidden under 1100px; the form above the footer covers phones. */}
        <FormRail idPrefix="bl" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
