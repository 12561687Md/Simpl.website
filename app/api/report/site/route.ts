import { NextResponse } from "next/server";
import { z } from "zod";
import { isRateLimited, getClientIp } from "../../../../lib/rate-limit";
import { normalizeWebsite, verifyReportToken } from "../../../lib/report/token";
import { readSite } from "../../../lib/report/site-read";
import { TRADE_IDS } from "../../../lib/os/report-catalog";

/**
 * POST /api/report/site: read one company's homepage for its market report.
 *
 * Only runs with the token the report form hands back after the lead is saved
 * (lib/report/token.ts), bound to that website's hostname. Rate limited per IP.
 * Returns extracted facts and short quotes, never the raw page. Errors are
 * generic; details stay in the server log.
 */

export const runtime = "nodejs";
export const maxDuration = 45;

const schema = z.object({
  website: z.string().max(200),
  token: z.string().max(200),
  trade: z.enum(TRADE_IDS),
  company: z.string().max(160).optional(),
});

export async function POST(req: Request) {
  try {
    if (isRateLimited(`report-site:${getClientIp(req)}`, 12)) {
      return NextResponse.json({ ok: false, error: "Too many reports from this connection. Try again later." }, { status: 429 });
    }
    const parsed = schema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
    const site = normalizeWebsite(parsed.data.website);
    if (!site || !verifyReportToken(parsed.data.token, site.host)) {
      return NextResponse.json({ ok: false, error: "This report link has expired. Send the form again." }, { status: 403 });
    }
    const facts = await readSite(site.url, parsed.data.trade, parsed.data.company || "");
    return NextResponse.json({ ok: true, facts }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("report/site: unexpected error", e instanceof Error ? e.message : "unknown");
    return NextResponse.json({ ok: false, error: "We could not read that website." }, { status: 500 });
  }
}
