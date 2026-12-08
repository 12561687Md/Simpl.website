import { TOOLS } from "../../lib/os/tools";

/**
 * The tools we build on, as a slim strip of their own marks in their own colors
 * (round 6: smaller pills, no label)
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
        <img src={`/logos/color/${t.file}.svg`} alt={"wordmark" in t && !copy ? t.name : ""} height={22} width={"wordmark" in t ? 100 : 22} loading="lazy" />
        {"wordmark" in t ? null : <span>{t.name}</span>}
      </li>
    ));
  return (
    <section className="lm" aria-label="Tools our systems are built on">
      <div className="lm-view">
        <ul className="lm-track">{row(false)}{row(true)}</ul>
      </div>
    </section>
  );
}
