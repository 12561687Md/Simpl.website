"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import type { Lead } from "./GetStarted";
import { parsePicks, type SystemPick } from "../../lib/os/picks";
import { BRAND, TEAM_EMAIL } from "../../lib/os/site";
import { track } from "../../lib/analytics";

/**
 * The Simpl Business Efficiency Audit: six questions, one per screen, big tap
 * targets. These are six of the fifteen questions asked on every discovery call
 * (docs/strategy/SIMPL_OS_FRAMEWORK.md, section 13).
 *
 * WHAT THE RESULT IS ALLOWED TO SAY. The hours on the result screen are plain
 * arithmetic on the visitor's own numbers, and the math is printed. It never
 * invents a benchmark, never claims a saving, and never estimates dollars. The
 * "start with" line comes from a fixed rules table, not a model.
 *
 * The visitor's name, company and email come from the one form on
 * /get-started (GetStarted.tsx), so this never asks for them again. The answers
 * are sent with those details when the visitor presses "Send my answers".
 */

const CALL_METHODS = [
  { id: "memory", label: "From memory and old lists" },
  { id: "crm", label: "A CRM list nobody fully trusts" },
  { id: "inbound", label: "We mostly wait for the phone to ring" },
  { id: "marketing", label: "Leads from marketing or a list we buy" },
  { id: "works", label: "We have a system and it works" },
];

const TASKS = [
  { id: "reports", label: "Writing reports after jobs", first: "Field reports", offer: "Operations", state: "Ready now" },
  { id: "calls", label: "Answering, sorting and logging calls", first: "The front desk and tickets", offer: "Operations", state: "Ready now, in pilot" },
  { id: "followups", label: "Following up and updating the CRM", first: "Accounts, notes and next tasks pushed into your CRM", offer: "Growth", state: "Ready now" },
  { id: "finding", label: "Working out who to call and why", first: "A morning call list with the reason and the record", offer: "Growth", state: "Ready now" },
  { id: "numbers", label: "Pulling numbers together for the owner", first: "The morning brief", offer: "Operations", state: "Ready now" },
  { id: "deadlines", label: "Chasing renewals, inspections and certificates", first: "Deadlines and renewals", offer: "Operations", state: "Built with you" },
] as const;

const COPIES = [
  "Job notes into reports",
  "Calls and voicemails into tickets",
  "Leads and call notes into the CRM",
  "Spreadsheets into invoices or quotes",
  "The same customer details into two systems",
  "Nothing. Our systems are connected.",
];

const SOFTWARE = ["Salesforce", "HubSpot", "GoHighLevel", "FieldBoss", "ServiceTitan", "Jira", "QuickBooks", "Spreadsheets", "No CRM yet"];

const MISTAKES = [
  { id: "handoffs", label: "Handoffs between the office and the field" },
  { id: "followups", label: "Follow-ups that never happen" },
  { id: "deadlines", label: "Deadlines, renewals and inspections" },
  { id: "billing", label: "Quotes and billing" },
  { id: "afterhours", label: "After-hours and overflow calls" },
];

const TOTAL = 6;
const WEEKS = 48;

function num(s: string): number {
  const n = Number(String(s).replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) && n >= 0 && n <= 10000 ? n : 0;
}
const fmt = (n: number) => (Math.round(n * 10) / 10).toLocaleString("en-US");

function Radio({ options, value, onChange, label }: { options: readonly { id: string; label: string }[]; value: string; onChange: (id: string) => void; label: string }) {
  return (
    <div className="os-picks" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} type="button" role="radio" aria-checked={value === o.id} className="os-pick os-pick--radio" onClick={() => onChange(o.id)}>
          <span className="os-pick-box" aria-hidden="true">{value === o.id ? <Check size={15} strokeWidth={2.5} /> : null}</span>
          <span>{o.label}</span>
        </button>
      ))}
    </div>
  );
}

function Multi({ options, value, onChange, label }: { options: string[]; value: string[]; onChange: (v: string[]) => void; label: string }) {
  return (
    <div className="os-picks" role="group" aria-label={label}>
      {options.map((o) => {
        const on = value.includes(o);
        return (
          <button key={o} type="button" aria-pressed={on} className="os-pick" onClick={() => onChange(on ? value.filter((x) => x !== o) : [...value, o])}>
            <span className="os-pick-box" aria-hidden="true">{on ? <Check size={15} strokeWidth={2.5} /> : null}</span>
            <span>{o}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function EfficiencyAudit({ lead, sourcePage = "/get-started" }: { lead: Lead; sourcePage?: "/get-started" | "/report" }) {
  const [step, setStep] = useState(0);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sendError, setSendError] = useState("");
  const [picks, setPicks] = useState<SystemPick[]>([]);
  const [callMethod, setCallMethod] = useState("");
  const [task, setTask] = useState("");
  const [people, setPeople] = useState("");
  const [hoursEach, setHoursEach] = useState("");
  const [copies, setCopies] = useState<string[]>([]);
  const [reportsWeek, setReportsWeek] = useState("");
  const [reportHours, setReportHours] = useState("");
  const [software, setSoftware] = useState<string[]>([]);
  const [otherSoftware, setOtherSoftware] = useState("");
  const [mistake, setMistake] = useState("");
  const top = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  // Picks handed over from "Build your system". Read from the address bar on
  // mount so the page needs no Suspense boundary. Only known ids survive.
  useEffect(() => {
    setPicks(parsePicks(new URLSearchParams(window.location.search).get("picks")));
  }, []);

  function go(next: number) {
    if (!started.current) { started.current = true; track("audit_start", {}); }
    setStep(next);
    // Keep the question in view on phones, where the previous screen was longer.
    // Only when the card's top has scrolled out of sight, so nothing jumps on a
    // desktop where the whole card is already on screen.
    const el = top.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start", behavior: "auto" });
  }

  const taskRow = TASKS.find((t) => t.id === task);
  const taskHours = num(people) * num(hoursEach);
  const reportsTotal = num(reportsWeek) * num(reportHours);

  const plan = useMemo(() => {
    const wantsGrowth = callMethod !== "" && callMethod !== "works";
    const offer: "Growth" | "Operations" = taskRow?.offer || (wantsGrowth ? "Growth" : "Operations");
    const opsSignal = reportsTotal > 0 || mistake === "afterhours" || mistake === "deadlines";
    const also = offer === "Operations" && wantsGrowth ? "Growth" : offer === "Growth" && opsSignal ? "Operations" : null;
    return { wantsGrowth, offer, also };
  }, [callMethod, taskRow, reportsTotal, mistake]);

  const softwareList = [...software, otherSoftware.trim()].filter(Boolean);

  // Plain-text copy of the answers, sent with the contact details.
  const context = [
    "EFFICIENCY AUDIT ANSWERS",
    `1. Who to call each morning: ${CALL_METHODS.find((c) => c.id === callMethod)?.label || "(not answered)"}`,
    `2. Biggest repeat task: ${taskRow?.label || "(not answered)"}${taskHours ? ` | ${fmt(num(people))} people x ${fmt(num(hoursEach))} hours a week = ${fmt(taskHours)} hours a week` : ""}`,
    `3. Copied by hand: ${copies.length ? copies.join("; ") : "(not answered)"}`,
    `4. Reports: ${reportsTotal ? `${fmt(num(reportsWeek))} a week x ${fmt(num(reportHours))} hours = ${fmt(reportsTotal)} hours a week` : "(not answered)"}`,
    `5. Software today: ${softwareList.length ? softwareList.join(", ") : "(not answered)"}`,
    `6. Where mistakes happen: ${MISTAKES.find((m) => m.id === mistake)?.label || "(not answered)"}`,
    picks.length ? `Picked on the site: ${picks.map((p) => p.problem).join(" | ")}` : "",
    `First read shown on screen: start with "${taskRow?.first || "to be decided on the call"}"; fits ${plan.offer}${plan.also ? `, then ${plan.also}` : ""}.`,
  ].filter(Boolean).join("\n");

  async function send() {
    setSending(true);
    setSendError("");
    let res: Response;
    try {
      res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: lead.name,
          company: lead.company,
          email: lead.email,
          industry: lead.industry,
          wants: lead.wants,
          message: context.slice(0, 6000),
          service: "Efficiency audit answers",
          sourcePage,
          // The lead already got their confirmation from step 1.
          followUp: true,
        }),
      });
    } catch {
      setSending(false);
      setSendError(`Could not reach us. Check your connection and try again, or email ${TEAM_EMAIL}.`);
      return;
    }
    const data = await res.json().catch(() => ({}));
    setSending(false);
    if (!res.ok || !data.success) {
      setSendError(`${data.error || "Could not send that."} You can also email ${TEAM_EMAIL}.`);
      return;
    }
    track("audit_complete", { offer: plan.offer });
    setSent(true);
  }

  const canNext = [callMethod !== "", task !== "", true, true, true, mistake !== ""][step] ?? true;

  const questions = [
    {
      q: "How does your team decide who to call each morning?",
      body: <Radio options={CALL_METHODS} value={callMethod} onChange={setCallMethod} label="How your team decides who to call" />,
    },
    {
      q: "What repeat task takes the biggest share of your team's week?",
      body: (
        <>
          <Radio options={TASKS} value={task} onChange={setTask} label="The biggest repeat task" />
          <div className="os-form-2">
            <div className="os-field">
              <label htmlFor="au-people">How many people do it?</label>
              <input id="au-people" inputMode="numeric" value={people} onChange={(e) => setPeople(e.target.value)} placeholder="For example, 4" />
            </div>
            <div className="os-field">
              <label htmlFor="au-hours">Hours a week, each?</label>
              <input id="au-hours" inputMode="decimal" value={hoursEach} onChange={(e) => setHoursEach(e.target.value)} placeholder="For example, 5" />
            </div>
          </div>
          <p className="os-fine">Your best guess is fine. We use your numbers, not ours.</p>
        </>
      ),
    },
    {
      q: "What do your people copy by hand from one place to another?",
      body: <Multi options={COPIES} value={copies} onChange={setCopies} label="Things copied by hand. Pick any." />,
    },
    {
      q: "How many reports does your team write by hand?",
      body: (
        <>
          <div className="os-form-2">
            <div className="os-field">
              <label htmlFor="au-reports">Reports a week</label>
              <input id="au-reports" inputMode="numeric" value={reportsWeek} onChange={(e) => setReportsWeek(e.target.value)} placeholder="For example, 8" />
            </div>
            <div className="os-field">
              <label htmlFor="au-rhours">Hours each</label>
              <input id="au-rhours" inputMode="decimal" value={reportHours} onChange={(e) => setReportHours(e.target.value)} placeholder="For example, 1.5" />
            </div>
          </div>
          <p className="os-fine">Job reports, inspection reports, weekly updates for the owner. If the answer is none, leave both empty.</p>
        </>
      ),
    },
    {
      q: "What software does your team use today?",
      body: (
        <>
          <Multi options={SOFTWARE} value={software} onChange={setSoftware} label="Software you use today. Pick any." />
          <div className="os-field">
            <label htmlFor="au-other">Anything else?</label>
            <input id="au-other" value={otherSoftware} maxLength={120} onChange={(e) => setOtherSoftware(e.target.value)} placeholder="Name it here" />
          </div>
        </>
      ),
    },
    {
      q: "Where do mistakes happen most?",
      body: <Radio options={MISTAKES} value={mistake} onChange={setMistake} label="Where mistakes happen most" />,
    },
  ];

  return (
    <div className="os-audit" ref={top} style={{ scrollMarginTop: 96 }}>
      <div className="os-shell">
        <div className="os-panel">
          {step < TOTAL ? (
            <div className="os-audit-card">
              <div className="os-audit-progress">
                <span>Question {step + 1} of {TOTAL}</span>
                <span className="os-audit-dots" aria-hidden="true">
                  {Array.from({ length: TOTAL }).map((_, i) => <span key={i} data-on={i <= step} />)}
                </span>
              </div>
              <div key={step} className="os-enter" style={{ display: "grid", gap: 22 }}>
                <h2 className="os-audit-q">{questions[step].q}</h2>
                {questions[step].body}
              </div>
              <div className="os-audit-nav">
                {step > 0 ? <button type="button" className="os-back" onClick={() => go(step - 1)}>Back</button> : <span />}
                <button type="button" className="os-btn" disabled={!canNext} style={!canNext ? { cursor: "not-allowed" } : undefined} onClick={() => go(step + 1)}>
                  {step === TOTAL - 1 ? "Show my first read" : "Next"}
                  <span className="os-btn-arrow" aria-hidden="true"><ArrowRight size={18} strokeWidth={1.75} /></span>
                </button>
              </div>
              {!canNext ? <p className="os-fine" role="status">Pick one to continue.</p> : null}
            </div>
          ) : (
            <div className="os-audit-card os-enter">
              <div className="os-audit-progress">
                <span>Your first read</span>
                <button type="button" className="os-back" onClick={() => go(TOTAL - 1)}>Change an answer</button>
              </div>
              <h2 className="os-audit-q">Here is what your answers say.</h2>

              <ul className="os-plan" style={{ border: "1px solid var(--rule)", borderRadius: 12 }}>
                <li>
                  <h3>Start with</h3>
                  <p>{taskRow ? `${taskRow.first}.` : "We will pick the first workflow together on the call."}</p>
                  {taskRow ? <span className="os-fine">{taskRow.offer}. {taskRow.state}.</span> : null}
                </li>
                {plan.wantsGrowth ? (
                  <li>
                    <h3>For your sales team</h3>
                    <p>A morning call list: who to call, why now, and the proof behind the reason.</p>
                  </li>
                ) : null}
                {taskHours > 0 ? (
                  <li>
                    <h3>The hours in that task, from your numbers</h3>
                    <p className="os-math">
                      {fmt(num(people))} people x {fmt(num(hoursEach))} hours a week = <strong>{fmt(taskHours)} hours a week</strong>, or {fmt(taskHours * WEEKS)} hours over {WEEKS} working weeks.
                    </p>
                  </li>
                ) : null}
                {reportsTotal > 0 ? (
                  <li>
                    <h3>The hours in report writing, from your numbers</h3>
                    <p className="os-math">
                      {fmt(num(reportsWeek))} reports a week x {fmt(num(reportHours))} hours each = <strong>{fmt(reportsTotal)} hours a week</strong>, or {fmt(reportsTotal * WEEKS)} hours over {WEEKS} working weeks.
                    </p>
                  </li>
                ) : null}
                {softwareList.length ? (
                  <li>
                    <h3>We would connect to</h3>
                    <p>{softwareList.join(", ")}.</p>
                  </li>
                ) : null}
                <li>
                  <h3>The offer this fits</h3>
                  <p>
                    {BRAND} {plan.offer}{plan.also ? `, with ${plan.also} as the second step. Together they are ${BRAND} Enterprise.` : "."}
                  </p>
                </li>
              </ul>

              <p className="os-fine">
                These hours are your own numbers multiplied out. They are the size of the work, not a promise of what comes back. Your one-page plan says what we would build first and how we would measure it.
              </p>

              <div style={{ display: "grid", gap: 14, paddingTop: 10, borderTop: "1px solid var(--rule)" }}>
                {sent ? (
                  <div className="os-notice os-notice--ok" role="status" aria-live="polite" style={{ marginTop: 14 }}>
                    <strong style={{ display: "block", fontSize: "var(--fs-1)", marginBottom: 6 }}>Sent. Your build plan comes back by the next business day.</strong>
                    It goes to {lead.email}. A real person reads every audit, and the quote follows on a short call.
                  </div>
                ) : (
                  <>
                    <h2 className="os-h3" style={{ marginTop: 14 }}>Send these answers for your one-page build plan and quote.</h2>
                    {sendError ? <div className="os-notice" role="alert">{sendError}</div> : null}
                    <div>
                      <button type="button" className="os-btn" disabled={sending} onClick={send}>
                        {sending ? "Sending..." : "Send my answers"}
                        <span className="os-btn-arrow" aria-hidden="true"><ArrowRight size={18} strokeWidth={1.75} /></span>
                      </button>
                    </div>
                    <p className="os-fine">They go to the {BRAND} team with the details you already gave us ({lead.email}). No second form.</p>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
