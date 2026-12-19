import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IMG } from "../../lib/os/images";
import { MODULES, moduleHref } from "../../lib/os/modules";
import { BEST_SELLERS, TIER, VALUE } from "../../lib/os/bestsellers";
import "../../bestsellers.css";

/** The best-sellers band. Sits above the contact form at the end of every page. */
export default function BestSellers({ exclude }: { exclude?: string }) {
  const mods = BEST_SELLERS.filter((s) => s !== exclude)
    .map((s) => MODULES.find((m) => m.slug === s))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));
  if (!mods.length) return null;
  return (
    <section className="os bs" aria-labelledby="bs-h">
      <div className="os-wrap">
        <div className="bs-head">
          <h2 id="bs-h" className="os-h2">Pick where to <span className="x-hl">start</span>.</h2>
          <p>Our three best sellers, from the quickest win to the full system. See everything that comes with each.</p>
        </div>
        <ul className={`bs-grid bs-grid--${mods.length}`}>
          {mods.map((m) => {
            const img = IMG[m.k];
            const v = VALUE[m.slug as keyof typeof VALUE];
            const t = TIER[m.slug as keyof typeof TIER];
            return (
              <li key={m.slug}>
                <Link href={moduleHref(m)} className={`bs-card${t.pick ? " bs-card--pick" : ""}`}>
                  {t.pick ? <span className="bs-pick">Most popular</span> : null}
                  <span className="bs-photo">
                    <Image src={img.src} alt="" width={img.w} height={img.h} sizes="(max-width: 900px) 100vw, 33vw" />
                    <span className="bs-tag">{t.tier}</span>
                  </span>
                  <span className="bs-body">
                    <span className="bs-name">{m.name}</span>
                    <span className="bs-promise">{t.line}</span>
                    <span className="bs-list">
                      {v.items.slice(0, 3).map((it) => <span key={it.title}>{it.title}</span>)}
                    </span>
                    <span className={t.pick ? "bs-go bs-go--btn" : "bs-go"}>See everything you get <ArrowRight size={15} aria-hidden="true" /></span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** The "everything you get" stack on a best-seller page. */
export function ValueStackSection({ slug, cta }: { slug: string; cta: { href: string; label: string } }) {
  const v = VALUE[slug as keyof typeof VALUE];
  if (!v) return null;
  const shot = v.shot ? IMG[v.shot] : null;
  return (
    <section className="o-sec o-sec--deep vb" aria-labelledby="vb-h">
      <div className="os-wrap">
        <div className="o-head">
          <h2 id="vb-h" className="os-h2">{v.head} <span className="x-hl">{v.hl}</span>.</h2>
          <p>{v.lede}</p>
        </div>
        {v.stats ? (
          <ul className="vb-stats">
            {v.stats.map((s) => (
              <li key={s.label}><strong>{s.n}</strong><span>{s.label}</span></li>
            ))}
          </ul>
        ) : null}
        <div className={`vb-grid${shot ? "" : " vb-grid--full"}`}>
          <ol className="vb-items">
            {v.items.map((it) => (
              <li key={it.title}>
                <span className="vb-check" aria-hidden="true" />
                <span><strong>{it.title}</strong><span>{it.text}</span></span>
              </li>
            ))}
          </ol>
          {shot ? (
            <figure className="vb-shot">
              <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} sizes="(max-width: 900px) 100vw, 46vw" />
            </figure>
          ) : null}
        </div>
        <div className="vb-cta">
          <Link href={cta.href} className="os-btn">{cta.label} <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
