import { H1_PHRASES, H1_STATIC } from "../../lib/os/site";

/**
 * The homepage H1: one real heading whose last few words rotate.
 *
 *   Simpl: The #1 Automation & Intelligence Platform Businesses Use To
 *   [Grow Sales / Run Efficiently / Scale Cleanly]
 *
 * It replaced the older TextRotator for this heading because that one swapped
 * a single word in and out of the DOM from JavaScript and announced every swap
 * to screen readers (aria-live). This one is plain HTML and CSS:
 *
 *  - CRAWLABLE. The static part is ordinary heading text, and all three phrases
 *    are in the HTML at once. Nothing is injected later.
 *  - SCREEN READERS hear one full sentence, once: the static part, then a
 *    visually hidden "Grow Sales, Run Efficiently and Scale Cleanly." The
 *    rotating copy is aria-hidden and there is no live region.
 *  - NO LAYOUT SHIFT. The three phrases sit in the same grid cell, so the box
 *    is always as wide as the longest one and exactly one line tall.
 *  - REDUCED MOTION shows the first phrase and never moves.
 *  - NO JAVASCRIPT. It works before hydration and if a script fails.
 *
 * The words themselves live in app/lib/os/site.ts (H1_STATIC, H1_PHRASES, and
 * the CLAIM slot).
 */
export default function HeadlineRotator({ className = "" }: { className?: string }) {
  const phrases = H1_PHRASES;
  const spoken = `${phrases.slice(0, -1).join(", ")} and ${phrases[phrases.length - 1]}.`;

  return (
    <h1 className={`os-h1 ${className}`}>
      {H1_STATIC}{" "}
      <span className="os-sr">{spoken}</span>
      <span className="os-rot" aria-hidden="true" style={{ "--n": phrases.length } as React.CSSProperties}>
        {phrases.map((p, i) => (
          <span key={p} style={{ "--i": i } as React.CSSProperties}>{p}</span>
        ))}
      </span>
    </h1>
  );
}
