import { EMAIL, esc, shell, divider, button } from "../email-brand";

/**
 * The confirmation a lead gets back from the one form on /get-started.
 *
 * It reads back what they sent and tells them, for each thing they asked for,
 * exactly what happens next:
 *   - the demo:  the link is on its way. A person sends every demo link; it is
 *                never a public page.
 *   - the call:  the booking link, when one is configured.
 *   - the audit: the six questions, and what comes back.
 *
 * The older confirmation (contact-confirmation.ts) talks about a website scan,
 * which is the parked local-business door and means nothing to these leads.
 *
 * No prices, no client names, no claims about results.
 */

export type OsLeadKind = "start" | "report";

export const OS_SUBJECT: Record<OsLeadKind, string> = {
  start: "You're in. Here is what happens next",
  report: "Your Simpl market report, and a live walkthrough",
};

export function osConfirmationEmailHtml(params: {
  kind: OsLeadKind;
  name: string;
  email: string;
  company?: string;
  industry?: string;
  wants?: string[];
  bookingUrl?: string | null;
}) {
  const { name, email, company, industry, bookingUrl } = params;
  // The market report opens on screen the moment the form is sent (2026-12-01),
  // so its email only offers the live walkthrough.
  const wants = params.kind === "report" ? ["report"] : params.wants && params.wants.length ? params.wants : ["demo", "audit", "call"];
  const first = name.trim().split(/\s+/)[0];

  const row = (label: string, value: string) => `
    <tr>
      <td style="padding:7px 14px 7px 0;font-family:${EMAIL.SANS};font-size:13px;color:${EMAIL.MUTED};vertical-align:top;">${label}</td>
      <td style="padding:7px 0;font-family:${EMAIL.SANS};font-size:13px;color:${EMAIL.INK};word-break:break-word;overflow-wrap:anywhere;">${value}</td>
    </tr>`;

  const rows = [
    row("Name", esc(name)),
    company ? row("Company", esc(company)) : "",
    row("Email", esc(email)),
    industry ? row(params.kind === "report" ? "Trade" : "Industry", esc(industry)) : "",
  ].join("");

  const step = (title: string, body: string) => `
      <tr>
        <td style="padding:0 0 18px;font-family:${EMAIL.SANS};vertical-align:top;">
          <div style="font-size:15px;font-weight:600;color:${EMAIL.INK};line-height:1.45;">${title}</div>
          <div style="font-size:13.5px;color:${EMAIL.MUTED};line-height:1.6;padding-top:4px;">${body}</div>
        </td>
      </tr>`;

  const steps = [
    wants.includes("report")
      ? step(
          "Your report opened on your screen.",
          "It was built from what our team tracks in your market and a read of your website at the moment you asked. We do not keep a copy, so print it or save it as a PDF from the page if you want one.",
        ) +
        step(
          "See your own company's working demo, live.",
          bookingUrl
            ? "Pick a time below. We walk through your market, your demo and a full business, sales, marketing and positioning audit with you."
            : "We will email you two times by the next business day for a live walkthrough of your market, your demo and a full business, sales, marketing and positioning audit. If you would rather not wait, just reply to this email.",
        )
      : "",
    wants.includes("demo")
      ? step("Your private demo link is on its way.", "A person on our team builds it and sends the link, by the next business day. It is private to you.")
      : "",
    wants.includes("call")
      ? step(
          "Your call.",
          bookingUrl
            ? "Pick a time that suits you with the button below."
            : "We will email you two times by the next business day. If you would rather not wait, just reply to this email.",
        )
      : "",
    wants.includes("audit")
      ? step(
          "Your efficiency audit.",
          "Six questions, about four minutes. If you have not answered them yet, you can do it any time. Your one-page build plan and quote follow by the next business day.",
        )
      : "",
  ].join("");

  const cta = (wants.includes("call") || wants.includes("report")) && bookingUrl ? button(bookingUrl, "Pick a time", true) : "";

  const body = `
            <div style="font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:${EMAIL.MUTED};padding-bottom:14px;">You're in</div>
            <div style="font-size:23px;font-weight:700;color:${EMAIL.INK};line-height:1.25;">Thanks, ${esc(first)}. Here is what happens next.</div>
            <div style="font-size:15px;color:${EMAIL.MUTED};line-height:1.65;padding-top:12px;">
              A real person reads every one of these. If you would rather just talk it through, reply to this email.
            </div>

            ${divider("26px 0 22px")}

            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width:100%;table-layout:fixed;">
              ${steps}
            </table>

            ${cta}

            ${divider("22px 0")}

            <div style="font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:${EMAIL.MUTED};padding-bottom:10px;">What you sent us</div>
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width:100%;table-layout:fixed;">
              <tr><td style="width:96px;padding:0;font-size:0;line-height:0;">&nbsp;</td><td style="padding:0;font-size:0;line-height:0;">&nbsp;</td></tr>
              ${rows}
            </table>
            <div style="font-size:12px;color:${EMAIL.MUTED};line-height:1.6;padding-top:12px;">
              Something wrong there? Just reply and tell us.
            </div>
  `;

  return shell({ preheader: `Thanks ${first}. Here is what happens next.`, body });
}
