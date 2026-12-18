"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { CalendarClock, Check, ChevronDown, Clock, Link2, Phone, RotateCcw, Voicemail } from "lucide-react";

/**
 * THE SAMPLE MORNING CALL LIST, CLICKABLE (Matt 12-18). The left card of
 * "What lands on your desk": pick a trade, open a building's account brief,
 * mark each call worked.
 *
 * Every building, date and role here is MADE UP for this page and the card
 * says so. Never swap in a client's real rows (client lists are private), never
 * name a real company or person, and never say how we find the data. The
 * "Record we checked" line is sample text, not a link.
 */

type Row = {
  building: string;
  meta: string;
  why: string;
  who: string;
  score: number;
  inside: readonly string[];
  reason: string;
  ask: string;
  opener: string;
  record: string;
};

type Trade = { id: string; tab: string; title: string; rows: readonly Row[] };

const TRADES: readonly Trade[] = [
  {
    id: "elevator",
    tab: "Elevator",
    title: "Elevator service · Maryland",
    rows: [
      {
        building: "Harbor Point Medical Office",
        meta: "6 floors · 3 passenger elevators",
        why: "Failed its annual elevator inspection on Nov 18. Re-inspection due within 30 days.",
        who: "Facilities director, regional health system",
        score: 94,
        inside: ["About 140,000 sq ft of clinics and imaging", "3 passenger elevators, one serving the outpatient surgery floor", "Open 7 days a week"],
        reason: "Annual inspection failed on Nov 18. The re-inspection has to pass within 30 days.",
        ask: "Facilities director",
        opener: "I saw the Nov 18 inspection. We can have a mechanic on site this week so you pass the re-inspection the first time.",
        record: "Annual inspection result, Nov 18",
      },
      {
        building: "Riverside Senior Apartments",
        meta: "11 floors · 2 elevators, installed 1994",
        why: "Next year's county budget funds two elevator modernizations here.",
        who: "Property manager, nonprofit housing operator",
        score: 88,
        inside: ["160 apartments for residents 62 and older", "2 traction elevators, both original to 1994", "One car out leaves upper-floor residents waiting"],
        reason: "The county budget adopted Dec 9 funds both modernizations for next year.",
        ask: "Property manager",
        opener: "Your county budget funds two modernizations at Riverside next year. We would like to walk the machine room with you before the scope is written.",
        record: "County capital budget, adopted Dec 9",
      },
      {
        building: "400 Commerce Street",
        meta: "Office tower · 8 elevators",
        why: "Elevator service contract ends March 31. Bid notice expected in January.",
        who: "Chief engineer, commercial property owner",
        score: 81,
        inside: ["22 floors, about 480,000 sq ft of offices", "8 elevators: 6 passenger, 1 service, 1 freight", "Lobby renovation finished last spring"],
        reason: "The service contract ends March 31, and the bid notice is expected in January.",
        ask: "Chief engineer",
        opener: "Your elevator contract is up March 31. Twenty minutes before the bid goes out lets us price your real equipment, not a guess.",
        record: "Service contract term, ends Mar 31",
      },
    ],
  },
  {
    id: "fire",
    tab: "Fire and life safety",
    title: "Fire and life safety",
    rows: [
      {
        building: "Lakeview Commons",
        meta: "Retail center · 34 tenant spaces",
        why: "Sprinkler system cited on Dec 2. Corrections due by Jan 15.",
        who: "Property manager, retail landlord",
        score: 92,
        inside: ["34 tenant spaces with a grocery anchor", "Wet sprinkler system with 2 fire pumps", "Fire alarm panel installed in 2006"],
        reason: "The sprinkler citation from Dec 2 has to be cleared by Jan 15.",
        ask: "Property manager",
        opener: "You have until Jan 15 to clear the sprinkler citation. We can do the corrections and the retest in one visit.",
        record: "Fire inspection citation, Dec 2",
      },
      {
        building: "Westbrook Middle School",
        meta: "Public school · 3 buildings",
        why: "Board approved a fire alarm replacement on Dec 10. Bids open Feb 3.",
        who: "Facilities supervisor, public school district",
        score: 87,
        inside: ["3 connected buildings, about 900 students", "Alarm panel past its supported life", "Install has to fit the summer break"],
        reason: "The school board approved the replacement on Dec 10. Bids open Feb 3.",
        ask: "Facilities supervisor",
        opener: "The board approved your alarm replacement on Dec 10. A walk-through before Feb 3 gets you a bid that fits the summer schedule.",
        record: "School board meeting minutes, Dec 10",
      },
      {
        building: "The Marlowe Hotel",
        meta: "Hotel · 9 floors · 210 rooms",
        why: "Kitchen hood suppression test is due Jan 31, six months after the last one.",
        who: "Chief engineer, hotel management company",
        score: 79,
        inside: ["210 rooms and 2 restaurant kitchens", "Wet chemical hood suppression in both kitchens", "Ballroom booked for events most weekends"],
        reason: "The last suppression test was July 31, so the next one is due Jan 31.",
        ask: "Chief engineer",
        opener: "Your hood suppression test comes due Jan 31. We can test both kitchens overnight so dinner service never stops.",
        record: "Last suppression test, July 31",
      },
    ],
  },
  {
    id: "lowvoltage",
    tab: "Low voltage",
    title: "Low voltage · access and cameras",
    rows: [
      {
        building: "Northgate Business Park",
        meta: "Office campus · 4 buildings",
        why: "Sold to a new owner on Dec 5. The badge system across all 4 buildings dates to 2009.",
        who: "Director of property operations, commercial owner",
        score: 90,
        inside: ["4 office buildings, about 60 tenants", "Badge readers on 38 doors, installed 2009", "Cameras on a separate system in each building"],
        reason: "The campus changed hands on Dec 5, and new owners set their first-year budget now.",
        ask: "Director of property operations",
        opener: "Congratulations on closing Northgate on Dec 5. We can put access and cameras for all 4 buildings on one system before your tenants renew.",
        record: "Property sale, recorded Dec 5",
      },
      {
        building: "Elm Street Branch Library",
        meta: "Public library · 2 floors",
        why: "Library board approved a camera and Wi-Fi upgrade on Dec 11. Quotes due Jan 20.",
        who: "Facilities manager, county library system",
        score: 84,
        inside: ["2 floors, open 6 days a week", "16 cameras, most of them analog", "Study rooms on the second floor"],
        reason: "The upgrade was approved on Dec 11, and quotes are due Jan 20.",
        ask: "Facilities manager",
        opener: "Quotes for your camera and Wi-Fi upgrade are due Jan 20. We can survey the building this week so your quote covers every room.",
        record: "Library board agenda, Dec 11",
      },
      {
        building: "1200 Market Lofts",
        meta: "Apartments · 7 floors · 180 units",
        why: "Permit filed Dec 8 to renovate floors 2 through 4.",
        who: "Construction manager, residential developer",
        score: 77,
        inside: ["180 apartments over ground-floor retail", "Renovation adds 40 units on floors 2 to 4", "Every new unit needs data, intercom and door access"],
        reason: "The renovation permit was filed Dec 8, before any walls are closed.",
        ask: "Construction manager",
        opener: "Your permit for floors 2 to 4 went in on Dec 8. We would like to price the cabling, intercom and access before the drywall goes up.",
        record: "Building permit, filed Dec 8",
      },
    ],
  },
  {
    id: "hvac",
    tab: "HVAC",
    title: "HVAC service",
    rows: [
      {
        building: "Cedar Ridge Office Center",
        meta: "Office · 5 floors",
        why: "Two rooftop units flagged in the Dec 4 energy audit. Fix plan due Feb 1.",
        who: "Building engineer, commercial property owner",
        score: 91,
        inside: ["5 floors, about 110,000 sq ft", "6 rooftop units, 4 of them over 20 years old", "Building controls installed in 2011"],
        reason: "The Dec 4 energy audit flagged two rooftop units. The owner owes a fix plan by Feb 1.",
        ask: "Building engineer",
        opener: "Your fix plan is due Feb 1. We can bring options for both units, with the rebates they qualify for, to a 30 minute walk-through.",
        record: "Energy audit report, Dec 4",
      },
      {
        building: "Pinecrest Assisted Living",
        meta: "Senior living · 96 residents",
        why: "Dec 9 survey noted temperature complaints in two wings. Correction plan due Jan 8.",
        who: "Executive director, senior living operator",
        score: 86,
        inside: ["96 residents across 3 wings", "Boiler and chiller plant from 2003", "Two wings named in the Dec 9 survey"],
        reason: "The Dec 9 survey gave the building until Jan 8 to correct temperatures in two wings.",
        ask: "Executive director",
        opener: "You have until Jan 8 to fix the temperatures in two wings. We can diagnose both this week and give you the plan in writing.",
        record: "Survey report, Dec 9",
      },
      {
        building: "Harmon Distribution Center",
        meta: "Warehouse · 400,000 sq ft",
        why: "Chiller maintenance contract renews Feb 28. Quotes are being collected now.",
        who: "Facilities manager, logistics company",
        score: 78,
        inside: ["400,000 sq ft with a cold storage section", "2 chillers and 14 rooftop units", "Runs 3 shifts, 6 days a week"],
        reason: "The chiller contract renews Feb 28, and quotes are being collected now.",
        ask: "Facilities manager",
        opener: "Your chiller contract renews Feb 28. We can quote it with service visits planned around your 3 shifts.",
        record: "Maintenance contract term, renews Feb 28",
      },
    ],
  },
];

type Outcome = "called" | "voicemail" | "later";

const OUTCOMES: readonly { id: Outcome; label: string; tag: string; Icon: typeof Phone }[] = [
  { id: "called", label: "Called", tag: "Called", Icon: Phone },
  { id: "voicemail", label: "Left voicemail", tag: "Voicemail", Icon: Voicemail },
  { id: "later", label: "Not now", tag: "Not now", Icon: Clock },
];

export default function SampleCallList() {
  const uid = useId();
  const [tradeIdx, setTradeIdx] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const [done, setDone] = useState<Record<string, Outcome>>({});
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const resetRef = useRef<HTMLButtonElement | null>(null);

  const trade = TRADES[tradeIdx];
  const key = (i: number) => `${trade.id}:${i}`;
  const worked = trade.rows.filter((_, i) => done[key(i)]).length;
  const total = trade.rows.length;
  const finished = worked === total;

  const pickTrade = (i: number) => {
    setTradeIdx(i);
    setOpen(null);
  };

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = TRADES.length - 1;
    let next = -1;
    if (e.key === "ArrowRight") next = tradeIdx === last ? 0 : tradeIdx + 1;
    else if (e.key === "ArrowLeft") next = tradeIdx === 0 ? last : tradeIdx - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next < 0) return;
    e.preventDefault();
    pickTrade(next);
    tabRefs.current[next]?.focus();
  };

  const mark = (i: number, o: Outcome) => {
    const nextDone = { ...done, [key(i)]: o };
    setDone(nextDone);
    // Move on to the next call still open, like working down a real list.
    const nextOpen = trade.rows.findIndex((_, j) => j !== i && !nextDone[key(j)]);
    setOpen(nextOpen >= 0 ? nextOpen : null);
    if (nextOpen < 0) requestAnimationFrame(() => resetRef.current?.focus());
  };

  const reset = () => {
    setDone((d) => {
      const copy = { ...d };
      trade.rows.forEach((_, i) => delete copy[key(i)]);
      return copy;
    });
    setOpen(null);
  };

  const panelId = `${uid}-panel`;

  return (
    <figure className="sd-card">
      <div className="sd-bar">
        <span className="sd-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="sd-title"><CalendarClock size={15} aria-hidden="true" /> Morning call list · {trade.title}</span>
        <span className={`sd-prog${finished ? " is-done" : ""}`} role="status" aria-live="polite">
          {worked} of {total} worked
        </span>
      </div>

      <div className="sd-tabs" role="tablist" aria-label="Sample trade">
        {TRADES.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => { tabRefs.current[i] = el; }}
            type="button"
            role="tab"
            id={`${uid}-tab-${t.id}`}
            className="sd-tab"
            aria-selected={i === tradeIdx}
            aria-controls={panelId}
            tabIndex={i === tradeIdx ? 0 : -1}
            onClick={() => pickTrade(i)}
            onKeyDown={onTabKey}
          >
            {t.tab}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={panelId} aria-labelledby={`${uid}-tab-${trade.id}`} className="sd-panel">
        <p className="sd-hint">Tap a building to open its account brief.</p>
        <ol className="sd-rows">
          {trade.rows.map((r, i) => {
            const isOpen = open === i;
            const outcome = done[key(i)];
            const tag = OUTCOMES.find((o) => o.id === outcome)?.tag;
            const briefId = `${uid}-${trade.id}-brief-${i}`;
            return (
              <li key={r.building} className={`sd-row${isOpen ? " is-open" : ""}${outcome ? " is-worked" : ""}`}>
                <button
                  type="button"
                  className="sd-toggle"
                  aria-expanded={isOpen}
                  aria-controls={briefId}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="sd-score" aria-hidden="true">{r.score}</span>
                  <span className="sd-body">
                    <span className="sd-b">
                      {r.building}
                      <span>{r.meta}</span>
                      {tag && <em className="sd-tag"><Check size={12} aria-hidden="true" /> {tag}</em>}
                    </span>
                    <span className="sd-why"><strong>Why now:</strong> {r.why}</span>
                    <span className="sd-who"><strong>Who runs it:</strong> {r.who}</span>
                    <span className="sr-only">Fit score {r.score} of 100.</span>
                  </span>
                  <ChevronDown className="sd-chev" size={18} aria-hidden="true" />
                </button>

                {isOpen && (
                  <div className="sd-brief" id={briefId} role="region" aria-label={`Account brief: ${r.building}`}>
                    <div className="sd-bgrid">
                      <div>
                        <p className="sd-k">In the building</p>
                        <ul className="sd-facts-in">
                          {r.inside.map((f) => <li key={f}>{f}</li>)}
                        </ul>
                      </div>
                      <div>
                        <p className="sd-k">Reason to call, dated</p>
                        <p className="sd-v">{r.reason}</p>
                        <p className="sd-k">Ask for</p>
                        <p className="sd-v">{r.ask}</p>
                      </div>
                    </div>
                    <p className="sd-k">Suggested opener</p>
                    <p className="sd-open">&ldquo;{r.opener}&rdquo;</p>
                    <p className="sd-rec"><Link2 size={14} aria-hidden="true" /> <span>Record we checked: {r.record} <em>(sample)</em></span></p>
                    <div className="sd-acts" role="group" aria-label={`Log the call to ${r.building}`}>
                      {OUTCOMES.map(({ id, label, Icon }) => (
                        <button
                          key={id}
                          type="button"
                          className="sd-act"
                          aria-pressed={outcome === id}
                          onClick={() => mark(i, id)}
                        >
                          <Icon size={15} aria-hidden="true" /> {label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        {finished && (
          <div className="sd-done">
            <span className="sd-done-i" aria-hidden="true"><Check size={18} /></span>
            <p><strong>List worked.</strong> Three buildings, three dated reasons, three calls logged before lunch. Tomorrow&rsquo;s list is already waiting.</p>
            <button ref={resetRef} type="button" className="sd-reset" onClick={reset}>
              <RotateCcw size={14} aria-hidden="true" /> Reset
            </button>
          </div>
        )}
      </div>

      <figcaption className="sd-note">Sample. These buildings are made up for this page; your list uses real ones in your territory.</figcaption>
    </figure>
  );
}
