"use client";

import { useId, useState } from "react";
import { ArrowRight } from "lucide-react";
import { z } from "zod";
import { track } from "../../lib/analytics";
import { TEAM_EMAIL } from "../../lib/os/site";

const PHONE_REGEX = /^[+]?[\d\s().-]{7,20}$/;

/** Mirrors the server's schema in app/api/contact/route.ts. The server is the one that counts. */
const schema = z.object({
  name: z.string().trim().min(2, "Tell us your name.").max(120, "That name is too long."),
  company: z.string().trim().max(160, "That company name is too long."),
  email: z.string().trim().email("Enter a valid email address.").max(200),
  phone: z.string().trim().regex(PHONE_REGEX, "Enter a valid phone number.").or(z.literal("")),
  message: z.string().max(3000, "That is a little long. Trim it and try again."),
});

type Values = z.infer<typeof schema>;
type Errors = Partial<Record<keyof Values | "root", string>>;

/**
 * The one lead form on the rebuilt site. It posts to the existing /api/contact
 * endpoint, which validates everything again on the server, rate-limits by IP
 * and escapes every value before it reaches an email.
 *
 * The form is fully visible without JavaScript-driven animation: a lead form
 * must never rest at opacity 0.
 */
export default function LeadForm({
  sourcePage,
  submitLabel,
  messageLabel = "Anything we should know? (optional)",
  messagePlaceholder = "",
  showMessage = true,
  /** Context added above whatever the visitor types, for example their audit answers. */
  context = "",
  service,
  successTitle = "Sent. You will hear back by the next business day.",
  successText = "A real person reads every one of these.",
  onSent,
}: {
  sourcePage: "/audit" | "/demo" | "/book";
  submitLabel: string;
  messageLabel?: string;
  messagePlaceholder?: string;
  showMessage?: boolean;
  context?: string;
  service?: string;
  successTitle?: string;
  successText?: string;
  onSent?: () => void;
}) {
  const uid = useId();
  const [values, setValues] = useState<Values>({ name: "", company: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Values;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setBusy(true);

    const message = [context.trim(), parsed.data.message.trim()].filter(Boolean).join("\n\n");
    let res: Response;
    try {
      res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: parsed.data.name,
          company: parsed.data.company || undefined,
          email: parsed.data.email,
          phone: parsed.data.phone,
          message: message.slice(0, 6000),
          service,
          sourcePage,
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
    track("generate_lead", { source: sourcePage });
    setSent(true);
    onSent?.();
  }

  if (sent) {
    return (
      <div className="os-notice os-notice--ok" role="status" aria-live="polite">
        <strong style={{ display: "block", fontSize: 19, marginBottom: 6 }}>{successTitle}</strong>
        {successText}
      </div>
    );
  }

  const field = (k: keyof Values, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div className="os-field">
      <label htmlFor={`${uid}-${k}`}>{label}</label>
      <input
        id={`${uid}-${k}`}
        value={values[k]}
        onChange={set(k)}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `${uid}-${k}-err` : undefined}
        {...props}
      />
      {errors[k] ? <span className="os-error" id={`${uid}-${k}-err`} role="alert">{errors[k]}</span> : null}
    </div>
  );

  return (
    <form className="os-form" onSubmit={onSubmit} noValidate>
      <div className="os-form-2">
        {field("name", "Your name", { type: "text", autoComplete: "name", required: true })}
        {field("company", "Company", { type: "text", autoComplete: "organization" })}
      </div>
      <div className="os-form-2">
        {field("email", "Work email", { type: "email", autoComplete: "email", required: true, inputMode: "email" })}
        {field("phone", "Phone (optional)", { type: "tel", autoComplete: "tel", inputMode: "tel" })}
      </div>
      {showMessage ? (
        <div className="os-field">
          <label htmlFor={`${uid}-message`}>{messageLabel}</label>
          <textarea id={`${uid}-message`} value={values.message} onChange={set("message")} placeholder={messagePlaceholder} aria-invalid={!!errors.message} />
          {errors.message ? <span className="os-error" role="alert">{errors.message}</span> : null}
        </div>
      ) : null}

      {errors.root ? <div className="os-notice" role="alert">{errors.root}</div> : null}

      <div>
        <button type="submit" className="os-btn" disabled={busy}>
          {busy ? "Sending..." : submitLabel}
          <span className="os-btn-arrow" aria-hidden="true"><ArrowRight size={18} strokeWidth={1.75} /></span>
        </button>
      </div>
      <p className="os-fine">We reply by the next business day. We never sell or share your details.</p>
    </form>
  );
}
