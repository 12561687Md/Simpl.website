import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Image from "next/image";
import { Btn, JsonLd, TextLink } from "../components/os/ui";
import { BgPhoto, Crumbs, Photo } from "../components/os/x";
import { FounderCard } from "../components/os/Founder";
import { HOME_STATS } from "../lib/os/counts";
import { IMG, type ImgKey } from "../lib/os/images";
import { BRAND, CONSULT, ORG_REF, SITE_URL, breadcrumb } from "../lib/os/site";
import { imgUrl } from "../lib/os/images";
import "./why.css";
import "../offer.css";

const PATH = "/why-simpl";
const TITLE = "About Us: Built and Run for Building Service Companies | Simpl";
const DESCRIPTION =
  "Why owners pick Simpl: we build and run the system for elevator, fire, low-voltage, security, HVAC and concrete scanning companies, every reason to call is backed by proof, and the terms are plain.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, images: [{ url: imgUrl("cablesRack"), width: 1920, height: 1080, alt: "Network cables plugged into a rack of servers" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [imgUrl("cablesRack")] },
  alternates: { canonical: `${SITE_URL}${PATH}` },
};

/* Re-curated from the live site's About page (branch main): the stance lines
   that still hold for the B2B offer, rewritten for building services. */
const REASONS = [
  { title: "We do the work.", text: "Most software hands you a login and a help article. We build the system, load it with your market, and keep it right every week." },
  { title: "You should understand every line without a research degree.", text: "Each reason to call is one plain sentence with a date and its proof. If we cannot explain it simply, it does not go on your list." },
  { title: "Nothing you have to take on faith.", text: "Every reason is backed by proof our team checked, and the full scoring guide is yours to read. If we cannot prove it, it does not show." },
  { title: "If we are not making you money, we should not be taking yours.", text: "Three months, then month to month. No credits, no lookup caps, no territory games, and no long contract holding you in." },
  { title: "Lean on purpose.", text: "You are not paying for an account manager, a sales team, or an office. You work directly with the people who build your system." },
  { title: "We never sell your information.", text: "Your accounts, notes and lists are private to your company. Only market facts anyone could find, and referrals you approve, are ever shared." },
];

const STRIP: ImgKey[] = ["elevMachine", "techAtPanel", "fireRiser", "hvacRoofWorker", "techInCables"];

export default function WhySimplPage() {
  const crumbs = [{ name: "About Us", path: PATH }];
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd
          data={[
            breadcrumb(crumbs),
            { "@context": "https://schema.org", "@type": "AboutPage", "@id": `${SITE_URL}${PATH}#webpage`, name: TITLE, url: `${SITE_URL}${PATH}`, description: DESCRIPTION, about: ORG_REF, mainEntity: ORG_REF, isPartOf: { "@id": `${SITE_URL}/#website` } },
            { "@context": "https://schema.org", "@type": "Person", "@id": `${SITE_URL}${PATH}#founder`, name: "Matt DuBois", jobTitle: "Founder & CEO", image: `${SITE_URL}/team/matt-dubois.png`, worksFor: ORG_REF, url: `${SITE_URL}${PATH}` },
          ]}
        />

        <section className="x-hero" style={{ minHeight: "min(70svh, 720px)" }}>
          <div className="x-hero-media"><BgPhoto k="cablesRack" priority /></div>
          <div className="os-wrap x-hero-in" style={{ paddingTop: "calc(var(--os-header-h) + 48px)" }}>
            <Crumbs items={crumbs} />
            <h1 className="os-h1" style={{ maxWidth: 980 }}>Helping the companies that keep buildings running <span className="x-hl">win more work</span>.</h1>
            <p className="x-lede">How we got here, what keeps us going, and why this is personal for us.</p>
          </div>
        </section>

        <section className="x-sec x-tone-graphite" aria-labelledby="heroes-h">
          <div className="os-wrap">
            <h2 id="heroes-h" className="w-kicker os-reveal">The people who keep buildings running are heroes to us.</h2>
            <p className="w-statement os-reveal">
              They answer the call at night, keep the elevators moving and the alarms working, and most of them built their company one customer at a time.{" "}
              <span className="w-dim">But the work of winning the next customer still runs on spreadsheets, cold calls and memory.</span>
            </p>
          </div>
          <ul className="w-strip os-reveal" aria-label="The trades we build for">
            {STRIP.map((k) => (
              <li key={k}>
                <Image src={IMG[k].src} alt={IMG[k].alt} width={IMG[k].w} height={IMG[k].h} sizes="(max-width: 900px) 45vw, 20vw" loading="lazy" />
              </li>
            ))}
          </ul>
        </section>

        <section className="x-sec x-tone-ink" aria-labelledby="system-h">
          <div className="os-wrap">
            <h2 id="system-h" className="w-kicker os-reveal">So we build the system for them.</h2>
            <p className="w-statement os-reveal">
              We find the buildings in your trade and territory with a dated reason to buy, put them on one list, and run the follow-through with your team.{" "}
              <span className="w-dim">The busywork gets automated. The owner gets their time back.</span>
            </p>
          </div>
        </section>

        <section className="x-sec x-tone-navy" aria-labelledby="stats-h">
          <div className="os-wrap">
            <h2 id="stats-h" className="os-h2 os-reveal" style={{ maxWidth: 760 }}>Owners need tools that work for them. Here is what our systems track today.</h2>
            <ul className="w-stats os-reveal">
              {HOME_STATS.map((st) => (
                <li key={st.label}>
                  <span className="w-stat-n">{st.value}</span>
                  <span className="w-stat-l">{st.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="x-sec x-tone-graphite" aria-labelledby="started-h">
          <div className="os-wrap x-check" style={{ alignItems: "center" }}>
            <FounderCard />
            <div className="w-story os-reveal">
              <h2 id="started-h" className="os-h2">How it started</h2>
              <p>Matt DuBois grew up in his dad&apos;s home health delivery business.</p>
              <p>He saw what it took to run it: long days, late nights, and a lot of work done by hand.</p>
              <p>Most of that work did not need a person. It needed a better system.</p>
              <p>So he started {BRAND} to build one. Today our team builds and runs it for companies that sell to commercial buildings.</p>
            </div>
          </div>
        </section>

        <section className="x-sec x-tone-ink" aria-labelledby="why-h">
          <div className="os-wrap x-check">
            <div className="os-reveal x-check-side" style={{ display: "grid", gap: 20, alignContent: "start" }}>
              <h2 id="why-h" className="os-h2">Six things we hold ourselves to.</h2>
              <Photo k="stepRun" sizes="(max-width: 900px) 100vw, 40vw" offset />
            </div>
            <ul className="x-steps os-reveal" style={{ alignContent: "start" }}>
              {REASONS.map((r, i) => (
                <li key={r.title}>
                  <span className="x-step-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <div><h3>{r.title}</h3><p>{r.text}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="x-sec x-tone-navy" aria-labelledby="proof-h">
          <div className="os-wrap">
            <div className="x-check">
              <div className="x-row-copy os-reveal">
                <h2 id="proof-h" className="os-h2">Proof, not promises: a system running for a real client.</h2>
                <p>A Mid-Atlantic network integrator runs its market on a private {BRAND} portal under its own brand. The story shows exactly what we built and what is not live yet.</p>
                <TextLink href="/success-stories/noovis">Read the success story</TextLink>
              </div>
              <Photo k="stepCall" sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
          </div>
        </section>

        <section className="w-close" aria-labelledby="close-h">
          <div className="os-wrap">
            <div className="w-close-band">
              <div className="w-close-copy">
                <h2 id="close-h" className="os-h2">See the buildings in your territory before you sign anything.</h2>
                <div className="w-close-btns">
                  <Btn href={CONSULT.href}>{CONSULT.label}</Btn>
                  <Btn href="/how-it-works" variant="ghost" arrow={false}>See how it works</Btn>
                </div>
              </div>
              <figure className="w-close-shot">
                <Image src={IMG.shotCall.src} alt={IMG.shotCall.alt} width={IMG.shotCall.w} height={IMG.shotCall.h} sizes="(max-width: 900px) 90vw, 560px" loading="lazy" />
              </figure>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
