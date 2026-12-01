import { lookup as dnsLookup, type LookupAddress } from "node:dns";
import http from "node:http";
import https from "node:https";
import net from "node:net";
import zlib from "node:zlib";

/**
 * Fetch one public web page from the website's own server, safely (SECURITY.md:
 * every user-supplied URL is untrusted; the backend's net_guard does the same).
 *
 *   - http and https only, default ports only, no credentials in the URL.
 *   - Every address the hostname resolves to is checked, inside the socket's own
 *     DNS lookup, so the address that is checked is the address that is used
 *     (no DNS rebinding between a check and the connect). Private, loopback,
 *     link-local, carrier-grade NAT, multicast and reserved ranges are refused.
 *   - Redirects are followed by hand, at most four, and each hop is checked again.
 *   - Hard limits: 8 seconds per request, 1.5 MB of body after decompression.
 *   - An honest user agent that says who is reading.
 *
 * SERVER ONLY.
 */

export const USER_AGENT = "Mozilla/5.0 (compatible; SimplReport/1.0; +https://www.simpl.pro/report)";

function v4Blocked(ip: string): boolean {
  const p = ip.split(".").map(Number);
  if (p.length !== 4 || p.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return true;
  const [a, b, c] = p;
  return (
    a === 0 || a === 10 || a === 127 || a >= 224 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 192 && b === 0 && (c === 0 || c === 2)) ||
    (a === 198 && (b === 18 || b === 19)) ||
    (a === 198 && b === 51 && c === 100) ||
    (a === 203 && b === 0 && c === 113)
  );
}

export function addressBlocked(ip: string): boolean {
  if (net.isIPv4(ip)) return v4Blocked(ip);
  if (!net.isIPv6(ip)) return true;
  const s = ip.toLowerCase();
  const mapped = s.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
  if (mapped) return v4Blocked(mapped[1]);
  if (s === "::" || s === "::1") return true;
  if (/^f[cd]/.test(s)) return true; // unique local fc00::/7
  if (/^fe[89ab]/.test(s)) return true; // link-local fe80::/10
  if (/^ff/.test(s)) return true; // multicast
  if (s.startsWith("64:ff9b:") || s.startsWith("2001:db8:") || s.startsWith("100::")) return true;
  return false;
}

/** A dns.lookup that refuses the request if ANY resolved address is private. */
function guardedLookup(
  hostname: string,
  options: { family?: number; all?: boolean },
  cb: (err: NodeJS.ErrnoException | null, address: string | LookupAddress[], family?: number) => void,
) {
  dnsLookup(hostname, { all: true }, (err, addrs) => {
    if (err) return cb(err, "", 0);
    const list = (addrs as LookupAddress[]) || [];
    if (!list.length || list.some((a) => addressBlocked(a.address))) {
      const e = new Error("blocked address") as NodeJS.ErrnoException;
      e.code = "EBLOCKED";
      return cb(e, "", 0);
    }
    if (options && options.all) return cb(null, list);
    return cb(null, list[0].address, list[0].family);
  });
}

function hopAllowed(u: URL): boolean {
  if (u.protocol !== "https:" && u.protocol !== "http:") return false;
  if (u.username || u.password) return false;
  if (u.port && u.port !== "80" && u.port !== "443") return false;
  const h = u.hostname.toLowerCase();
  if (!h.includes(".") || net.isIP(h) || h.startsWith("[")) return false;
  if (/(^|\.)(localhost|local|internal)$/.test(h)) return false;
  return true;
}

export interface FetchResult {
  ok: boolean;
  status: number;
  url: string;
  headers: Record<string, string>;
  body: string;
  /** Why it failed, in words safe to show: "timeout", "blocked", "too-large", "network". */
  error?: string;
}

function once(url: URL, maxBytes: number, timeoutMs: number, accept: string): Promise<FetchResult> {
  return new Promise((resolve) => {
    const mod = url.protocol === "https:" ? https : http;
    let settled = false;
    const done = (r: FetchResult) => { if (!settled) { settled = true; resolve(r); } };
    const req = mod.request(
      url,
      {
        method: "GET",
        lookup: guardedLookup as never,
        headers: { "User-Agent": USER_AGENT, Accept: accept, "Accept-Encoding": "gzip, deflate, br", "Accept-Language": "en-US,en;q=0.9" },
        timeout: timeoutMs,
      },
      (res) => {
        const headers: Record<string, string> = {};
        for (const [k, v] of Object.entries(res.headers)) if (v != null) headers[k.toLowerCase()] = Array.isArray(v) ? v.join(", ") : String(v);
        const status = res.statusCode || 0;
        if (status >= 300 && status < 400) {
          res.resume();
          return done({ ok: false, status, url: url.toString(), headers, body: "" });
        }
        const enc = (headers["content-encoding"] || "").toLowerCase();
        let stream: NodeJS.ReadableStream = res;
        if (enc.includes("br")) stream = res.pipe(zlib.createBrotliDecompress());
        else if (enc.includes("gzip")) stream = res.pipe(zlib.createGunzip());
        else if (enc.includes("deflate")) stream = res.pipe(zlib.createInflate());
        const chunks: Buffer[] = [];
        let size = 0;
        stream.on("data", (c: Buffer) => {
          size += c.length;
          if (size > maxBytes) {
            req.destroy();
            done({ ok: false, status, url: url.toString(), headers, body: "", error: "too-large" });
            return;
          }
          chunks.push(c);
        });
        stream.on("end", () => done({ ok: status >= 200 && status < 300, status, url: url.toString(), headers, body: Buffer.concat(chunks).toString("utf8") }));
        stream.on("error", () => done({ ok: false, status, url: url.toString(), headers, body: "", error: "network" }));
      },
    );
    req.on("timeout", () => { req.destroy(); done({ ok: false, status: 0, url: url.toString(), headers: {}, body: "", error: "timeout" }); });
    req.on("error", (e: NodeJS.ErrnoException) => done({ ok: false, status: 0, url: url.toString(), headers: {}, body: "", error: e.code === "EBLOCKED" ? "blocked" : "network" }));
    req.end();
  });
}

export async function safeFetch(
  start: string,
  { maxBytes = 1_500_000, timeoutMs = 8000, accept = "text/html,application/xhtml+xml;q=0.9,*/*;q=0.5" } = {},
): Promise<FetchResult> {
  let url: URL;
  try { url = new URL(start); } catch { return { ok: false, status: 0, url: start, headers: {}, body: "", error: "blocked" }; }
  for (let hop = 0; hop <= 4; hop++) {
    if (!hopAllowed(url)) return { ok: false, status: 0, url: url.toString(), headers: {}, body: "", error: "blocked" };
    const r = await once(url, maxBytes, timeoutMs, accept);
    if (r.status >= 300 && r.status < 400 && r.headers.location) {
      try { url = new URL(r.headers.location, url); } catch { return { ...r, error: "network" }; }
      continue;
    }
    return r;
  }
  return { ok: false, status: 0, url: url.toString(), headers: {}, body: "", error: "network" };
}
