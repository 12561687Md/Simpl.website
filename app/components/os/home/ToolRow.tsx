import { TOOLS } from "../../../lib/os/tools";

/**
 * Round 7 (Matt, 2026-12-07): one marquee only. The tool logos left their own
 * strip under the hero and sit here as a single still row under the trades
 * strip. Official marks in their own colors; they show what our systems run
 * on and imply no partnership.
 */
export default function ToolRow() {
  return (
    <div className="tr os-wrap">
      <p className="tr-label">Built on the tools you already trust</p>
      <ul className="tr-list" aria-label="Tools our systems are built on">
        {TOOLS.map((t) => (
          <li key={t.file} className={"wordmark" in t ? "tr-wm" : undefined}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/logos/color/${t.file}.svg`} alt={"wordmark" in t ? t.name : ""} height={24} width={"wordmark" in t ? 92 : 24} loading="lazy" />
            {"wordmark" in t ? null : <span>{t.name}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
