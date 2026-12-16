"use client";

import { useState } from "react";
import { Bell, CheckCircle2, Sun } from "lucide-react";

/**
 * The things to do on a module page (12-16). No timers, no loops: everything
 * moves only when the visitor clicks, taps or presses a key. Transitions are
 * CSS and switch off under prefers-reduced-motion (module.css).
 */

/** "Today" next to "With Simpl" (Matt 12-16): a plain side-by-side chart, every row an X on the left and a check on
 *  the right. Nothing to click. */
export function BeforeAfter({ before, after }: { before: { title: string; text: string }[]; after: { title: string; text: string }[] }) {
  const col = (name: string, rows: { title: string; text: string }[], good: boolean) => (
    <div className={`mk-cmp-col${good ? " is-good" : ""}`}>
      <p className="mk-cmp-h">{name}</p>
      <ul>
        {rows.map((g) => (
          <li key={g.title}>
            <span className="mk-ba-mark" aria-hidden="true">{good ? <CheckCircle2 size={20} strokeWidth={1.75} /> : <span className="mk-x">&times;</span>}</span>
            <div>
              <h3>{g.title}</h3>
              <p>{g.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <div className="mk-cmp os-reveal">
      {col("Today", before, false)}
      {col("With Simpl", after, true)}
    </div>
  );
}

/** The support line's rule builder: tap a call to decide if it wakes someone. */
export function UrgentRules({ items }: { items: { call: string; urgent: boolean }[] }) {
  const [state, setState] = useState(items.map((x) => x.urgent));
  const urgent = state.filter(Boolean).length;
  return (
    <div className="mk-rules">
      <ul className="mk-rule-list">
        {items.map((x, n) => (
          <li key={x.call}>
            <span className="mk-rule-call">{x.call}</span>
            <button
              type="button"
              className={`mk-rule-btn${state[n] ? " is-urgent" : ""}`}
              aria-pressed={state[n]}
              aria-label={`${x.call}: ${state[n] ? "wake the on-call tech" : "ticket for the morning"}. Tap to change.`}
              onClick={() => setState((s) => s.map((v, k) => (k === n ? !v : v)))}
            >
              {state[n] ? <><Bell size={15} aria-hidden="true" /> Wake the on-call tech</> : <><Sun size={15} aria-hidden="true" /> Ticket for the morning</>}
            </button>
          </li>
        ))}
      </ul>
      <p className="mk-rule-sum" aria-live="polite">
        With these rules, <strong>{urgent}</strong> of {items.length} calls wake someone up. The rest are numbered tickets waiting for your team in the morning.
      </p>
    </div>
  );
}
