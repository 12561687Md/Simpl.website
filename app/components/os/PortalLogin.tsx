"use client";

import { useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";

/**
 * Client portal sign-in, step one (round 5, 2026-12-07).
 *
 * Security first:
 *  - Never takes a password and never names a client, a portal address or an
 *    email. Each portal keeps its own emailed-code sign-in; this form only asks
 *    the router (built in the Simpl repo) to email a link if a portal exists.
 *  - The answer is ALWAYS the same message after the same short wait, whatever
 *    happens, so the page never hints whether an email has a portal.
 *  - The router's response is never read. Nothing is logged.
 *  - Honeypot field, a cooldown between sends and a cap per browser session.
 *  - With NEXT_PUBLIC_PORTAL_ROUTER_URL unset (today) nothing is sent at all.
 */

const ROUTER = process.env.NEXT_PUBLIC_PORTAL_ROUTER_URL || "";
const DONE = "If this email has a Simpl portal, we just sent you a sign-in link.";
const WAIT_MS = 1200;
const COOLDOWN_MS = 30_000;
const MAX_PER_SESSION = 5;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const KEY = "simpl-portal-link";

function allowed(): boolean {
  try {
    const now = Date.now();
    const log: number[] = JSON.parse(sessionStorage.getItem(KEY) || "[]").filter((t: unknown) => typeof t === "number" && now - (t as number) < 3_600_000);
    if (log.length >= MAX_PER_SESSION) return false;
    if (log.length && now - log[log.length - 1] < COOLDOWN_MS) return false;
    log.push(now);
    sessionStorage.setItem(KEY, JSON.stringify(log));
    return true;
  } catch {
    return true;
  }
}

function send(email: string) {
  if (!/^https:\/\//.test(ROUTER)) return;
  try {
    void fetch(ROUTER, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
      credentials: "omit",
      mode: "cors",
      referrerPolicy: "no-referrer",
      keepalive: true,
    }).catch(() => { /* never surfaced: the answer is always the same */ });
  } catch { /* same */ }
}

export default function PortalLogin() {
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [err, setErr] = useState("");
  const input = useRef<HTMLInputElement>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state !== "idle") return;
    const f = new FormData(e.currentTarget);
    const email = String(f.get("work_email") || "").trim().toLowerCase().slice(0, 200);
    const trap = String(f.get("company_site") || "");
    if (!EMAIL_RE.test(email)) {
      setErr("Enter the email you use at work.");
      input.current?.focus();
      return;
    }
    setErr("");
    setState("busy");
    // Bots that fill the hidden field, and anyone past the limit, get the same
    // answer after the same wait. Only a real, allowed request is sent.
    if (!trap && allowed()) send(email);
    window.setTimeout(() => setState("done"), WAIT_MS);
  }

  if (state === "done") {
    return (
      <div className="pl-done" role="status">
        <span className="lf-done-ic"><Check size={22} aria-hidden="true" /></span>
        <p>{DONE}</p>
        <p className="pl-fine">The link works once and expires soon. Nothing arrived? Check spam, or ask the person who set up your portal.</p>
      </div>
    );
  }

  return (
    <form className="pl-form" onSubmit={onSubmit} noValidate>
      <label className="lf-f"><span>Work email</span>
        <input
          ref={input}
          name="work_email"
          type="email"
          inputMode="email"
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          required
          maxLength={200}
          aria-invalid={!!err}
          aria-describedby={err ? "pl-err" : undefined}
        />
        {err ? <em id="pl-err">{err}</em> : null}
      </label>
      {/* Honeypot: hidden from people, filled by bots. */}
      <div className="lf-hp" aria-hidden="true">
        <label>Company site<input name="company_site" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button type="submit" className="os-btn lf-submit" disabled={state === "busy"}>
        {state === "busy" ? "Sending" : "Send my portal link"}
        <span className="os-btn-arrow" aria-hidden="true"><ArrowRight size={18} strokeWidth={1.75} /></span>
      </button>
      <p className="pl-fine">For companies already working with us. No password here: we email you a link to your own portal.</p>
    </form>
  );
}
