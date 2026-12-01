import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { IMG, type ImgKey } from "../../lib/os/images";
import { GOOGLE_REVIEWS, SHOW_TESTIMONIALS, TESTIMONIALS } from "../../lib/os/proof";

/**
 * Proof blocks for the homepage (2026-12-01): our own work, never public
 * statistics dressed up as proof. Server components.
 */

/** The results band in the template's stat slot: what Simpl has built and runs.
 *  Every number is from app/lib/os/casestudy.ts, where each carries its source. */
export const RESULTS = [
  { value: "17,509", label: "accounts scored, ranked and re-checked for one client's sales team" },
  { value: "55,000+", label: "permits tracked for that team, with sources re-read every hour" },
  { value: "352 of 352", label: "facts on their top 50 accounts matched the live government record" },
] as const;

export function ResultsBand() {
  return (
    <section className="t-results" aria-label="What Simpl has built and runs">
      <div className="os-wrap">
        <ul className="t-results-grid">
          {RESULTS.map((r) => (
            <li key={r.value}>
              <span className="t-results-num">{r.value}</span>
              <span className="t-results-label">{r.label}</span>
            </li>
          ))}
        </ul>
        <p className="t-results-by">
          Built and run for <Link href="/success-stories">Noovis</Link>, a Mid-Atlantic network integrator.
        </p>
      </div>
    </section>
  );
}

/** Tools Simpl really builds on (docs/standards/STACK.md). Official marks from
 *  Simple Icons, labeled plainly; they imply no partnership. */
const TOOLS = [
  { file: "googlecloud", name: "Google Cloud" },
  { file: "vercel", name: "Vercel" },
  { file: "nextdotjs", name: "Next.js" },
  { file: "postgresql", name: "PostgreSQL" },
  { file: "cloudflare", name: "Cloudflare" },
  { file: "resend", name: "Resend" },
  { file: "python", name: "Python" },
] as const;

export function BuiltOn() {
  return (
    <div className="t-built" aria-label="Built on">
      <span className="t-built-label">Built on</span>
      <ul>
        {TOOLS.map((t) => (
          <li key={t.file}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/logos/built/${t.file}.svg`} alt="" width={22} height={22} loading="lazy" />
            <span>{t.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A real product screen in a browser frame. */
export function Screen({ k, url, caption }: { k: ImgKey; url: string; caption: string }) {
  const img = IMG[k];
  return (
    <figure className="t-screen os-reveal">
      <div className="t-screen-bar" aria-hidden="true">
        <span /><span /><span />
        <em>{url}</em>
      </div>
      <Image src={img.src} alt={img.alt} width={img.w} height={img.h} sizes="(max-width: 900px) 100vw, 60vw" loading="lazy" style={{ width: "100%", height: "auto", display: "block" }} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/** Testimonials and Google reviews: render nothing until real ones exist. */
export function Testimonials() {
  const quotes = SHOW_TESTIMONIALS ? TESTIMONIALS : [];
  const google = GOOGLE_REVIEWS.show && GOOGLE_REVIEWS.profileUrl && GOOGLE_REVIEWS.rating && GOOGLE_REVIEWS.count ? GOOGLE_REVIEWS : null;
  if (!quotes.length && !google) return null;
  return (
    <section className="x-sec x-tone-graphite" aria-labelledby="quotes-h">
      <div className="os-wrap">
        <div className="x-head x-head--center os-reveal">
          <h2 id="quotes-h" className="os-h2">What clients <span className="x-hl">say</span>.</h2>
          {google ? (
            <a className="t-google" href={google.profileUrl} target="_blank" rel="noopener noreferrer">
              <Star size={16} aria-hidden="true" /> {google.rating} out of 5 across {google.count} Google reviews (checked {google.checked})
            </a>
          ) : null}
        </div>
        <ul className="t-quotes">
          {quotes.map((q) => (
            <li key={q.name + q.date}>
              <blockquote>&ldquo;{q.text}&rdquo;</blockquote>
              <p><strong>{q.name}</strong>, {q.role}, {q.company}</p>
              {q.sourceUrl ? <a href={q.sourceUrl} target="_blank" rel="noopener noreferrer">Source</a> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
