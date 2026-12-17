import { CalendarClock, Database, Link2, MapPin } from "lucide-react";
import { Btn } from "../ui";
import { CONSULT } from "../../../lib/os/site";
import { TOOLS } from "../../../lib/os/integrations";

/**
 * WHAT LANDS ON YOUR DESK (Matt 12-16, from an outside review of the homepage):
 * show the daily output instead of only describing it, say what happens on the
 * 30 minute call, and answer coverage, CRM and data questions up front.
 *
 * The call list is a SAMPLE and says so on screen: the buildings are made up
 * for this page. Never swap in a client's real rows (client lists are private).
 * Coverage and data lines repeat what the FAQ already states (which-states,
 * change-crm, data-safe); change them together.
 */
const ROWS = [
  {
    building: "Harbor Point Medical Office",
    meta: "6 floors · 3 passenger elevators",
    why: "Failed its annual elevator inspection on Nov 18. Re-inspection due within 30 days.",
    who: "Facilities director, regional health system",
    score: 94,
  },
  {
    building: "Riverside Senior Apartments",
    meta: "11 floors · 2 elevators, installed 1994",
    why: "Next year's county budget funds two elevator modernizations here.",
    who: "Property manager, nonprofit housing operator",
    score: 88,
  },
  {
    building: "400 Commerce Street",
    meta: "Office tower · 8 elevators",
    why: "Elevator service contract ends March 31. Bid notice expected in January.",
    who: "Chief engineer, commercial property owner",
    score: 81,
  },
] as const;

const STEPS = [
  { t: "You tell us your trade, your states and who you sell to.", d: "Ten minutes. No forms to fill in first." },
  { t: "We open your market live.", d: "The buildings in your territory with a dated reason to buy, and who runs them." },
  { t: "You leave with a plan.", d: "What we would build first, what it costs, and when your team would see the first list." },
] as const;

const FACTS = [
  { Icon: MapPin, t: "Coverage", d: "Any US state. Elevator data is live today in New Jersey, Ohio, Maryland, Iowa and Virginia, senior living nationwide. Other trades and states are built during setup, and we tell you which before you sign." },
  { Icon: Link2, t: "Your CRM", d: "Accounts, reasons and call notes go into the CRM you already run: Salesforce, HubSpot, GoHighLevel and more. No CRM? We set one up inside your system." },
  { Icon: Database, t: "Your data", d: "Your own service and your own database, never mixed with another company's. Sign-in by emailed one-time code. We never sell your information." },
] as const;

export default function SampleDesk() {
  return (
    <section className="x-sec sd-sec" aria-labelledby="sd-h">
      <div className="os-wrap">
        <div className="sd-head os-reveal">
          <h2 id="sd-h" className="os-h2">What lands on your <span className="x-hl">desk every morning</span>.</h2>
          <p className="x-lede">A ranked call list: the building, the dated reason to call now, and who runs it. Every reason links to the record we checked.</p>
        </div>

        <div className="sd-grid">
          <figure className="sd-card os-reveal">
            <div className="sd-bar">
              <span className="sd-dots" aria-hidden="true"><i /><i /><i /></span>
              <span className="sd-title"><CalendarClock size={15} aria-hidden="true" /> Morning call list · Elevator service · Maryland</span>
            </div>
            <ol className="sd-rows">
              {ROWS.map((r) => (
                <li key={r.building} className="sd-row">
                  <div className="sd-score" aria-label={`Fit score ${r.score} of 100`}>{r.score}</div>
                  <div className="sd-body">
                    <p className="sd-b">{r.building}<span>{r.meta}</span></p>
                    <p className="sd-why"><strong>Why now:</strong> {r.why}</p>
                    <p className="sd-who"><strong>Who runs it:</strong> {r.who}</p>
                  </div>
                </li>
              ))}
            </ol>
            <figcaption className="sd-note">Sample. These buildings are made up for this page; your list uses real ones in your territory.</figcaption>
          </figure>

          <div className="sd-side os-reveal">
            <h3 className="sd-h3">What happens on the 30 minute call</h3>
            <ol className="sd-steps">
              {STEPS.map((s, i) => (
                <li key={s.t}>
                  <span className="sd-n" aria-hidden="true">{i + 1}</span>
                  <div><strong>{s.t}</strong><span>{s.d}</span></div>
                </li>
              ))}
            </ol>
            <Btn href={CONSULT.href}>{CONSULT.label}</Btn>
          </div>
        </div>

        <ul className="sd-facts">
          {FACTS.map(({ Icon, t, d }) => (
            <li key={t} className="os-reveal">
              <span className="sd-fi" aria-hidden="true"><Icon size={18} strokeWidth={1.75} /></span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ul>

        {/* Works with (Matt 12-16). */}
        <div className="sd-tools os-reveal">
          <p className="sd-tools-h">Works with the tools your team already runs</p>
          <ul className="sd-tools-list">
            {TOOLS.map((t) => (
              <li key={t.name}>
                <span className="sd-logo" style={{ color: t.color }} aria-hidden="true">
                  {t.path ? (
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d={t.path} /></svg>
                  ) : (
                    <b>{t.mono}</b>
                  )}
                </span>
                {t.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
