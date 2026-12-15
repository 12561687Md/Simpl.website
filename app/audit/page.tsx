import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import AuditFlow from "./AuditFlow";
import { BRAND } from "../lib/os/site";

/**
 * /audit only serves the OLDER scan report now.
 *
 *   /audit?place=...    the Scanner V2 report (a local business's website and
 *                       Google profile). The parked local-business scanner
 *                       still sends people here, and links in emails already
 *                       sent point here, so it keeps working exactly as before.
 *
 *   /audit              anything else goes to /get-started, the one form on
 *                       the site, with the efficiency audit ticked. Picks from
 *                       "Build your system" ride along.
 */
type Search = Promise<Record<string, string | string[] | undefined>>;

export const metadata: Metadata = {
  title: `Your ${BRAND} Score`,
  description: "See exactly how many more customers your business could be winning online.",
  // A report is scoped to one business and one scan. Nothing here belongs in an
  // index.
  robots: { index: false, follow: false },
};

export default async function AuditPage({ searchParams }: { searchParams: Search }) {
  const sp = await searchParams;

  if (!sp.place) {
    const picks = typeof sp.picks === "string" ? sp.picks.slice(0, 200) : "";
    redirect(`/get-started?want=audit${picks ? `&picks=${encodeURIComponent(picks)}` : ""}`);
  }

  return (
    // useSearchParams needs a Suspense boundary or the whole route opts out of
    // static rendering at build time.
    <>
      <Suspense fallback={null}>
        <AuditFlow />
      </Suspense>
      {/* The report has no site footer, so the legal links live here. */}
      <nav aria-label="Legal" style={{ padding: "24px 20px 32px", textAlign: "center", fontSize: "var(--fs-1)", color: "var(--muted)" }}>
        <Link href="/privacy" style={{ color: "inherit" }}>Privacy</Link>
        <span aria-hidden="true" style={{ margin: "0 8px" }}>&middot;</span>
        <Link href="/terms" style={{ color: "inherit" }}>Terms</Link>
      </nav>
    </>
  );
}
