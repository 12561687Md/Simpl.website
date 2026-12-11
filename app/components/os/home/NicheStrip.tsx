import { Building2 } from "lucide-react";
import { NICHE_ICONS } from "../Persuade";
import { NICHES } from "../../../lib/os/niches";

/**
 * "Built for companies that sell to commercial buildings" (round 6, Matt
 * 2026-12-07): every trade we serve, as one smooth strip that never jumps and
 * never pauses (round 7: it keeps moving under the pointer too), and lifts
 * each card on hover. Plain text in the server HTML, so search reads every trade. The
 * second copy exists only for the loop and is hidden from screen readers.
 * Reduced motion gets a still row that scrolls sideways.
 */
const ICONS = NICHE_ICONS;

export default function NicheStrip() {
  const row = (copy: boolean) =>
    NICHES.map((n) => {
      const Icon = ICONS[n.term] ?? Building2;
      return (
        <li key={`${n.term}${copy ? "-c" : ""}`} className="ns-card" aria-hidden={copy || undefined}>
          <span className="ns-ic" aria-hidden="true"><Icon size={20} strokeWidth={1.75} /></span>
          {copy ? <span className="ns-name">{n.name}</span> : <h3 className="ns-name">{n.name}</h3>}
          <p>{n.watch}</p>
        </li>
      );
    });
  return (
    <div className="ns-view" role="region" aria-label="Trades we build for">
      <ul className="ns-track">{row(false)}{row(true)}</ul>
    </div>
  );
}
