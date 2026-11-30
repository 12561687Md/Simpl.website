"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PICKS } from "../../lib/os/picks";
import { BRAND } from "../../lib/os/site";

/**
 * "Build your system." Tap the problems you have and the panel on the right
 * assembles the system that answers them, names the offer it adds up to, and
 * hands your picks to the audit so you do not answer the same thing twice.
 *
 * Front end only. Nothing is sent anywhere until the audit form is submitted.
 */
export default function BuildYourSystem() {
  const [on, setOn] = useState<string[]>([]);

  const toggle = (id: string) => setOn((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  const chosen = PICKS.filter((p) => on.includes(p.id));
  const hasGrowth = chosen.some((p) => p.offer === "Growth");
  const hasOps = chosen.some((p) => p.offer === "Operations");
  const offer = hasGrowth && hasOps ? "Enterprise" : hasGrowth ? "Growth" : hasOps ? "Operations" : null;
  const href = on.length ? `/get-started?want=audit&picks=${encodeURIComponent(on.join(","))}` : "/get-started?want=audit";

  return (
    <div className="os-picker">
      <div className="os-picks" role="group" aria-label="Problems you have today">
        {PICKS.map((p) => {
          const pressed = on.includes(p.id);
          return (
            <button key={p.id} type="button" className="os-pick" aria-pressed={pressed} onClick={() => toggle(p.id)}>
              <span className="os-pick-box" aria-hidden="true">{pressed ? <Check size={16} strokeWidth={2.5} /> : null}</span>
              <span>{p.problem}</span>
            </button>
          );
        })}
      </div>

      <div className="os-picker-out" aria-live="polite">
        <div className="os-shell">
          <div className="os-panel">
            <div className="os-panel-bar">
              <strong>Your system</strong>
              <span>{chosen.length === 0 ? "Nothing picked yet" : `${chosen.length} ${chosen.length === 1 ? "piece" : "pieces"}`}</span>
            </div>
            {chosen.length === 0 ? (
              <p className="os-empty">Tap the problems on the left. Each one adds the piece that answers it.</p>
            ) : (
              <ul className="os-picker-list">
                {chosen.map((p) => (
                  <li key={p.id} className="os-enter">
                    {p.piece}
                    <small>{p.offer}{p.state === "built-with-you" ? ". Built with you." : ". Ready now."}</small>
                  </li>
                ))}
              </ul>
            )}
            {offer ? (
              <div className="os-panel-foot">
                {offer === "Enterprise"
                  ? `That is sales and operations together. It adds up to ${BRAND} Enterprise.`
                  : `That adds up to ${BRAND} ${offer}.`}
              </div>
            ) : null}
          </div>
        </div>
        <Link href={href} className="os-btn">
          {on.length ? "Send my picks to the audit" : "Get my free efficiency audit"}
          <span className="os-btn-arrow" aria-hidden="true"><ArrowRight size={18} strokeWidth={1.75} /></span>
        </Link>
      </div>
    </div>
  );
}
