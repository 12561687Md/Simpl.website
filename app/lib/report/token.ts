import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

/**
 * A short-lived permission to read one website for one market report.
 *
 * The report form (/api/contact with sourcePage "/report") hands one back after
 * the lead is saved, bound to the website's hostname. /api/report/site refuses
 * to fetch anything without it, so the site reader cannot be used as a free
 * page fetcher by someone who never filled in the form.
 *
 * Same secret and shape as lib/scan-token.ts (SCAN_TOKEN_SECRET), with its own
 * prefix so a scan token can never pass as a report token. SERVER ONLY.
 */

const TTL_MS = 30 * 60 * 1000;
// Localhost has no secret. A random one per process keeps tokens working while
// developing and means nothing outside this one running server.
let devSecret: string | null = null;

function secret(): string | null {
  const s = process.env.SCAN_TOKEN_SECRET;
  if (s && s.length >= 32) return s;
  if (process.env.NODE_ENV !== "production") {
    devSecret ||= randomBytes(32).toString("hex");
    return devSecret;
  }
  return null;
}

const sign = (key: string, payload: string) => createHmac("sha256", key).update(payload).digest("base64url");

export function issueReportToken(host: string): string | null {
  const key = secret();
  if (!key) return null;
  const exp = Date.now() + TTL_MS;
  return `${exp}.${sign(key, `report.${host}.${exp}`)}`;
}

export function verifyReportToken(token: unknown, host: string): boolean {
  const key = secret();
  if (!key || typeof token !== "string" || token.length > 200) return false;
  const dot = token.indexOf(".");
  if (dot < 1) return false;
  const exp = Number(token.slice(0, dot));
  if (!Number.isFinite(exp) || Date.now() > exp || exp > Date.now() + TTL_MS + 60_000) return false;
  const a = Buffer.from(token.slice(dot + 1));
  const b = Buffer.from(sign(key, `report.${host}.${exp}`));
  return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * Normalize a visitor's website into an https URL, or null when it is not a
 * public web address. Hostnames only: no IP literals, no ports, no userinfo,
 * and the hostname must contain a dot. The DNS check that refuses private
 * addresses happens at fetch time (safe-fetch.ts).
 */
export function normalizeWebsite(raw: string): { url: string; host: string } | null {
  const s = String(raw || "").trim().slice(0, 200);
  if (!s || /\s/.test(s)) return null;
  let u: URL;
  try {
    u = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`);
  } catch {
    return null;
  }
  if (u.protocol !== "https:" && u.protocol !== "http:") return null;
  if (u.username || u.password || u.port) return null;
  const host = u.hostname.toLowerCase().replace(/\.$/, "");
  if (!host.includes(".") || host.length > 253) return null;
  if (/^[\d.]+$/.test(host) || host.includes(":") || host.startsWith("[")) return null;
  if (!/^[a-z0-9.-]+$/.test(host)) return null;
  if (/(^|\.)(localhost|local|internal|lan|home|corp|test|invalid|example)$/.test(host)) return null;
  return { url: `https://${host}/`, host };
}
