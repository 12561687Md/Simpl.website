"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { z } from "zod";
import { track } from "../../lib/analytics";
import { TEAM_EMAIL } from "../../lib/os/site";
import { RELATIONS, STATES, TRADES, type RelationId, type TradeId } from "../../lib/os/report-catalog";
import type { SiteFacts } from "../../lib/report/site-read";
import type { ScanData } from "../../lib/report/findings";
import ReportView from "./ReportView";

/**
 * THE FREE MARKET REPORT (Matt, 2026-12-01): the lead magnet and the instant
 * demo. No "we will email you a link": the report opens on this page the
 * moment the form is sent.
 *
 *   1. The gate. One short form. The server validates it again, checks the
 *      honeypot, rate-limits by IP and saves the lead exactly where every other
 *      lead lands (/api/contact, sourcePage "/report"), with every field.
 *   2. The report opens at once. The public-record section is ready the moment
 *      it opens; the site scan (the production scanner, POST /scan/full,
 *      unchanged) and our read of the homepage (/api/report/site) fill in as
 *      they finish. If either fails, that section says so and the rest stands.
 *   3. The booking step at the end of the report.
 *
 * Nothing about the report is stored. It lives in this page until the visitor
 * leaves; they can print it or save it as a PDF.
 */

const SIMPL_API = process.env.NEXT_PUBLIC_SIMPL_API || "https://simpl-506452749067.us-east1.run.app";
const PHONE = /^[+]?[\d\s().-]{7,20}$/;

const schema = z.object({
  name: z.string().trim().min(2, "Tell us your name.").max(120, "That name is too long."),
  email: z.string().trim().email("Enter a valid work email.").max(200),
  phone: z.string().trim().regex(PHONE, "Enter a valid phone number."),
  company: z.string().trim().min(2, "Tell us your company.").max(160, "That company name is too long."),
  website: z
    .string()
    .trim()
    .min(4, "Enter your company's website, like yourcompany.com.")
    .max(200)
    .refine((v) => /^(https?:\/\/)?[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(v), "Enter your company's website, like yourcompany.com."),
  role: z.string().trim().min(2, "Tell us your role.").max(120, "That role is too long."),
  relation: z.string().min(1, "Pick the closest one."),
  trade: z.string().min(1, "Pick your trade."),
  state: z.string().min(2, "Pick your state."),
});
type Values = z.infer<typeof schema>;
type Errors = Partial<Record<keyof Values | "root", string>>;

export interface ReportLead {
  name: string;
  email: string;
  phone: string;
  company: string;
  website: string;
  role: string;
  relation: RelationId;
  trade: TradeId;
  state: string;
}

export type Load<T> = { state: "loading" } | { state: "done"; data: T } | { state: "failed"; reason: string };

export default function ReportFlow({ bookingUrl, intro, after }: { bookingUrl: string | null; intro: React.ReactNode; after: React.ReactNode }) {
  const uid = useId();
  const [v, setV] = useState<Values>({ name: "", email: "", phone: "", company: "", website: "", role: "", relation: "", trade: "", state: "" });
  const [hp, setHp] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [lead, setLead] = useState<ReportLead | null>(null);
  const [scan, setScan] = useState<Load<ScanData>>({ state: "loading" });
  const [site, setSite] = useState<Load<SiteFacts>>({ state: "loading" });
  const topRef = useRef<HTMLDivElement>(null);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setV((x) => ({ ...x, [k]: e.target.value }));

  // ?trade=elevator and ?state=MD can preselect from a link elsewhere on the site.
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const t = sp.get("trade");
    const s = (sp.get("state") || "").toUpperCase();
    setV((x) => ({
      ...x,
      trade: TRADES.some((tr) => tr.id === t) ? (t as string) : x.trade,
      state: STATES.some(([c]) => c === s) ? s : x.state,
    }));
  }, []);

  function start(l: ReportLead, token: string | null) {
    setLead(l);
    setScan({ state: "loading" });
    setSite({ state: "loading" });
    window.scrollTo({ top: 0, behavior: "auto" });

    // The production scanner, exactly as the archived scanner calls it.
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), 90_000);
    fetch(`${SIMPL_API}/scan/full`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: l.website }), signal: ac.signal })
      .then(async (r) => {
        if (!r.ok) {
          const d = await r.json().catch(() => ({}));
          throw new Error(r.status === 429 ? (typeof d.detail === "string" ? d.detail : "The scanner is busy right now.") : "The site scan could not finish.");
        }
        return r.json();
      })
      .then((d: ScanData) => setScan({ state: "done", data: d }))
      .catch((e) => setScan({ state: "failed", reason: e?.name === "AbortError" ? "The site scan did not finish within 90 seconds." : e instanceof Error ? e.message : "The site scan could not finish." }))
      .finally(() => clearTimeout(timer));

    if (!token) {
      setSite({ state: "failed", reason: "We could not start the read of your homepage." });
      return;
    }
    fetch("/api/report/site", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ website: l.website, token, trade: l.trade, company: l.company }) })
      .then(async (r) => {
        const d = await r.json().catch(() => ({}));
        if (!r.ok || !d.ok) throw new Error(d.error || "We could not read your homepage.");
        return d.facts as SiteFacts;
      })
      .then((f) => setSite(f.ok ? { state: "done", data: f } : { state: "failed", reason: f.reason || "We could not read your homepage." }))
      .catch((e) => setSite({ state: "failed", reason: e instanceof Error ? e.message : "We could not read your homepage." }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse(v);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as keyof Values;
        if (!next[k]) next[k] = issue.message;
      }
      setErrors(next);
      const first = Object.keys(next)[0];
      if (first) document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    setErrors({});
    setBusy(true);
    const l = { ...parsed.data } as ReportLead;
    const tradeLabel = TRADES.find((t) => t.id === l.trade)?.label;
    let res: Response;
    try {
      res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: l.name, email: l.email, phone: l.phone, company: l.company, website: l.website,
          role: l.role, relation: l.relation, trade: l.trade, state: l.state, industry: tradeLabel,
          service: "Free market report", sourcePage: "/report", hp,
        }),
      });
    } catch {
      setBusy(false);
      setErrors({ root: `Could not reach us. Check your connection and try again, or email ${TEAM_EMAIL}.` });
      return;
    }
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok || !data.success) {
      setErrors({ root: `${data.error || "Could not open your report."} You can also email ${TEAM_EMAIL}.` });
      return;
    }
    track("generate_lead", { source: "/report", trade: l.trade, state: l.state });
    start(l, typeof data.reportToken === "string" ? data.reportToken : null);
  }

  if (lead) {
    return (
      <div ref={topRef}>
        <ReportView lead={lead} scan={scan} site={site} bookingUrl={bookingUrl} />
      </div>
    );
  }

  const err = (k: keyof Errors) => (errors[k] ? <span className="os-error" id={`${uid}-${k}-err`} role="alert">{errors[k]}</span> : null);
  const a11y = (k: keyof Values) => ({ id: `${uid}-${k}`, "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined });

  return (
    <>
      <section className="rp-gate" aria-label="Get your market report">
        <div className="os-wrap rp-gate-grid">
          <div className="rp-gate-copy">{intro}</div>
          <div className="os-shell rp-gate-form">
            <div className="os-panel">
              <form className="os-form rp-form" onSubmit={onSubmit} noValidate>
                <p className="rp-form-title">Your details, then your report.</p>
                <div className="os-form-2">
                  <div className="os-field">
                    <label htmlFor={`${uid}-name`}>Your name</label>
                    <input type="text" autoComplete="name" value={v.name} onChange={set("name")} {...a11y("name")} />
                    {err("name")}
                  </div>
                  <div className="os-field">
                    <label htmlFor={`${uid}-role`}>Your role</label>
                    <input type="text" autoComplete="organization-title" placeholder="VP of Sales, Owner" value={v.role} onChange={set("role")} {...a11y("role")} />
                    {err("role")}
                  </div>
                </div>
                <div className="os-form-2">
                  <div className="os-field">
                    <label htmlFor={`${uid}-email`}>Work email</label>
                    <input type="email" inputMode="email" autoComplete="email" value={v.email} onChange={set("email")} {...a11y("email")} />
                    {err("email")}
                  </div>
                  <div className="os-field">
                    <label htmlFor={`${uid}-phone`}>Phone</label>
                    <input type="tel" inputMode="tel" autoComplete="tel" value={v.phone} onChange={set("phone")} {...a11y("phone")} />
                    {err("phone")}
                  </div>
                </div>
                <div className="os-form-2">
                  <div className="os-field">
                    <label htmlFor={`${uid}-company`}>Company</label>
                    <input type="text" autoComplete="organization" value={v.company} onChange={set("company")} {...a11y("company")} />
                    {err("company")}
                  </div>
                  <div className="os-field">
                    <label htmlFor={`${uid}-website`}>Company website</label>
                    <input type="text" inputMode="url" autoComplete="url" placeholder="yourcompany.com" value={v.website} onChange={set("website")} {...a11y("website")} />
                    {err("website")}
                  </div>
                </div>
                <div className="os-field">
                  <label htmlFor={`${uid}-relation`}>How you connect to this company</label>
                  <select value={v.relation} onChange={set("relation")} {...a11y("relation")}>
                    <option value="">Pick the closest one</option>
                    {RELATIONS.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
                  </select>
                  {err("relation")}
                </div>
                <div className="os-form-2">
                  <div className="os-field">
                    <label htmlFor={`${uid}-trade`}>Trade</label>
                    <select value={v.trade} onChange={set("trade")} {...a11y("trade")}>
                      <option value="">Pick your trade</option>
                      {TRADES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
                    </select>
                    {err("trade")}
                  </div>
                  <div className="os-field">
                    <label htmlFor={`${uid}-state`}>Main state or territory</label>
                    <select value={v.state} onChange={set("state")} {...a11y("state")}>
                      <option value="">Pick a state</option>
                      {STATES.map(([c, n]) => <option key={c} value={c}>{n}</option>)}
                    </select>
                    {err("state")}
                  </div>
                </div>

                {/* Honeypot: hidden from people and screen readers. */}
                <div className="rp-hp" aria-hidden="true">
                  <label htmlFor={`${uid}-hp`}>Leave this empty</label>
                  <input id={`${uid}-hp`} type="text" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
                </div>

                {errors.root ? <div className="os-notice" role="alert">{errors.root}</div> : null}

                <div>
                  <button type="submit" className="os-btn" disabled={busy}>
                    {busy ? "Opening your report..." : "Open my market report"}
                    <span className="os-btn-arrow" aria-hidden="true"><ArrowRight size={18} strokeWidth={1.75} /></span>
                  </button>
                </div>
                <p className="os-fine">
                  Your report opens on this page the moment you send this. We never sell or share your details. <a href="/privacy#report" className="rp-inline">How we use them</a>.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
      {after}
    </>
  );
}
