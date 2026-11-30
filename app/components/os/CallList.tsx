"use client";

import { useId, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { REASON_LABEL, usd, type PublicRecord } from "../../lib/os/records";

/**
 * The call list, as a working mini screen. Each row is a real public record
 * from app/lib/os/records.ts. Tapping a row opens the proof: what the record is,
 * where in it the line sits, and a link that opens the record itself.
 *
 * The first row starts open so the proof is visible without a click.
 */
export default function CallList({
  records,
  title = "Today's call list",
  sub = "Sample from open Maryland records",
  foot,
  defaultOpen = 0,
}: {
  records: PublicRecord[];
  title?: string;
  sub?: string;
  foot?: React.ReactNode;
  defaultOpen?: number | null;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const uid = useId();

  return (
    <div className="os-shell" role="group" aria-label={`${title}. ${sub}.`}>
      <div className="os-panel">
        <div className="os-panel-bar">
          <strong>{title}</strong>
          <span>{sub}</span>
        </div>
        <ul className="os-rows">
          {records.map((r, i) => {
            const isOpen = open === i;
            const panelId = `${uid}-row-${i}`;
            return (
              <li key={r.id}>
                <button
                  type="button"
                  className="os-row-btn"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="os-row-place">{r.place}</span>
                  <span className="os-row-amount">{usd(r.amount)}</span>
                  <span className="os-row-reason">{r.reason}</span>
                  <span className="os-row-meta">
                    <span className="os-tag os-tag--accent">{REASON_LABEL[r.kind]}</span>
                    <span className="os-tag">{r.county}</span>
                    <span className="os-tag">
                      Source
                      <ChevronDown size={14} strokeWidth={1.75} aria-hidden="true" style={{ transform: isOpen ? "rotate(180deg)" : "none", transition: "transform 400ms cubic-bezier(0.32,0.72,0,1)" }} />
                    </span>
                  </span>
                </button>
                {isOpen && (
                  <div className="os-row-detail os-enter" id={panelId}>
                    <span>
                      {r.sourceName}, {r.sourceWhere}.
                    </span>
                    <a href={r.url} target="_blank" rel="noopener noreferrer">
                      Open the record <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" style={{ verticalAlign: "-2px" }} />
                    </a>
                    {r.note ? <span>{r.note}</span> : null}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        {foot ? <div className="os-panel-foot">{foot}</div> : null}
      </div>
    </div>
  );
}
