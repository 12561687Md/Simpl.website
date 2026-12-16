"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, Check, Mail, Phone } from "lucide-react";
import { track } from "../../lib/analytics";
import { BRAND, CONSULT, TEAM_EMAIL, TEAM_PHONE_DISPLAY, TEAM_PHONE_HREF } from "../../lib/os/site";

/**
 * The lead form above the footer on every page (Matt, 2026-12-07). Posts to
 * /api/contact as sourcePage "/contact"; the server validates every field
 * (zod schema, length caps, honeypot, rate limit). Nothing secret lives here.
 * The page it was sent from rides along in the message so the team sees it.
 */

const INTERESTS = ["Growth: find more work", "Operations: run leaner", "Enterprise: both, our brand", "Not sure yet"] as const;

type Errors = Partial<Record<"name" | "email" | "phone" | "root", string>>;

/** The form card alone (state and submit). Used by LeadForm and by page rails. */
export function LeadFormCard({ idPrefix = "lf" }: { idPrefix?: string }) {
  const path = usePathname() || "/";
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) || "").trim();
    const name = v("name"), email = v("email"), phone = v("phone");
    const next: Errors = {};
    if (name.length < 2) next.name = "Tell us your name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter a valid email address.";
    if (phone && !/^[+]?[\d\s().-]{7,20}$/.test(phone)) next.phone = "Enter a valid phone number.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setBusy(true);
    let res: Response;
    try {
      res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name, email, phone,
          company: v("company"),
          industry: v("sells").slice(0, 80),
          service: v("interest"),
          message: [v("message"), `Sent from ${path}`].filter(Boolean).join("\n\n"),
          sourcePage: "/contact",
          hp: v("website_url"),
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
      setErrors({ root: `${data.error || "Could not send that."} You can also email ${TEAM_EMAIL}.` });
      return;
    }
    track("generate_lead", { source: "/contact", page: path });
    setDone(name.split(/\s+/)[0]);
  }

  return (
  <div className="lf-card">
    {done ? (
      <div className="lf-done" role="status">
        <span className="lf-done-ic"><Check size={22} aria-hidden="true" /></span>
        <h3>Thanks, {done}. It is with our team.</h3>
        <p>Look for an email from {TEAM_EMAIL} within one business day. Want a time now?</p>
        <a className="os-btn" href={CONSULT.href}>{CONSULT.label}<span className="os-btn-arrow" aria-hidden="true"><ArrowRight size={18} strokeWidth={1.75} /></span></a>
      </div>
    ) : (
      <form className="lf-form" onSubmit={onSubmit} noValidate>
        <div className="lf-row">
          <label className="lf-f"><span>Name</span>
            <input name="name" autoComplete="name" required maxLength={120} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${idPrefix}-e-name` : undefined} />
            {errors.name ? <em id={`${idPrefix}-e-name`}>{errors.name}</em> : null}
          </label>
          <label className="lf-f"><span>Company</span>
            <input name="company" autoComplete="organization" maxLength={160} />
          </label>
        </div>
        <div className="lf-row">
          <label className="lf-f"><span>Email</span>
            <input name="email" type="email" autoComplete="email" required maxLength={200} aria-invalid={!!errors.email} aria-describedby={errors.email ? `${idPrefix}-e-email` : undefined} />
            {errors.email ? <em id={`${idPrefix}-e-email`}>{errors.email}</em> : null}
          </label>
          <label className="lf-f"><span>Phone <small>(optional)</small></span>
            <input name="phone" type="tel" autoComplete="tel" maxLength={20} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${idPrefix}-e-phone` : undefined} />
            {errors.phone ? <em id={`${idPrefix}-e-phone`}>{errors.phone}</em> : null}
          </label>
        </div>
        <div className="lf-row">
          <label className="lf-f"><span>What does your company sell?</span>
            <input name="sells" placeholder="Elevator service, fire alarms" maxLength={80} />
          </label>
          <label className="lf-f"><span>What can we help with?</span>
            <select name="interest" defaultValue={INTERESTS[0]}>
              {INTERESTS.map((i) => <option key={i}>{i}</option>)}
            </select>
          </label>
        </div>
        <label className="lf-f"><span>Anything we should know? <small>(optional)</small></span>
          <textarea name="message" rows={3} maxLength={2000} />
        </label>
        {/* Honeypot: hidden from people, filled by bots. */}
        <div className="lf-hp" aria-hidden="true">
          <label>Website<input name="website_url" tabIndex={-1} autoComplete="off" /></label>
        </div>
        {errors.root ? <p className="lf-err" role="alert">{errors.root}</p> : null}
        <button type="submit" className="os-btn lf-submit" disabled={busy}>
          {busy ? "Sending..." : "Get my call with the team"}
          <span className="os-btn-arrow" aria-hidden="true"><ArrowRight size={18} strokeWidth={1.75} /></span>
        </button>
        <p className="lf-fine">We reply within one business day. {BRAND} never sells your information.</p>
      </form>
    )}
  </div>
  );
}

/** The pitch beside the form: heading, three points, phone and email. */
export function LeadFormCopy({ headingId = "lf-h" }: { headingId?: string }) {
  return (
  <div className="lf-copy">
    <h2 id={headingId} className="os-h2">Tell us what you sell. <span className="x-hl">We will show you who is about to buy it.</span></h2>
    <p className="x-lede">Send the form and our team replies within one business day with a time for a 30 minute call. No slides, no pressure.</p>
    <ul className="lf-points">
      <li><Check size={16} aria-hidden="true" /> A look at the buildings in your territory with a reason to buy</li>
      <li><Check size={16} aria-hidden="true" /> The hours we can take off your team, in plain numbers</li>
      <li><Check size={16} aria-hidden="true" /> A one-page plan, yours to keep</li>
    </ul>
    <div className="lf-direct">
      <a href={TEAM_PHONE_HREF}><Phone size={16} aria-hidden="true" /> {TEAM_PHONE_DISPLAY}</a>
      <a href={`mailto:${TEAM_EMAIL}`}><Mail size={16} aria-hidden="true" /> {TEAM_EMAIL}</a>
    </div>
  </div>
  );
}

/**
 * The lead form above the footer on every page (Matt, 2026-12-07). Posts to
 * /api/contact; see LeadFormCard.
 */
export default function LeadForm() {
  return (
    <section className="os lf" aria-labelledby="lf-h">
      {/* No photo here (round 6 rule: at most one image per page, and this
          form sits on every page). A coded grid carries the texture instead. */}
      <div className="lf-bg" aria-hidden="true" />
      <div className="os-wrap lf-grid">
        <LeadFormCopy />
        <LeadFormCard />
      </div>
    </section>
  );
}
