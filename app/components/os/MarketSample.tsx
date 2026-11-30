"use client";

import { useMemo, useState } from "react";
import CallList from "./CallList";
import LeadForm from "./LeadForm";
import { InspectionStats } from "./Panels";
import {
  DEMO_COUNTIES,
  INSPECTION_FACTS,
  PUBLIC_RECORDS,
  REASON_LABEL,
  RECORDS_CHECKED,
  usd,
  type ReasonKind,
} from "../../lib/os/records";

/**
 * The live market sample: the secondary lead magnet.
 *
 * WHAT IS REAL HERE. Every row is a public record that was opened and checked
 * (see app/lib/os/records.ts for how and when). Every row opens its source. The
 * county totals are counts from the state's own inspection records.
 *
 * WHAT IS NOT HERE, ON PURPOSE.
 *  - No building-by-building inspection list. Those results came through a
 *    public records request and have no per-building public link, and a line
 *    without a source does not go on a public page.
 *  - No deal-size estimates, no contractor names, no people.
 *  - No sample for a trade we have not built. Picking one says so plainly and
 *    offers to build it. It never shows made-up rows.
 *
 * This is a static, sourced sample file, not a live endpoint. The page says
 * "sample" and prints the date it was checked.
 */

const TRADES = [
  { id: "elevator", label: "Elevator service and modernization", built: true },
  { id: "network", label: "Network and low voltage", built: false },
  { id: "life-safety", label: "Life safety and senior living technology", built: false },
  { id: "scanning", label: "Concrete scanning and utility locating", built: false },
  { id: "other", label: "Another trade", built: false },
] as const;

type KindFilter = "all" | ReasonKind;
const KINDS: { id: KindFilter; label: string }[] = [
  { id: "all", label: "Every reason" },
  { id: "funded", label: REASON_LABEL.funded },
  { id: "plan", label: REASON_LABEL.plan },
  { id: "award", label: REASON_LABEL.award },
];

export default function MarketSample() {
  const [trade, setTrade] = useState<(typeof TRADES)[number]["id"]>("elevator");
  const [county, setCounty] = useState<(typeof DEMO_COUNTIES)[number]>("All counties");
  const [kind, setKind] = useState<KindFilter>("all");

  const tradeRow = TRADES.find((t) => t.id === trade)!;

  const rows = useMemo(
    () =>
      PUBLIC_RECORDS.filter(
        (r) => (county === "All counties" || r.county === county) && (kind === "all" || r.kind === kind),
      ).sort((a, b) => b.amount - a.amount),
    [county, kind],
  );
  const total = rows.reduce((s, r) => s + r.amount, 0);

  const showMontgomery = county === "All counties" || county === "Montgomery";
  const showStatewide = county === "All counties";
  const failed = INSPECTION_FACTS.montgomery[1];
  const properties = INSPECTION_FACTS.montgomery[2];

  const context = `MARKET SAMPLE REQUEST\nTrade: ${tradeRow.label}\nCounty picked: ${county}\nReason filter: ${KINDS.find((k) => k.id === kind)?.label}`;

  return (
    <div>
      <div className="os-filters">
        <div className="os-field">
          <span className="os-label" id="ms-trade">Your trade</span>
          <div className="os-chips" role="group" aria-labelledby="ms-trade">
            {TRADES.map((t) => (
              <button key={t.id} type="button" className="os-chip" aria-pressed={trade === t.id} onClick={() => setTrade(t.id)}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div className="os-field">
          <span className="os-label" id="ms-county">Maryland county</span>
          <div className="os-chips" role="group" aria-labelledby="ms-county">
            {DEMO_COUNTIES.map((c) => (
              <button key={c} type="button" className="os-chip" aria-pressed={county === c} onClick={() => setCounty(c)} disabled={!tradeRow.built}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {!tradeRow.built ? (
        <div className="os-demo-grid">
          <div className="os-shell">
            <div className="os-panel">
              <div className="os-panel-bar">
                <strong>{tradeRow.label}</strong>
                <span>Built during setup</span>
              </div>
              <p className="os-empty" aria-live="polite">
                We have not built a public sample for this trade yet, so there is nothing to show you here, and we will not show you a made-up one. The sample that exists today is Maryland elevators. For your trade, we find the records that drive your sales in your state and build the list during setup.
              </p>
              <div className="os-panel-foot">Tell us your trade and territory and we will reply with what the public record holds for it.</div>
            </div>
          </div>
          <div className="os-demo-side">
            <LeadForm
              sourcePage="/demo"
              service="Market sample request"
              submitLabel="Show me my market"
              context={context}
              messageLabel="Your trade and the area you cover"
              messagePlaceholder="For example: fire alarm service, Northern Virginia"
              successTitle="Sent. We will reply by the next business day."
              successText="We will tell you plainly what the record holds for your trade, and what we would have to build."
            />
          </div>
        </div>
      ) : (
        <>
          <div className="os-field" style={{ marginBottom: 22 }}>
            <span className="os-label" id="ms-kind">Reason to call</span>
            <div className="os-chips" role="group" aria-labelledby="ms-kind">
              {KINDS.map((k) => (
                <button key={k.id} type="button" className="os-chip" aria-pressed={kind === k.id} onClick={() => setKind(k.id)}>
                  {k.label}
                </button>
              ))}
            </div>
          </div>

          <div className="os-demo-grid">
            <div style={{ display: "grid", gap: 16 }}>
              <p className="os-fine" aria-live="polite">
                {rows.length === 0
                  ? "No public-money records in this sample match that county and reason."
                  : `Showing ${rows.length} of ${PUBLIC_RECORDS.length} public records, ${usd(total)} in elevator work. Tap a row to open its source.`}
              </p>
              {rows.length > 0 ? (
                <CallList
                  key={`${county}-${kind}`}
                  records={rows}
                  title="Public money for elevator work"
                  sub="Sample. Maryland."
                  foot={<>Every row was opened and checked on {RECORDS_CHECKED}. Dollar figures are the record&apos;s own, not estimates.</>}
                />
              ) : (
                <div className="os-shell">
                  <div className="os-panel">
                    <p className="os-empty">
                      Try another county or reason. This sample holds ten records: the eight elevator lines in Maryland&apos;s enacted FY2027 capital budget, one county capital plan, and one federal contract.
                    </p>
                  </div>
                </div>
              )}

              <div className="os-shell">
                <div className="os-panel">
                  <div className="os-panel-bar">
                    <strong>The building-by-building list</strong>
                    <span>Not on a public page</span>
                  </div>
                  <div className="os-panel-pad" style={{ display: "grid", gap: 16 }}>
                    <p style={{ fontSize: 17, lineHeight: 1.55, color: "var(--muted)" }}>
                      In Montgomery County alone, {failed.value} elevators {failed.label}, in {properties.value} properties. The list by building, with each manager&apos;s other buildings, is what a Growth client opens every morning. Ask about your county and we will reply with what the record shows there.
                    </p>
                    <LeadForm
                      sourcePage="/demo"
                      service="Market sample request"
                      submitLabel="Show me my county"
                      context={context}
                      showMessage={false}
                      successTitle="Sent. We will reply by the next business day."
                      successText="A real person puts it together. If your county is thin, we will say so."
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="os-demo-side">
              {showMontgomery ? (
                <InspectionStats
                  title="Montgomery County elevators"
                  facts={INSPECTION_FACTS.montgomery}
                  source={INSPECTION_FACTS.source}
                  window={INSPECTION_FACTS.window}
                  url={INSPECTION_FACTS.url}
                  urlLabel={INSPECTION_FACTS.urlLabel}
                />
              ) : null}
              {showStatewide ? (
                <InspectionStats
                  title="Maryland's largest elevator properties"
                  facts={INSPECTION_FACTS.statewide}
                  source={INSPECTION_FACTS.source}
                  window={INSPECTION_FACTS.window}
                  url={INSPECTION_FACTS.url}
                  urlLabel={INSPECTION_FACTS.urlLabel}
                />
              ) : null}
              {!showMontgomery ? (
                <div className="os-shell">
                  <div className="os-panel">
                    <p className="os-empty">
                      The inspection totals on this page are published for Montgomery County and statewide. Pick &ldquo;All counties&rdquo; or &ldquo;Montgomery&rdquo; to see them, or ask for your county below the list.
                    </p>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
