import type { Metadata } from "next";
import Link from "next/link";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { Btn } from "./components/os/ui";
import { BgPhoto } from "./components/os/x";
import { CTA, OFFERS } from "./lib/os/site";

/**
 * 404 page (2026-12-17). Before this, a mistyped or old link from an email
 * landed on Next's bare black "404 | This page could not be found." with no
 * header, no way home and no next step. Now it is a normal Simpl page: the
 * header, a short hero, the three places most people meant to go, and the
 * footer form. noindex so it never shows up in search.
 */
export const metadata: Metadata = {
  title: { absolute: "Page not found | Simpl" },
  description: "That page moved or never existed. Here is where to go next.",
  robots: { index: false, follow: true },
};

const NEXT_STEPS = [
  { href: "/", label: "Home", text: "What Simpl does, in one page." },
  { href: OFFERS.growth.href, label: OFFERS.growth.name, text: "See which buildings are about to buy." },
  { href: OFFERS.operations.href, label: OFFERS.operations.name, text: "Take the busywork off your team." },
  { href: "/success-stories", label: "Success stories", text: "What we built for clients, and how they use it." },
];

export default function NotFound() {
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <section className="x-hero x-hero--page" aria-labelledby="nf-h">
          <div className="x-hero-media"><BgPhoto k="blueprints" priority /></div>
          <div className="os-wrap x-hero-in" style={{ paddingTop: "calc(var(--os-header-h) + 48px)" }}>
            <h1 id="nf-h" className="os-h1" style={{ maxWidth: 900 }}>
              This page moved. <span className="x-hl">Your next step did not.</span>
            </h1>
            <p className="x-lede x-hero-sub">The link may be old or mistyped. Pick up where you meant to go, or tell us what you were looking for.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 24 }}>
              <Btn href={CTA.call.href}>{CTA.call.label}</Btn>
              <Btn href="/" variant="ghost">Go to the homepage</Btn>
            </div>
          </div>
        </section>

        <section aria-label="Popular pages" style={{ padding: "56px 0" }}>
          <div className="os-wrap">
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
              {NEXT_STEPS.map((s) => (
                <li key={s.href} style={{ border: "1px solid var(--os-rule, rgba(255,255,255,.12))", borderRadius: 14, padding: 20 }}>
                  <Link href={s.href} className="os-textlink" style={{ fontWeight: 600 }}>{s.label}</Link>
                  <p style={{ margin: "8px 0 0", opacity: 0.8 }}>{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
