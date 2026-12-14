import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { JsonLd } from "../components/os/ui";
import { Crumbs } from "../components/os/x";
import { BRAND, ORG_REF, SITE_URL, breadcrumb, webPageLd } from "../lib/os/site";
import { BLOG_POSTS } from "../lib/blog";
import { ARTICLES, articleMeta } from "../lib/os/articles";
import { IMG } from "../lib/os/images";
import "../blog.css";

const PATH = "/blog";
const TITLE = "Simpl Blog: Selling to Buildings and Running Lean";
const DESCRIPTION =
  "Every Simpl article in one place: finding buildings about to buy, timing the call, follow-up that runs itself, and winning more work online.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, images: [{ url: `${SITE_URL}${IMG.heroFacade.src}`, width: IMG.heroFacade.w, height: IMG.heroFacade.h, alt: IMG.heroFacade.alt }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  alternates: { canonical: `${SITE_URL}${PATH}` },
};

type Card = { href: string; title: string; description: string; image: string; alt: string; w: number; h: number; date: string; tag: string; minutes: number };

/** Every live post, newest first: the building-services articles and the guides. */
function allCards(): Card[] {
  const articles: Card[] = ARTICLES.map((a) => {
    const img = IMG[articleMeta(a.slug).image];
    return { href: `/resources/${a.slug}`, title: a.title, description: a.description, image: img.src, alt: img.alt, w: img.w, h: img.h, date: a.updated, tag: articleMeta(a.slug).offer === "growth" ? "Sales" : "Operations", minutes: a.readMinutes };
  });
  const posts: Card[] = BLOG_POSTS.map((p) => ({ href: `/blog/${p.slug}`, title: p.title, description: p.description, image: p.image, alt: p.imageAlt, w: 1600, h: 900, date: p.updated, tag: p.category, minutes: p.readMinutes }));
  return [...articles, ...posts].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

/* Round 8 (playbook D2, A4): one link per trade into its own page.
   12-14: the trade source guides were pulled (Matt: never say how we get our
   information), so each trade now starts at what we deliver for it. */
const TRADE_STARTS = [
  { href: "/industries/elevator", label: "Elevator" },
  { href: "/resources/nfpa-72-nfpa-25-inspection-cycles-fire-contractors", label: "Fire and life safety" },
  { href: "/resources/copper-pots-line-retirement-sales-reason", label: "Alarm and network lines" },
  { href: "/resources/property-owner-portfolios-account-expansion", label: "Account expansion" },
  { href: "/resources/service-contract-renewal-calendar", label: "Service renewals" },
] as const;

const fmt = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export default function BlogIndex() {
  const cards = allCards();
  const crumbs = [{ name: "Blog", path: PATH }];
  const [lead, ...rest] = cards;
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd
          data={[
            webPageLd(PATH, TITLE, DESCRIPTION, "CollectionPage"),
            {
              "@context": "https://schema.org",
              "@type": "Blog",
              "@id": `${SITE_URL}${PATH}#blog`,
              name: `${BRAND} blog`,
              url: `${SITE_URL}${PATH}`,
              description: DESCRIPTION,
              publisher: ORG_REF,
              blogPost: cards.map((c) => ({ "@type": "BlogPosting", headline: c.title, url: `${SITE_URL}${c.href}`, image: `${SITE_URL}${c.image}`, datePublished: c.date, dateModified: c.date, author: ORG_REF })),
            },
            {
              "@context": "https://schema.org",
              "@type": "ItemList",
              name: `${BRAND} blog posts`,
              numberOfItems: cards.length,
              itemListElement: cards.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}${c.href}`, name: c.title })),
            },
            breadcrumb(crumbs),
          ]}
        />

        <section className="x-phero x-panel b-hero">
          <div className="os-wrap">
            <div className="x-phero-copy" style={{ maxWidth: 860 }}>
              <Crumbs items={crumbs} />
              <span className="x-pill">Blog</span>
              <h1 className="os-h1">The {BRAND} blog: <span className="x-hl">win more work and run leaner</span>.</h1>
              <p className="x-lede">{cards.length} plain articles from our team on finding buildings about to buy, follow-up that runs itself, and getting found online.</p>
              <nav className="b-trades" aria-label="Start with your trade">
                <span className="b-trades-h">Start with your trade</span>
                <ul>
                  {TRADE_STARTS.map((t) => <li key={t.href}><Link href={t.href}>{t.label}</Link></li>)}
                </ul>
              </nav>
            </div>
          </div>
        </section>

        <section className="x-sec--tight x-tone-ink b-list" aria-label="All articles">
          <div className="os-wrap">
            <Link href={lead.href} className="b-lead">
              <div className="b-lead-photo"><Image src={lead.image} alt={lead.alt} width={lead.w} height={lead.h} sizes="(max-width: 900px) 100vw, 55vw" priority /></div>
              <div className="b-lead-body">
                <span className="b-meta"><span className="b-tag">{lead.tag}</span>{fmt(lead.date)} · {lead.minutes} min read</span>
                <h2>{lead.title}</h2>
                <p>{lead.description}</p>
                <span className="b-go">Read the article</span>
              </div>
            </Link>

            <ul className="b-grid">
              {rest.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="b-card">
                    <div className="b-card-photo"><Image src={c.image} alt={c.alt} width={c.w} height={c.h} sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 380px" loading="lazy" /></div>
                    <div className="b-card-body">
                      <span className="b-meta"><span className="b-tag">{c.tag}</span>{fmt(c.date)}</span>
                      <h3>{c.title}</h3>
                      <p>{c.description}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
