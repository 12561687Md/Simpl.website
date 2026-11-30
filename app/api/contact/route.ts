import { NextResponse } from "next/server";
import { z } from "zod";
import { getPool } from "../../../lib/db";
import { resend } from "../../../lib/resend";
import { isRateLimited, getClientIp } from "../../../lib/rate-limit";
import { esc } from "../../lib/email-brand";
import { confirmationEmailHtml } from "../../lib/emails/contact-confirmation";
import { osConfirmationEmailHtml, OS_SUBJECT, type OsLeadKind } from "../../lib/emails/os-confirmation";
import { bookingUrl } from "../../lib/os/booking";

const PHONE_REGEX = /^[+]?[\d\s().-]{7,20}$/;

// Every free-text field is length-capped on the server (2026-11-30). The audit
// and the market sample post here too, so the caps are the server's own and do
// not depend on what any form chooses to send.
const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters.").max(120, "That name is too long."),
  email: z.string().email("Enter a valid email address.").max(200, "That email is too long."),
  phone: z.string().regex(PHONE_REGEX, "Enter a valid phone number.").optional().or(z.literal("")),
  message: z.string().max(6000, "That message is too long.").optional(),
  service: z.string().max(120).optional(),
  // The lead's company. Folded into `message` for the same reason as `website`.
  company: z.string().max(160, "That company name is too long.").optional(),
  // The one form on /get-started (2026-11-30): industry, and which of the three
  // things they asked for. Only these three values are accepted.
  industry: z.string().max(80, "That industry is too long.").optional(),
  wants: z.array(z.enum(["demo", "audit", "call"])).max(3).optional(),
  // True for the optional audit answers sent after step 1. The lead already has
  // their confirmation email, so a second one is not sent.
  followUp: z.boolean().optional(),
  // The lead's own site. There is no `website` column on `leads` yet, so this is
  // folded into `message` and surfaced in the notification email rather than
  // risking a blind migration on the one flow that must never break.
  // TODO: add a `website` column to `leads` and store it properly.
  website: z.string().max(200).optional(),
  // Which page the lead came from. Was hardcoded to "/start", which became wrong
  // the moment a second page carried the form.
  sourcePage: z.string().max(120).optional(),
});

const ALLOWED_SOURCE_PAGES = new Set(["/start", "/start-now", "/get-started"]);

// The three-offer site's own pages get their own confirmation email. The older
// one talks about a website scan, which means nothing to these leads.
const OS_KIND: Record<string, OsLeadKind> = { "/get-started": "start" };

const RATE_LIMIT_MAX = 5;
const TEAM_INBOX = "team@simpl.pro";

function notificationEmailHtml(params: { name: string; email: string; phone?: string; message?: string; service?: string; website?: string; company?: string; sourcePage?: string }) {
  const { name, email, phone, message, service, website, company, sourcePage } = params;
  const row = (label: string, value: string, pre = false) =>
    `<tr><td style="padding:4px 12px 4px 0;color:#666;${pre ? "vertical-align:top;" : ""}">${label}</td><td style="padding:4px 0;${pre ? "white-space:pre-wrap;" : ""}">${value}</td></tr>`;
  return `
  <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;padding:24px;">
    <h2 style="font-size:18px;margin:0 0 16px;">New contact form submission</h2>
    <table style="border-collapse:collapse;">
      <tbody>
        ${row("Name", esc(name))}
        ${row("Email", esc(email))}
        ${row("Phone", phone ? esc(phone) : "(none)")}
        ${company ? row("Company", esc(company)) : ""}
        ${website ? row("Website", esc(website)) : ""}
        ${service ? row("Service", esc(service)) : ""}
        ${sourcePage ? row("From page", esc(sourcePage)) : ""}
        ${row("Message", message ? esc(message) : "(none)", true)}
      </tbody>
    </table>
    ${website ? `<p style="margin-top:16px;font-size:14px;"><a href="https://www.simpl.pro/scan?url=${encodeURIComponent(website)}">Scan ${esc(website)} before you reply</a></p>` : ""}
  </div>`;
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    if (isRateLimited(`contact:${ip}`, RATE_LIMIT_MAX)) {
      return NextResponse.json(
        { success: false, error: "Too many requests. Try again later." },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ success: false, error: "Invalid request body." }, { status: 400 });
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      const message = parsed.error.issues[0]?.message || "Invalid input.";
      return NextResponse.json({ success: false, error: message }, { status: 400 });
    }

    const { name, email, phone, message, service, website, company, industry, wants, followUp, sourcePage } = parsed.data;

    // Only accept source pages we actually ship, so a caller can't write
    // arbitrary strings into our own reporting.
    const fromPage = sourcePage && ALLOWED_SOURCE_PAGES.has(sourcePage) ? sourcePage : "/start";
    const osKind: OsLeadKind | undefined = OS_KIND[fromPage];

    // No `website` column on `leads` yet, so keep it with the message instead of
    // dropping it. See the schema comment above.
    const storedMessage = [
      company ? `Company: ${company}` : null,
      industry ? `Industry: ${industry}` : null,
      wants?.length ? `Asked for: ${wants.join(", ")}` : null,
      website ? `Website: ${website}` : null,
      message || null,
    ]
      .filter(Boolean)
      .join("\n\n") || null;

    try {
      const pool = getPool();
      await pool.query(
        `INSERT INTO leads (name, email, phone, message, source, source_page)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [name, email, phone || null, storedMessage, "contact_form", fromPage]
      );
    } catch (dbError) {
      console.error("contact: failed to insert lead", dbError);
      return NextResponse.json(
        { success: false, error: "Could not send your message. Try again." },
        { status: 500 }
      );
    }

    if (!followUp) try {
      await resend.emails.send({
        from: "Simpl <team@simpl.pro>",
        to: email,
        subject: osKind ? OS_SUBJECT[osKind] : "We got your message",
        replyTo: TEAM_INBOX,
        html: osKind
          ? osConfirmationEmailHtml({ kind: osKind, name, email, company, industry, wants, bookingUrl: bookingUrl() })
          : confirmationEmailHtml({ name, email, phone, service, website, message }),
      });
    } catch (emailError) {
      console.error("contact: failed to send confirmation email via Resend", emailError);
    }

    try {
      await resend.emails.send({
        from: "Simpl <team@simpl.pro>",
        to: TEAM_INBOX,
        subject: `${followUp ? "Audit answers" : "New lead"}${wants?.length ? ` (${wants.join(" + ")})` : ""}: ${name}${company ? `, ${company}` : ""}${website ? ` (${website})` : ""}`,
        html: notificationEmailHtml({ name, email, phone, message: storedMessage || undefined, service, website, sourcePage: fromPage }),
      });
    } catch (emailError) {
      console.error("contact: failed to send notification email via Resend", emailError);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("contact: unexpected error", error);
    return NextResponse.json({ success: false, error: "Something went wrong." }, { status: 500 });
  }
}
