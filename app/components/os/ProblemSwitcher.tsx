"use client";

import { useId, useRef, useState } from "react";

export interface Problem {
  /** The owner's words, in quotes on the page. */
  said: string;
  /** What Simpl does about it, one sentence. */
  answer: string;
  /** Which offer covers it. */
  offer: "Growth" | "Operations";
}

/**
 * "The same eight problems, in every company we meet."
 *
 * A vertical tab list. Pick a problem on the left and the screen that solves it
 * shows on the right. The screens are passed in from the server as ready
 * elements, so none of their data ships in this component's JavaScript.
 *
 * Keyboard: Up and Down move between problems, Home and End jump to the ends.
 */
export default function ProblemSwitcher({ problems, panels }: { problems: Problem[]; panels: React.ReactNode[] }) {
  const [active, setActive] = useState(0);
  const uid = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(e: React.KeyboardEvent, i: number) {
    let next = i;
    if (e.key === "ArrowDown") next = (i + 1) % problems.length;
    else if (e.key === "ArrowUp") next = (i - 1 + problems.length) % problems.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = problems.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  }

  const p = problems[active];

  return (
    <div className="os-switch">
      <ul className="os-switch-list" role="tablist" aria-orientation="vertical" aria-label="Problems owners tell us about">
        {problems.map((pr, i) => (
          <li key={pr.said} role="presentation">
            <button
              ref={(el) => { refs.current[i] = el; }}
              type="button"
              role="tab"
              id={`${uid}-tab-${i}`}
              aria-selected={active === i}
              aria-controls={`${uid}-panel`}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <span className="os-switch-n" aria-hidden="true">{i + 1}</span>
              <span>&ldquo;{pr.said}&rdquo;</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="os-switch-stage" role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${active}`}>
        <div key={active} className="os-enter">
          {panels[active]}
          <p className="os-switch-answer">
            <strong>{p.offer}.</strong> {p.answer}
          </p>
        </div>
      </div>
    </div>
  );
}
