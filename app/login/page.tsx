import type { Metadata } from "next";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PortalLogin from "../components/os/PortalLogin";
import { BRAND, CONSULT, TEAM_EMAIL } from "../lib/os/site";

/**
 * Client portal sign-in (round 5, 2026-12-07). Signed clients only. No
 * password, no client names, no portal addresses. Kept out of search and out
 * of the sitemap.
 */
export const metadata: Metadata = {
  title: { absolute: `Log in | ${BRAND}` },
  description: `Sign in to your ${BRAND} portal.`,
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function LoginPage() {
  return (
    <div className="os">
      <Header />
      <main className="os-main pl">
        <div className="os-wrap pl-wrap">
          <div className="pl-card">
            <h1 className="os-h2 pl-h">Log in to your portal</h1>
            <p className="pl-lede">Enter your work email and we will send a sign-in link to your company&apos;s {BRAND} portal.</p>
            <PortalLogin />
          </div>
          <p className="pl-alt">Trouble signing in? Email <a href={`mailto:${TEAM_EMAIL}`}>{TEAM_EMAIL}</a> and a person on our team will help.</p>
          <p className="pl-alt">Not a client yet? <Link href={CONSULT.href}>{CONSULT.label}</Link></p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
