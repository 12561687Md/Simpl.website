"use client";

import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, CircleDashed, CircleHelp, Info } from "lucide-react";
import EfficiencyAudit from "../os/EfficiencyAudit";
import { ExtLink, PrintButton } from "./bits";
import type { Load, ReportLead } from "./ReportFlow";
import type { SiteFacts } from "../../lib/report/site-read";
import { marketRows, moves, onlineFindings, positioningFindings, type Finding, type ScanData } from "../../lib/report/findings";
import { ACCESS_LABEL, CATALOG_CHECKED, TRADES, stateName, statesWithRows, type CatalogRow } from "../../lib/os/report-catalog";
import { INSPECTION_FACTS, MD_BUDGET_LINES, MD_BUDGET_TOTAL, PUBLIC_RECORDS, RECORDS_CHECKED, REASON_LABEL, usd } from "../../lib/os/records";
import { BRAND, TEAM_EMAIL, TEAM_PHONE_DISPLAY, TEAM_PHONE_HREF } from "../../lib/os/site";
import { track } from "../../lib/analytics";

/**
 * The report itself. Every line on it comes from one of four places, and each
 * section says which:
 *   - Simpl's public-record catalog and verified Maryland records
 *     (report-catalog.ts, records.ts), checked on the dates printed;
 *   - the production site scan, run when the visitor asked;
 *   - our read of the homepage HTML, run when the visitor asked, with quotes;
 *   - the visitor's own answers to the six audit questions, labeled as theirs.
 */

const STATUS: Record<Finding["status"], { label: string; cls: string; Icon: typeof Check }> = {
  good: { label: "In place", cls: "rp-st--good", Icon: Check },
  gap: { label: "Win waiting", cls: "rp-st--gap", Icon: ArrowRight },
  unknown: { label: "Could not tell", cls: "rp-st--unknown", Icon: CircleHelp },
  info: { label: "What we found", cls: "rp-st--info", Icon: Info },
};

function FindingList({ items }: { items: Finding[] }) {
  return (
    <ul className="rp-findings">
      {items.map((f) => {
        const s = STATUS[f.status];
        return (
          <li key={f.id} className="rp-finding">
            <span className={`rp-st ${s.cls}`}><s.Icon size={14} strokeWidth={2.25} aria-hidden="true" /> {s.label}</span>
            <div className="rp-finding-body">
              <h4>{f.title}</h4>
              {f.evidence.filter(Boolean).map((e, i) => <p key={i} className="rp-evidence">{e}</p>)}
              {f.win ? <p className="rp-win"><strong>The win:</strong> {f.win}</p> : null}
              {f.link ? <ExtLink href={f.link.href}>{f.link.label}</ExtLink> : null}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function Pending({ what }: { what: string }) {
  return (
    <p className="rp-pending" role="status">
      <CircleDashed size={18} strokeWidth={1.75} aria-hidden="true" className="rp-spin" /> {what}
    </p>
  );
}

function Failed({ title, reason }: { title: string; reason: string }) {
  return (
    <div className="os-notice" role="status">
      <strong>{title}</strong> {reason} The rest of this report does not depend on it.
    </div>
  );
}

function RecordRow({ r }: { r: CatalogRow }) {
  return (
    <li className="rp-rec">
      <div className="rp-rec-head">
        <h4>{r.dataset}</h4>
        <span className={`os-tag${r.access === "download" ? " os-tag--ok" : r.access === "lookup" ? " os-tag--accent" : ""}`}>{ACCESS_LABEL[r.access]}</span>
      </div>
      <p className="rp-rec-agency">{r.agency}</p>
      <dl className="rp-rec-kv">
        <dt>What it shows</dt><dd>{r.shows}</dd>
        <dt>Why it matters</dt><dd>{r.signal}</dd>
        <dt>How often it updates</dt><dd>{r.updates}</dd>
        {r.note ? (<><dt>Good to know</dt><dd>{r.note}</dd></>) : null}
      </dl>
      <ExtLink href={r.url}>Open the agency&apos;s page</ExtLink>
    </li>
  );
}

export default function ReportView({ lead, scan, site, bookingUrl }: { lead: ReportLead; scan: Load<ScanData>; site: Load<SiteFacts>; bookingUrl: string | null }) {
  const [showAudit, setShowAudit] = useState(false);
  const trade = TRADES.find((t) => t.id === lead.trade)!;
  const st = stateName(lead.state);
  const date = useMemo(() => new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }), []);
  const host = useMemo(() => { try { return new URL(/^https?:/i.test(lead.website) ? lead.website : `https://${lead.website}`).hostname.replace(/^www\./, ""); } catch { return lead.website; } }, [lead.website]);
  const first = lead.name.trim().split(/\s+/)[0];
  const coPossessive = /s$/i.test(lead.company.trim()) ? `${lead.company.trim()}'` : `${lead.company.trim()}'s`;

  const market = marketRows(lead.trade, lead.state);
  const scanData = scan.state === "done" ? scan.data : null;
  const facts = site.state === "done" ? site.data : null;
  const online = useMemo(() => (scanData || facts ? onlineFindings(scanData, facts) : null), [scanData, facts]);
  const positioning = useMemo(() => (facts ? positioningFindings(facts, lead.trade) : null), [facts, lead.trade]);
  const settled = scan.state !== "loading" && site.state !== "loading";
  const plan = useMemo(() => (settled ? moves(lead.trade, lead.state, positioning, online) : null), [settled, lead.trade, lead.state, positioning, online]);

  const counts = { download: 0, lookup: 0, request: 0 };
  for (const r of [...market.local, ...market.national]) counts[r.access] += 1;
  const otherStates = statesWithRows(lead.trade).filter((s) => s !== lead.state).map(stateName);

  const auditLead = { name: lead.name, company: lead.company, email: lead.email, industry: trade.label, wants: ["audit" as const] };

  return (
    <article className="rp" aria-labelledby="rp-h1" data-nosnippet>
      {/* Cover */}
      <header className="rp-cover">
        <div className="os-wrap">
          <p className="os-cat">{BRAND} market report</p>
          <h1 id="rp-h1" className="os-h1 rp-h1">{lead.company}: your market report.</h1>
          <p className="os-lead">
            Prepared for {lead.name}, {lead.role}. {trade.label} in {st}, and what {host} tells a buyer. Built {date} from public records and a live read of your website.
          </p>
          <div className="rp-cover-actions rp-noprint">
            <a href="#rp-book" className="os-btn os-btn--sm" onClick={() => track("report_book_jump", {})}>
              Book my live walkthrough
              <span className="os-btn-arrow" aria-hidden="true"><ArrowRight size={16} strokeWidth={1.75} /></span>
            </a>
            <PrintButton />
          </div>
          <nav className="rp-toc rp-noprint" aria-label="In this report">
            <a href="#rp-market">1. Your market on the public record</a>
            <a href="#rp-online">2. Your business online</a>
            <a href="#rp-position">3. Positioning and marketing</a>
            <a href="#rp-moves">4. What {BRAND} would do first</a>
            <a href="#rp-sales">5. Sales audit</a>
          </nav>
          <p className="os-fine rp-how">
            How to read it: every line is either read from a public record, read from your website today (with the quote), or marked as your own answer. Where we could not tell, the report says so instead of guessing. Nothing here is a score, a rank or an estimate.
          </p>
        </div>
      </header>

      {/* 1. Market */}
      <section id="rp-market" className="rp-sec" aria-labelledby="rp-market-h">
        <div className="os-wrap">
          <p className="rp-num">01</p>
          <h2 id="rp-market-h" className="os-h2">Your market on the public record.</h2>
          <p className="os-lead">
            {market.local.length
              ? `${BRAND} has checked ${market.local.length} ${st} source${market.local.length === 1 ? "" : "s"} and ${market.national.length} national source${market.national.length === 1 ? "" : "s"} that can show a building has a dated reason to buy ${trade.short} work: ${counts.download} you can download today, ${counts.lookup} you can look up one record at a time, and ${counts.request} the agency holds and releases on a public records request.`
              : `${BRAND} has not catalogued ${st} sources for ${trade.short} work yet, so this section shows no ${st} rows and no counts. Here is what exists nationally, today, for your trade.`}
          </p>

          {market.verifiedMd ? (
            <div className="rp-verified">
              <h3 className="os-h3">What {BRAND} has already read in Maryland.</h3>
              <p className="os-body">These are real records, opened and recounted {RECORDS_CHECKED}. Each line opens the record itself.</p>
              <div className="rp-stats">
                <div><strong>{usd(MD_BUDGET_TOTAL)}</strong><span>in elevator work funded across {MD_BUDGET_LINES.length} lines of Maryland&apos;s enacted FY2027 capital budget.</span></div>
                <div><strong>{INSPECTION_FACTS.montgomery[0].value}</strong><span>{INSPECTION_FACTS.montgomery[0].label}.</span></div>
                <div><strong>{INSPECTION_FACTS.montgomery[1].value}</strong><span>Montgomery County elevators that {INSPECTION_FACTS.montgomery[1].label}.</span></div>
                <div><strong>{INSPECTION_FACTS.montgomery[2].value}</strong><span>{INSPECTION_FACTS.montgomery[2].label}.</span></div>
              </div>
              <ul className="x-records rp-mdrows">
                {PUBLIC_RECORDS.map((r) => (
                  <li key={r.id}>
                    <b>{r.place}</b>
                    <em>{usd(r.amount)}</em>
                    <span>{REASON_LABEL[r.kind]}, {r.county}. {r.reason}{r.note ? ` ${r.note}` : ""}</span>
                    <a href={r.url} target="_blank" rel="noopener noreferrer">{r.sourceName}, {r.sourceWhere}</a>
                  </li>
                ))}
              </ul>
              <p className="os-fine">Inspection counts: {INSPECTION_FACTS.source} {INSPECTION_FACTS.window}. Totals only; inspection results have no per-building public link. <a className="rp-inline" href={INSPECTION_FACTS.url} target="_blank" rel="noopener noreferrer">{INSPECTION_FACTS.urlLabel}</a>.</p>
            </div>
          ) : (
            <div className="rp-callout">
              <p>
                {lead.state === "MD"
                  ? `The Maryland figures ${BRAND} has opened and recounted so far are elevator records. None are for ${trade.short} work yet, so we show no counts for your trade.`
                  : `${BRAND} has verified counts for Maryland elevators only so far (for example, ${INSPECTION_FACTS.montgomery[1].value} Montgomery County elevators that ${INSPECTION_FACTS.montgomery[1].label}). We have no verified counts for ${trade.short} work in ${st}, so we show none. Below is what exists to be read.`}
              </p>
            </div>
          )}

          {market.local.length ? (
            <>
              <h3 className="os-h3 rp-sub">{st}: records that signal a building is ready to buy</h3>
              <ul className="rp-recs">{market.local.map((r) => <RecordRow key={r.id} r={r} />)}</ul>
            </>
          ) : null}
          <h3 className="os-h3 rp-sub">National records for {trade.short} work</h3>
          <ul className="rp-recs">{market.national.map((r) => <RecordRow key={r.id} r={r} />)}</ul>
          <p className="os-fine rp-srcnote">
            Agency pages opened {CATALOG_CHECKED}. &ldquo;How often it updates&rdquo; is what each publisher states; where it states nothing, we say so.
            {otherStates.length ? ` Other states ${BRAND} has catalogued for ${trade.short} work: ${otherStates.join(", ")}.` : ""}
          </p>
        </div>
      </section>

      {/* 2. Online */}
      <section id="rp-online" className="rp-sec" aria-labelledby="rp-online-h">
        <div className="os-wrap">
          <p className="rp-num">02</p>
          <h2 id="rp-online-h" className="os-h2">Your business online: what a buyer and a search engine see.</h2>
          <p className="os-lead">A property manager checks your website and your Google listing before they return a call. This is what {host} showed us today.</p>

          <h3 className="os-h3 rp-sub">Site health</h3>
          {scan.state === "loading" && site.state === "loading" ? <Pending what={`Scanning ${host}. This usually takes under a minute.`} /> : null}
          {scan.state === "failed" ? <Failed title="The site scan did not finish." reason={`${scan.reason} So speed, certificate, Google listing and social results are not shown.`} /> : null}
          {online?.health.length ? <FindingList items={online.health} /> : null}

          <h3 className="os-h3 rp-sub">Search basics</h3>
          {site.state === "loading" ? <Pending what="Reading your homepage, robots.txt and sitemap." /> : null}
          {site.state === "failed" ? <Failed title="We could not read your homepage." reason={`${site.reason} So search basics and the positioning audit are not shown.`} /> : null}
          {online?.search.length ? <FindingList items={online.search} /> : null}

          <h3 className="os-h3 rp-sub">Google listing and social profiles</h3>
          {scan.state === "loading" ? <Pending what="Matching your Google listing." /> : null}
          {online?.profile.length ? <FindingList items={online.profile} /> : null}
          {scan.state === "failed" ? <p className="os-fine">Not shown: the site scan did not finish.</p> : null}
        </div>
      </section>

      {/* 3. Positioning */}
      <section id="rp-position" className="rp-sec" aria-labelledby="rp-position-h">
        <div className="os-wrap">
          <p className="rp-num">03</p>
          <h2 id="rp-position-h" className="os-h2">Positioning and marketing audit.</h2>
          <p className="os-lead">Seven questions every buyer asks of a vendor&apos;s homepage, answered from {host} itself. Each answer quotes your page or says exactly where we looked.</p>
          {site.state === "loading" ? <Pending what="Reading your homepage." /> : null}
          {site.state === "failed" ? <Failed title="We could not read your homepage." reason={site.reason} /> : null}
          {facts && positioning ? (
            <>
              {facts.opening.length ? (
                <div className="rp-opening">
                  <p className="rp-label">The first lines a visitor reads on your homepage</p>
                  {facts.opening.map((o, i) => <blockquote key={i}>&ldquo;{o}&rdquo;</blockquote>)}
                </div>
              ) : null}
              <FindingList items={positioning} />
              <p className="os-fine">We read the homepage only, as your server sends it, at {new Date(facts.readAt).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })} on {date}. Other pages may say more.</p>
            </>
          ) : null}
        </div>
      </section>

      {/* 4. Moves */}
      <section id="rp-moves" className="rp-sec rp-sec--accent" aria-labelledby="rp-moves-h">
        <div className="os-wrap">
          <p className="rp-num">04</p>
          <h2 id="rp-moves-h" className="os-h2">What {BRAND} would do first.</h2>
          <p className="os-lead">Three moves, each taken only from what this report found above.</p>
          {!plan ? <Pending what="Waiting for the scan and the homepage read to finish." /> : (
            <ol className="rp-moves">
              {plan.map((m, i) => (
                <li key={m.title}>
                  <span className="rp-move-n" aria-hidden="true">{i + 1}</span>
                  <div><h3>{m.title}</h3><p>{m.why}</p></div>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      {/* 5. Sales audit */}
      <section id="rp-sales" className="rp-sec rp-noprint-optional" aria-labelledby="rp-sales-h">
        <div className="os-wrap">
          <p className="rp-num">05</p>
          <h2 id="rp-sales-h" className="os-h2">Sales audit: six questions, your own answers.</h2>
          <p className="os-lead">Optional, about four minutes. The first read is plain arithmetic on the numbers you type, labeled as your answers. Nothing here is measured by us.</p>
          {!showAudit ? (
            <button type="button" className="os-btn os-btn--ghost rp-noprint" onClick={() => { setShowAudit(true); track("report_audit_open", {}); }}>
              Answer the six questions
              <span className="os-btn-arrow" aria-hidden="true"><ArrowRight size={18} strokeWidth={1.75} /></span>
            </button>
          ) : (
            <div className="rp-audit">
              <p className="rp-label">Your own answers</p>
              <EfficiencyAudit lead={auditLead} sourcePage="/report" />
            </div>
          )}
        </div>
      </section>

      {/* 6. Book */}
      <section id="rp-book" className="rp-book" aria-labelledby="rp-book-h">
        <div className="os-wrap">
          <div className="rp-book-in">
            <h2 id="rp-book-h" className="os-h2">{first}, see {coPossessive} own working demo, live.</h2>
            <p className="os-lead">
              On one call we walk you through a working {BRAND} demo built on your trade and your territory, and a full business, sales, marketing and positioning audit of {lead.company}.
            </p>
            {bookingUrl ? (
              <a className="os-btn rp-noprint" href={bookingUrl} target="_blank" rel="noopener noreferrer" onClick={() => track("book_call_click", { source: "/report" })}>
                Pick a time for my walkthrough
                <span className="os-btn-arrow" aria-hidden="true"><ArrowUpRight size={18} strokeWidth={1.75} /></span>
              </a>
            ) : (
              <p className="rp-book-fallback">
                We will email you two times for the walkthrough by the next business day. If you would rather not wait, call <a href={TEAM_PHONE_HREF}>{TEAM_PHONE_DISPLAY}</a> or write to <a href={`mailto:${TEAM_EMAIL}`}>{TEAM_EMAIL}</a>.
              </p>
            )}
            <p className="os-fine">This report is not stored by {BRAND}. Print it or save it as a PDF to keep it.</p>
          </div>
        </div>
      </section>
    </article>
  );
}
