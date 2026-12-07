import { TOOLS } from "../../lib/os/tools";

/**
 * The tools we build on, as a strip of their own marks in their own colors
 * that never stops (round 4, 2026-12-07: sits right under the hero, no pause
 * button; each logo lifts and glows on hover). Official SVGs: Simple Icons for
 * most, the published multicolor marks for Google Ads and HighLevel. They show
 * what our systems run on and imply no partnership. Reduced-motion users get a
 * still, scrollable row. The second copy exists only for the loop and is
 * hidden from screen readers.
 */

export default function LogoMarquee() {
  const row = (copy: boolean) =>
    TOOLS.map((t) => (
      <li key={`${t.file}${copy ? "-c" : ""}`} className={"wordmark" in t ? "lm-wm" : undefined} aria-hidden={copy || undefined}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/logos/color/${t.file}.svg`} alt={"wordmark" in t && !copy ? t.name : ""} height={30} width={"wordmark" in t ? 136 : 30} loading="lazy" />
        {"wordmark" in t ? null : <span>{t.name}</span>}
      </li>
    ));
  return (
    <section className="lm" aria-labelledby="lm-h">
      <div className="os-wrap lm-head">
        <h2 id="lm-h" className="lm-label">Built on tools you already trust</h2>
      </div>
      <div className="lm-view">
        <ul className="lm-track">{row(false)}{row(true)}</ul>
      </div>
    </section>
  );
}
