import { EMAIL, esc, shell, divider, button } from "../email-brand";

/**
 * The confirmation a lead gets back from the three-offer site's own forms: the
 * efficiency audit, the market sample request, and the book-a-call form.
 *
 * It reads back what they sent, names the window, and gives one next step. The
 * older confirmation (contact-confirmation.ts) talks about a website scan,
 * which is the parked local-business door and means nothing to these leads.
 *
 * No prices, no client names, no claims about results.
 */

export type OsLeadKind = "audit" | "demo" | "book";

export const OS_SUBJECT: Record<OsLeadKind, string> = {
  audit: "We have your audit answers",
  demo: "Your market sample request",
  book: "We got your message",
};

const COPY: Record<OsLeadKind, { kicker: string; headline: (first: string) => string; body: string; nextLabel: string; nextHref: string; preheader: (first: string) => string }> = {
  audit: {
    kicker: "Audit received",
    headline: (first) => `Thanks, ${first}. Your answers are in.`,
    body: "A real person reads every audit. Your one-page build plan comes back by the next business day: your top bottlenecks, the workflow we would build first, and the math from your own answers. The quote follows on a short call.",
    nextLabel: "See a live sample of your market",
    nextHref: "https://www.simpl.pro/demo",
    preheader: (first) => `Thanks ${first}, your build plan comes back by the next business day.`,
  },
  demo: {
    kicker: "Request received",
    headline: (first) => `Thanks, ${first}. We have your request.`,
    body: "A real person reads every request. We will reply by the next business day with what the public record shows for the market you asked about, and tell you plainly if we have not built that trade or state yet.",
    nextLabel: "Get my free efficiency audit",
    nextHref: "https://www.simpl.pro/audit",
    preheader: (first) => `Thanks ${first}, we will reply by the next business day.`,
  },
  book: {
    kicker: "Message received",
    headline: (first) => `Thanks, ${first}. We have got it.`,
    body: "A real person reads every one of these, and you will hear back by the next business day. If you would rather talk it through, reply to this email.",
    nextLabel: "Get my free efficiency audit",
    nextHref: "https://www.simpl.pro/audit",
    preheader: (first) => `Thanks ${first}, you will hear back by the next business day.`,
  },
};

export function osConfirmationEmailHtml(params: {
  kind: OsLeadKind;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message?: string;
}) {
  const { kind, name, email, phone, company, message } = params;
  const first = name.trim().split(/\s+/)[0];
  const c = COPY[kind];

  const row = (label: string, value: string, pre = false) => `
    <tr>
      <td style="padding:7px 14px 7px 0;font-family:${EMAIL.SANS};font-size:13px;color:${EMAIL.MUTED};vertical-align:top;">${label}</td>
      <td style="padding:7px 0;font-family:${EMAIL.SANS};font-size:13px;color:${EMAIL.INK};word-break:break-word;overflow-wrap:anywhere;${pre ? "white-space:pre-wrap;" : ""}">${value}</td>
    </tr>`;

  const rows = [
    row("Name", esc(name)),
    company ? row("Company", esc(company)) : "",
    row("Email", esc(email)),
    phone ? row("Phone", esc(phone)) : "",
    message ? row("You sent", esc(message), true) : "",
  ].join("");

  const body = `
            <div style="font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:${EMAIL.MUTED};padding-bottom:14px;">${c.kicker}</div>
            <div style="font-size:23px;font-weight:700;color:${EMAIL.INK};line-height:1.25;">${esc(c.headline(first))}</div>
            <div style="font-size:15px;color:${EMAIL.MUTED};line-height:1.65;padding-top:12px;">${c.body}</div>

            ${divider("26px 0 22px")}

            <div style="font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:${EMAIL.MUTED};padding-bottom:10px;">What you sent us</div>
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width:100%;table-layout:fixed;">
              <tr><td style="width:96px;padding:0;font-size:0;line-height:0;">&nbsp;</td><td style="padding:0;font-size:0;line-height:0;">&nbsp;</td></tr>
              ${rows}
            </table>
            <div style="font-size:12px;color:${EMAIL.MUTED};line-height:1.6;padding-top:12px;">
              Something wrong there? Just reply and tell us.
            </div>

            ${divider("22px 0")}

            ${button(c.nextHref, c.nextLabel, true)}
  `;

  return shell({ preheader: c.preheader(first), body });
}
