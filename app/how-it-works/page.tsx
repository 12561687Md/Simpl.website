import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaqList } from "../components/os/Sections";
import { ProofLine } from "../components/os/Offer";
import { PROOF_OPERATIONS } from "../lib/os/pageproof";
import { faqLd, faqsById } from "../lib/os/faq";
import "../offer.css";
import Image from "next/image";
import { Btn, JsonLd, TextLink } from "../components/os/ui";
import { ScaleBand } from "../components/os/ScaleBand";
import "./how.css";
import { BgPhoto, Boxes, Crumbs, THead } from "../components/os/x";
import { BRAND, CONSULT, ORG_REF, SITE_URL, breadcrumb, webPageLd } from "../lib/os/site";
import { IMG, imgUrl, type ImgKey } from "../lib/os/images";

const PATH = "/how-it-works";
const TITLE = "How Simpl Works: See Your Market, Know Who Is Buying, Win the Work";
const DESCRIPTION =
  "How Simpl works: see every building in your market, know who is about to buy and why, start each morning with the right calls, and win more from your current customers. Plus how a build goes, in five steps.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, images: [{ url: imgUrl("techAtPanel"), width: 1600, height: 1360, alt: IMG.techAtPanel.alt }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [imgUrl("techAtPanel")] },
  alternates: { canonical: `${SITE_URL}${PATH}` },
};

/* No timing claim in the headline: "weeks, not quarters" waits for Matt. */
const STEPS = [
  { name: "The audit (free)", text: "Six questions on the site, then a call with the same fifteen questions we ask every company. You get a one-page build plan and a flat quote." },
  { name: "The build", text: "We research what drives your sales, connect your systems, and build your first workflow on your real files." },
  { name: "Launch", text: "Your people sign in with an emailed code and take a short guided tour of what is there. Nobody installs anything." },
  { name: "Weekly releases", text: "One bundle of improvements a week, with plain notes. Fixes ship the day we find them, and the layout never moves without notice." },
  { name: "Monthly review", text: "What your team did with the system, what it is worth to you, and what we build next." },
];

/* Round 8 (playbook A5, C5): the objections people raise about the process. */
const FAQ = faqsById("what-does-team-do", "how-long", "change-crm", "improvements", "cost", "cancel");

/* The four steps of the product (Matt 12-18, after owner.com/how-owner-works):
   each one an outcome, one line, a real screen, and its module page. All four
   modules are live (lib/os/modules.ts status "live"). */
type Pillar = { n: string; title: string; text: string; href: string; bg: ImgKey; k: ImgKey; pos?: string; legend?: boolean; phone?: { title: string; rows: [string, string, string][] } };
/* Matt 12-18: owner.com style, a real photo behind, the product window inside it, a phone on top. */
const PILLARS: Pillar[] = [
  { n: "01", title: "See every opportunity in your market, lit up", text: "Every building on one heatmap, glowing where the work packs together, and every dot colored by its reason: a failed inspection, an expired certificate, one coming due, a new owner.", href: "/growth/market-intelligence", bg: "towersUp", k: "shotHeat", pos: "35% 40%", legend: true,
    phone: { title: "Near Baltimore today", rows: [["Hotel", "Failed inspection", "f"], ["Condominium", "Certificate due in 90 days", "d"], ["Office building", "Certificate expired", "e"]] } },
  { n: "02", title: "Know who is about to buy, and why", text: "Every building with a dated reason to call you, and the proof behind it, in one plain sentence.", href: "/growth/buying-signals", bg: "opsReportReview", k: "shotRecord", pos: "left top" },
  { n: "03", title: "Start every morning with the right calls", text: "A ranked call list with the strongest reason first, so your team spends the day on the buildings most likely to sign.", href: "/growth/call-lists", bg: "closeOfficeNight", k: "shotCall", pos: "left top",
    phone: { title: "Today's calls", rows: [["Senior living", "Failed inspection", "f"], ["Office building", "Building just sold", "s"], ["Apartments", "Certificate due in 90 days", "d"]] } },
  { n: "04", title: "Win more from the buildings you already serve", text: "See which of your current customers have more work coming, before a competitor gets there first.", href: "/growth/account-expansion", bg: "heroFacade", k: "shotHome", pos: "left top" },
];
const LEGEND: [string, string][] = [["f", "Failed inspection"], ["e", "Certificate expired"], ["d", "Due in 90 days"], ["s", "Building just sold"]];

export default function HowItWorksPage() {
  const crumbs = [{ name: "How it works", path: PATH }];
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd
          data={[
            webPageLd(PATH, TITLE, DESCRIPTION),
            breadcrumb(crumbs),
            faqLd(FAQ, PATH),
            {
              "@context": "https://schema.org",
              "@type": "HowTo",
              name: `How ${BRAND} works`,
              description: DESCRIPTION,
              image: imgUrl("techAtPanel"),
              provider: ORG_REF,
              step: STEPS.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })),
            },
          ]}
        />

        <section className="x-hero x-hero--page">
          <div className="x-hero-media"><BgPhoto k="techAtPanel" priority /></div>
          <div className="os-wrap x-hero-in" style={{ paddingTop: "calc(var(--os-header-h) + 48px)" }}>
            <Crumbs items={crumbs} />
            <h1 className="os-h1">You could be winning <span className="x-hl">a lot more work</span>.</h1>
            <p className="x-lede x-hero-sub">{BRAND} is the easiest way to find the buildings about to buy, reach them before anyone else, and keep the follow-through running.</p>
            <div style={{ marginTop: 8 }}><Btn href={CONSULT.href}>{CONSULT.label}</Btn></div>
          </div>
        </section>

        <section className="x-sec x-tone-graphite" aria-label={`How ${BRAND} works, in four steps`}>
          <div className="os-wrap">
            <ol className="h-pillars">
              {PILLARS.map((p) => (
                <li key={p.n} className="h-pillar os-reveal">
                  <div className="h-pillar-copy">
                    <span className="h-pillar-n" aria-hidden="true">{p.n}</span>
                    <h2 className="os-h2">{p.title}</h2>
                    <p>{p.text}</p>
                    <TextLink href={p.href}>Learn more</TextLink>
                  </div>
                  <figure className="h-stage">
                    <div className="h-stage-bg" aria-hidden="true"><BgPhoto k={p.bg} sizes="(max-width: 900px) 100vw, 55vw" /></div>
                    <div className="h-win">
                      <div className="h-win-bar" aria-hidden="true"><i /><i /><i /></div>
                      <div className="h-win-shot"><Image src={IMG[p.k].src} alt={IMG[p.k].alt} width={IMG[p.k].w} height={IMG[p.k].h} sizes="(max-width: 900px) 92vw, 48vw" loading="lazy" style={{ objectPosition: p.pos ?? "center" }} /></div>
                    </div>
                    {p.legend && (
                      <ul className="h-legend" aria-label="What each color means">
                        {LEGEND.map(([c, t]) => <li key={c}><span className={`h-dot h-dot--${c}`} aria-hidden="true" />{t}</li>)}
                      </ul>
                    )}
                    {p.phone && (
                      <div className="h-phone" aria-hidden="true">
                        <div className="h-phone-in">
                          <b>{p.phone.title}</b>
                          {p.phone.rows.map(([b, r, c]) => (
                            <span key={b} className="h-phone-row"><span className={`h-dot h-dot--${c}`} /><span><em>{b}</em>{r}</span></span>
                          ))}
                        </div>
                      </div>
                    )}
                  </figure>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="x-sec x-tone-navy" aria-labelledby="steps-h">
          <div className="os-wrap">
            <THead id="steps-h" title={<>How a build goes, <span className="x-hl">in five steps</span>.</>} />
            <Boxes cols={5} items={STEPS.map((s) => ({ title: s.name, text: s.text }))} />
            <div style={{ marginTop: 28 }}><ProofLine p={PROOF_OPERATIONS} /></div>
          </div>
        </section>

        <section className="x-sec x-tone-ink" aria-labelledby="hfaq-h">
          <div className="os-wrap x-faq-split">
            <div>
              <h2 id="hfaq-h" className="os-h2">Questions about <span className="x-hl">the process</span>.</h2>
              <p className="x-lede">What owners ask before they agree to a build plan.</p>
            </div>
            <FaqList items={FAQ} />
          </div>
        </section>

        <ScaleBand />
      </main>
      <Footer />
    </div>
  );
}
