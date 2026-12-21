"use client";

import { useEffect, useId, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Clock, ShieldCheck, UserRound } from "lucide-react";
import { z } from "zod";
import EfficiencyAudit from "./EfficiencyAudit";
import { track } from "../../lib/analytics";
import { BRAND, CATEGORY, TEAM_EMAIL, TEAM_PHONE_DISPLAY, TEAM_PHONE_HREF } from "../../lib/os/site";

/**
 * THE ONE FORM. (Matt, 2026-11-30.)
 *
 * One short form gates all three things a visitor can ask for: the free demo,
 * the free efficiency audit, and a call. Nothing else on the site collects a
 * lead, and the demo itself is never linked or embedded on a public page: Matt
 * sends each prospect their demo link himself.
 *
 *   Step 1 (required)   name, company, work email, industry, and what they want.
 *   Step 2              what happens next: the demo link is on its way, the
 *                       booking link for the call, and the six audit questions,
 *                       which are optional and can be answered right here.
 *
 * The server validates everything again (app/api/contact/route.ts), rate-limits
 * by IP and escapes every value. This form's own checks are a convenience.
 */

export const INDUSTRIES = [
  "Elevator service and modernization",
  "IT, network and low voltage",
  "Life safety and senior living technology",
  "Concrete scanning and utility locating",
  "Fire and security",
  "HVAC and mechanical",
  "Other building services",
  "Something else",
] as const;

// The market report moved to its own instant page, /report (2026-12-01), so it
// is no longer one of the choices here. The server still accepts "demo" for
// any older caller.
const WANTS = [
  { id: "audit", label: "The free efficiency audit", note: "Six questions, then a one-page build plan and a quote." },
  { id: "call", label: "A call", note: "Pick a time that suits you." },
] as const;
type WantId = (typeof WANTS)[number]["id"] | "demo";

const schema = z.object({
  name: z.string().trim().min(2, "Tell us your name.").max(120, "That name is too long."),
  company: z.string().trim().min(2, "Tell us your company.").max(160, "That company name is too long."),
  email: z.string().trim().email("Enter a valid work email.").max(200),
  industry: z.string().min(1, "Pick the closest one."),
});
type Values = z.infer<typeof schema>;
type Errors = Partial<Record<keyof Values | "wants" | "root", string>>;

export interface Lead {
  name: string;
  company: string;
  email: string;
  industry: string;
  wants: WantId[];
}

export default function GetStarted({ bookingUrl }: { bookingUrl: string | null }) {
  const uid = useId();
  const [values, setValues] = useState<Values>({ name: "", company: "", email: "", industry: "" });
  const [wants, setWants] = useState<WantId[]>(["audit", "call"]);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [lead, setLead] = useState<Lead | null>(null);
  const [showAudit, setShowAudit] = useState(false);

  // A button elsewhere on the site can ask for one thing: ?want=demo, audit or
  // call. That one is ticked and the other two are left for the visitor to add.
  useEffect(() => {
    const w = new URLSearchParams(window.location.search).get("want");
    if (w === "audit" || w === "call") setWants([w]);
  }, []);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));
  const toggle = (id: WantId) => setWants((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  function finish(l: Lead) {
    setLead(l);
    setShowAudit(l.wants.includes("audit"));
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse(values);
    const next: Errors = {};
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Values;
        if (!next[key]) next[key] = issue.message;
      }
    }
    if (wants.length === 0) next.wants = "Pick at least one.";
    if (!parsed.success || wants.length === 0) { setErrors(next); return; }
    setErrors({});
    setBusy(true);

    const l: Lead = { ...parsed.data, wants };
    let res: Response;
    try {
      res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: l.name, company: l.company, email: l.email, industry: l.industry, wants: l.wants, sourcePage: "/get-started" }),
      });
    } catch {
      setBusy(false);
      setErrors({ root: `Could not reach us. Check your connection and try again, or email ${TEAM_EMAIL}.` });
      return;
    }
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok || !data.success) {
      setErrors({ root: `${data.error || "Could not send that."} You can also email ${TEAM_EMAIL}.` });
      return;
    }
    track("generate_lead", { source: "/get-started", wants: l.wants.join(",") });
    finish(l);
  }

  /* ── Step 2: what happens next ───────────────────────────────────────── */
  if (lead) {
    const first = lead.name.trim().split(/\s+/)[0];
    return (
      <div className="os-start">
        <div className="os-start-head">
          <h1 className="os-h1" style={{ fontSize: "var(--fs-2)" }}>Thanks, {first}. Here is what happens next.</h1>
          <p className="os-lead">We have your details. A real person reads every one of these.</p>
        </div>

        <ol className="os-next">
          {lead.wants.includes("demo") ? (
            <li>
              <span className="os-next-n" aria-hidden="true"><Check size={18} strokeWidth={2} /></span>
              <div>
                <h2 className="os-h3">Your private demo link is on its way.</h2>
                <p>A person on our team sends it to {lead.email} by the next business day. It is private to you.</p>
              </div>
            </li>
          ) : null}

          {lead.wants.includes("call") ? (
            <li>
              <span className="os-next-n" aria-hidden="true"><ArrowRight size={18} strokeWidth={2} /></span>
              <div>
                <h2 className="os-h3">Book your call.</h2>
                {bookingUrl ? (
                  <>
                    <p>Pick a time that suits you. It takes a minute.</p>
                    <a className="os-btn" href={bookingUrl} target="_blank" rel="noopener noreferrer" onClick={() => track("book_call_click", {})}>
                      Pick a time
                      <span className="os-btn-arrow" aria-hidden="true"><ArrowUpRight size={18} strokeWidth={1.75} /></span>
                    </a>
                  </>
                ) : (
                  <p>
                    We will email you two times by the next business day. If you would rather not wait, call <a href={TEAM_PHONE_HREF}>{TEAM_PHONE_DISPLAY}</a> or write to <a href={`mailto:${TEAM_EMAIL}`}>{TEAM_EMAIL}</a>.
                  </p>
                )}
              </div>
            </li>
          ) : null}

          <li>
            <span className="os-next-n" aria-hidden="true"><ArrowRight size={18} strokeWidth={2} /></span>
            <div>
              <h2 className="os-h3">{lead.wants.includes("audit") ? "Your efficiency audit: six questions." : "Optional: six questions that make the first call count."}</h2>
              <p>About four minutes. You see a first read right away, built from your own numbers. Your one-page build plan and quote follow by the next business day.</p>
              {!showAudit ? (
                <button type="button" className="os-btn os-btn--ghost" onClick={() => setShowAudit(true)}>
                  Answer the six questions
                  <span className="os-btn-arrow" aria-hidden="true"><ArrowRight size={18} strokeWidth={1.75} /></span>
                </button>
              ) : null}
            </div>
          </li>
        </ol>

        {showAudit ? <EfficiencyAudit lead={lead} /> : null}
      </div>
    );
  }

  /* ── Step 1: the short form ──────────────────────────────────────────── */
  const err = (k: keyof Errors) => (errors[k] ? <span className="os-error" id={`${uid}-${k}-err`} role="alert">{errors[k]}</span> : null);

  return (
    <div className="os-start">
      <div className="os-start-head">
        <h1 className="os-h1">Get your free efficiency audit, or a call.</h1>
        <p className="os-lead">
          One short form. Tick what you want: the free efficiency audit, a call, or both. A real person replies by the next business day.
        </p>
        <ul className="gs-trust" aria-label="What to expect">
          <li><Clock size={16} strokeWidth={1.75} aria-hidden="true" />About a minute</li>
          <li><UserRound size={16} strokeWidth={1.75} aria-hidden="true" />A real person replies</li>
          <li><ShieldCheck size={16} strokeWidth={1.75} aria-hidden="true" />Never sold or shared</li>
        </ul>
      </div>
      <div className="os-shell">
        <div className="os-panel">
          <div className="gs-step" aria-hidden="true"><span>Step 1 of 2</span><span>Your details</span><i><b /></i></div>
          <form className="os-form os-start-form" onSubmit={onSubmit} noValidate>
            <div className="os-form-2">
              <div className="os-field">
                <label htmlFor={`${uid}-name`}>Your name</label>
                <input id={`${uid}-name`} type="text" autoComplete="name" placeholder="Jane Smith" value={values.name} onChange={set("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${uid}-name-err` : undefined} />
                {err("name")}
              </div>
              <div className="os-field">
                <label htmlFor={`${uid}-company`}>Company</label>
                <input id={`${uid}-company`} type="text" autoComplete="organization" placeholder="Your company" value={values.company} onChange={set("company")} aria-invalid={!!errors.company} aria-describedby={errors.company ? `${uid}-company-err` : undefined} />
                {err("company")}
              </div>
            </div>
            <div className="os-form-2">
              <div className="os-field">
                <label htmlFor={`${uid}-email`}>Work email</label>
                <input id={`${uid}-email`} type="email" inputMode="email" autoComplete="email" placeholder="jane@company.com" value={values.email} onChange={set("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? `${uid}-email-err` : undefined} />
                {err("email")}
              </div>
              <div className="os-field">
                <label htmlFor={`${uid}-industry`}>Industry</label>
                <select id={`${uid}-industry`} value={values.industry} onChange={set("industry")} aria-invalid={!!errors.industry} aria-describedby={errors.industry ? `${uid}-industry-err` : undefined}>
                  <option value="">Pick the closest one</option>
                  {INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}
                </select>
                {err("industry")}
              </div>
            </div>

            <fieldset className="os-wants">
              <legend className="os-label">What would you like?</legend>
              <div className="os-wants-grid">
                {WANTS.map((w) => {
                  const on = wants.includes(w.id);
                  return (
                    <button key={w.id} type="button" className="os-pick" aria-pressed={on} onClick={() => toggle(w.id)}>
                      <span className="os-pick-box" aria-hidden="true">{on ? <Check size={15} strokeWidth={2.5} /> : null}</span>
                      <span>{w.label}<small>{w.note}</small></span>
                    </button>
                  );
                })}
              </div>
              {err("wants")}
            </fieldset>

            {errors.root ? (
              <div className="os-notice" role="alert">
                {errors.root}
                {/* Localhost has no database, so the send fails there. This lets
                    the next step be reviewed anyway. It is never in a real build. */}
                {process.env.NODE_ENV !== "production" ? (
                  <>
                    {" "}
                    <button type="button" className="os-back" style={{ padding: 0 }} onClick={() => finish({ ...values, wants })}>
                      Localhost only: preview the next step
                    </button>
                  </>
                ) : null}
              </div>
            ) : null}

            <div className="gs-submit">
              <button type="submit" className="os-btn" disabled={busy}>
                {busy ? "Sending..." : "Get started"}
                <span className="os-btn-arrow" aria-hidden="true"><ArrowRight size={18} strokeWidth={1.75} /></span>
              </button>
            </div>
            <p className="os-fine">One form for the audit and a call. {BRAND} replies by the next business day and never sells or shares your details.</p>
          </form>
        </div>
      </div>
    </div>
  );
}
