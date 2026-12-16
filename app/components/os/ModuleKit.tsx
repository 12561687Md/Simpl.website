"use client";

import { useId, useRef, useState } from "react";
import {
  Bell, Building2, CalendarClock, Camera, CheckCircle2, ChevronLeft, ChevronRight, ClipboardList,
  FileText, Gauge, ListOrdered, MailCheck, Map, Phone, Printer, Sun, Ticket, Users, type LucideIcon,
} from "lucide-react";
import type { ScreenIcon, TourScreen, TourStep } from "../../lib/os/module-tours";

/**
 * The things to do on a module page (12-16). No timers, no loops: everything
 * moves only when the visitor clicks, taps or presses a key. Transitions are
 * CSS and switch off under prefers-reduced-motion (module.css).
 */

const ICONS: Record<ScreenIcon, LucideIcon> = {
  phone: Phone, notes: ClipboardList, ticket: Ticket, bell: Bell, mail: MailCheck, map: Map,
  gauge: Gauge, file: FileText, calendar: CalendarClock, building: Building2, list: ListOrdered,
  check: CheckCircle2, camera: Camera, printer: Printer, users: Users, sun: Sun,
};

/** One sample screen: an icon, a title, an optional state pill, label/value rows. */
export function Screen({ s }: { s: TourScreen }) {
  const Icon = ICONS[s.icon];
  return (
    <div className="mk-screen">
      <div className="mk-screen-top">
        <span className="mk-screen-ico" aria-hidden="true"><Icon size={18} strokeWidth={1.75} /></span>
        <strong>{s.title}</strong>
        {s.tag ? <span className="mk-tag">{s.tag}</span> : null}
        <span className="mk-sample">Sample</span>
      </div>
      <dl className="mk-rows">
        {s.rows.map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
    </div>
  );
}

/** A step-through: tabs on one side, the step and its sample screen on the other. */
export function Walkthrough({ steps }: { steps: TourStep[] }) {
  const [i, setI] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const go = (n: number, focus = false) => {
    const next = (n + steps.length) % steps.length;
    setI(next);
    if (focus) tabs.current[next]?.focus();
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); go(i + 1, true); }
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); go(i - 1, true); }
    else if (e.key === "Home") { e.preventDefault(); go(0, true); }
    else if (e.key === "End") { e.preventDefault(); go(steps.length - 1, true); }
  };
  const s = steps[i];
  return (
    <div className="mk-walk" style={{ "--mk-n": steps.length } as React.CSSProperties}>
      <div className="mk-tabs" role="tablist" aria-label="Steps" onKeyDown={onKey}>
        {steps.map((st, n) => (
          <button
            key={st.label}
            ref={(el) => { tabs.current[n] = el; }}
            type="button"
            role="tab"
            id={`${id}-t${n}`}
            aria-selected={n === i}
            aria-controls={`${id}-p`}
            tabIndex={n === i ? 0 : -1}
            className={`mk-tab${n === i ? " is-on" : ""}${n < i ? " is-done" : ""}`}
            onClick={() => setI(n)}
          >
            <span className="mk-tab-n" aria-hidden="true">{String(n + 1).padStart(2, "0")}</span>
            <span className="mk-tab-l">{st.label}</span>
            <span className="mk-tab-t">{st.title}</span>
          </button>
        ))}
      </div>
      <div className="mk-panel" role="tabpanel" id={`${id}-p`} aria-labelledby={`${id}-t${i}`} aria-live="polite">
        <div className="mk-bar" aria-hidden="true"><span style={{ width: `${((i + 1) / steps.length) * 100}%` }} /></div>
        <div key={i} className="mk-stage">
          <p className="mk-when">{s.label}</p>
          <h3 className="mk-title">{s.title}</h3>
          <p className="mk-text">{s.text}</p>
          <Screen s={s.screen} />
        </div>
        <div className="mk-nav">
          <button type="button" className="mk-arrow" onClick={() => go(i - 1)} aria-label="Previous step" disabled={i === 0}>
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <span className="mk-count" aria-hidden="true">{i + 1} / {steps.length}</span>
          {i < steps.length - 1 ? (
            <button type="button" className="mk-next" onClick={() => go(i + 1)}>
              Next: {steps[i + 1].label} <ChevronRight size={18} aria-hidden="true" />
            </button>
          ) : (
            <button type="button" className="mk-next" onClick={() => go(0)}>Start over</button>
          )}
        </div>
      </div>
    </div>
  );
}

/** "Today" against "With Simpl": the same three cards, flipped by one switch. */
export function BeforeAfter({ before, after }: { before: { title: string; text: string }[]; after: { title: string; text: string }[] }) {
  const [on, setOn] = useState(true);
  const list = on ? after : before;
  return (
    <div className={`mk-ba${on ? " is-after" : " is-before"}`}>
      <div className="mk-switch" role="group" aria-label="Compare">
        <button type="button" aria-pressed={!on} onClick={() => setOn(false)}>Today</button>
        <button type="button" aria-pressed={on} onClick={() => setOn(true)}>With Simpl</button>
        <span className="mk-switch-thumb" aria-hidden="true" />
      </div>
      <ul className="mk-ba-list" aria-live="polite">
        {list.map((g, n) => (
          <li key={`${on ? "a" : "b"}-${g.title}`} style={{ "--d": `${n * 60}ms` } as React.CSSProperties}>
            <span className="mk-ba-mark" aria-hidden="true">{on ? <CheckCircle2 size={20} strokeWidth={1.75} /> : <span className="mk-x">&times;</span>}</span>
            <div>
              <h3>{g.title}</h3>
              <p>{g.text}</p>
            </div>
          </li>
        ))}
      </ul>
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
