/**
 * The template's one marquee strip. The words are ours: the work our team
 * runs for a client. It never stops (round 4, 2026-12-07: Matt asked for no
 * pause button on the moving strips); visitors who ask for reduced motion get
 * a still row. The second copy of the words exists only for the loop and is
 * hidden from screen readers.
 */
export default function Marquee({ items }: { items: string[] }) {
  return (
    <div className="x-marquee" role="region" aria-label="What our team runs for you">
      <div className="x-marquee-track">
        {items.map((t) => <span key={t}>{t}</span>)}
        {items.map((t) => <span key={`${t}-copy`} aria-hidden="true">{t}</span>)}
      </div>
    </div>
  );
}
