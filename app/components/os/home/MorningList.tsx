import { ArrowUpRight, Check, Phone } from "lucide-react";

/**
 * The success-story visual on the homepage (Matt, 2026-12-15: "replace that
 * noovis portal picture with something way more valuable"). A coded picture
 * of the outcome: the morning call list, each account with its reason, who
 * runs it and the proof behind it.
 *
 * It is an illustration, and says so under the panel. Every row is a kind of
 * account and a kind of reason the network integrator's system works with
 * (NicheStrip "IT, network and low voltage", casestudy.ts STORY_HOME), never a
 * real name, address, date or count, so no client data and no made-up number.
 */
const ROWS = [
  { kind: "Medical office building", why: "Phone lines on a retirement notice", who: "Facilities director", when: "Call today", hot: true },
  { kind: "Senior living community", why: "New inspection citation on file", who: "Executive director", when: "Call today", hot: true },
  { kind: "Multi-tenant office", why: "Tenant build-out permit filed", who: "Property manager", when: "This week", hot: false },
  { kind: "Private school campus", why: "Network contract ending", who: "IT director", when: "This week", hot: false },
] as const;

export default function MorningList() {
  return (
    <figure className="ml">
      <div className="ml-panel">
        <div className="ml-top">
          <span className="ml-dots" aria-hidden="true"><i /><i /><i /></span>
          <span className="ml-title">This morning&apos;s calls</span>
          <span className="ml-ready"><Check size={14} aria-hidden="true" /> Ready</span>
        </div>
        <ol className="ml-rows">
          {ROWS.map((r, i) => (
            <li key={r.kind} className="ml-row" style={{ ["--i" as string]: i }}>
              <span className="ml-n" aria-hidden="true">{i + 1}</span>
              <span className="ml-main">
                <strong>{r.kind}</strong>
                <span className="ml-why">{r.why}</span>
                <span className="ml-meta"><Phone size={13} aria-hidden="true" /> {r.who}<span className="ml-proof">Proof attached <ArrowUpRight size={13} aria-hidden="true" /></span></span>
              </span>
              <span className={`ml-when${r.hot ? " is-hot" : ""}`}>{r.when}</span>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="ml-cap">An illustration of the morning list. Real names, places and dates stay private to the client.</figcaption>
    </figure>
  );
}
