import Link from "next/link";
import { BgPhoto } from "./x";
import { ARTICLES, articleMeta } from "../../lib/os/articles";

/** Article cards with photos. Used at the foot of offer pages and articles,
 *  so every article is linked from the pages it supports (no orphans). */
export function RelatedArticles({ slugs, heading = "Read next", three = false }: { slugs: string[]; heading?: string; three?: boolean }) {
  const list = slugs.map((s) => ARTICLES.find((a) => a.slug === s)).filter((a): a is (typeof ARTICLES)[number] => !!a);
  if (!list.length) return null;
  return (
    <div>
      <h2 className="os-h3" style={{ marginBottom: 22 }}>{heading}</h2>
      <div className={`x-cards${three ? " x-cards--three" : ""}`}>
        {list.map((a) => (
          <Link key={a.slug} href={`/resources/${a.slug}`} className="x-card">
            <div className="x-card-photo"><BgPhoto k={articleMeta(a.slug).image} sizes="(max-width: 680px) 100vw, 40vw" /></div>
            <div className="x-card-body">
              <span className="x-card-meta">{a.readMinutes} minute read</span>
              <h3>{a.title}</h3>
              <p>{a.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
