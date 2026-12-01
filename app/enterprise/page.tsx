import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaqList, Pairs } from "../components/os/Sections";
import { JsonLd, TextLink } from "../components/os/ui";
import { BgPhoto, Crumbs, Photo, ReportCtas, THead } from "../components/os/x";
import { BRAND, CTA, OFFERS, SITE_URL, breadcrumb, serviceLd, webPageLd } from "../lib/os/site";
import { faqLd, faqsById } from "../lib/os/faq";
import { imgUrl, screensLd, type ImgKey } from "../lib/os/images";
import { Screen } from "../components/os/Proof";

const PATH = "/enterprise";
const TITLE = "Branded Portal for Multi-Branch Service Firms | Simpl";
const DESCRIPTION =
  "Simpl Enterprise puts Growth and Operations in one private portal under your own brand, with a view for the owner and every branch, and more of your systems connected.";
const ANSWER =
  "Simpl Enterprise is Simpl Growth and Simpl Operations together in one private portal under your company's own brand. The owner sees the whole company and each branch sees its own accounts, tickets and reports. More of your systems are connected, and a monthly review puts accounts worked and hours returned on one page.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, images: [{ url: imgUrl("entMarbleLobby"), width: 1600, height: 1200, alt: "A marble elevator lobby" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [imgUrl("entMarbleLobby")] },
  alternates: { canonical: `${SITE_URL}${PATH}` },
};

const FAQ = faqsById("growth-vs-operations", "data-safe", "competitor-same-data", "terms", "cost");

const DIFFERENT = [
  { title: "Your name on it", text: `A private portal in your colors, at your own address, with "Powered by ${BRAND}" underneath. Printed briefs carry your logo and your section order.` },
  { title: "Every branch", text: "One view for the owner and a view for each office, so a branch manager sees their own accounts and their own tickets." },
  { title: "More of your systems connected", text: "Your CRM, your field-service tool, your ticketing and your phones, working from the same record." },
  { title: "A monthly review", text: "The numbers on one page: accounts worked, conversations, tickets closed and hours returned, and what we build next." },
];

/** The product screens on this page. The same list feeds the structured data. */
const SHOTS: { k: ImgKey; name: string; caption: string }[] = [
  { k: "shotHome", name: "Your name in the corner", caption: `A system we built, shown under a sample company name. Yours carries your name and colors, with "Powered by ${BRAND}" underneath.` },
  { k: "shotMap", name: "Every branch on one board", caption: "Buildings with a reason to call, drawn by branch, so each office sees its own territory." },
];

const STAGES = [
  { at: "At permit", who: "Concrete scanning", what: "A scan job before the first core is drilled." },
  { at: "At structure", who: "Elevator", what: "The install bid, and the service contract after it." },
  { at: "At fit-out", who: "Network and low voltage", what: "Cabling, Wi-Fi and access control, floor by floor." },
  { at: "Before opening", who: "Life safety", what: "The systems that run once residents move in." },
];

export default function EnterprisePage() {
  const crumbs = [{ name: OFFERS.enterprise.name, path: PATH }];
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd data={[webPageLd(PATH, TITLE, DESCRIPTION), serviceLd(OFFERS.enterprise, ANSWER, "/img/ent-marble-lobby.jpg"), breadcrumb(crumbs), faqLd(FAQ, PATH), ...screensLd(SHOTS)]} />

        <section className="x-phero x-panel">
          <div className="os-wrap x-phero-grid">
            <Photo k="entMarbleLobby" offset className="x-phero-photo" priority sizes="(max-width: 960px) 100vw, 46vw" />
            <div className="x-phero-copy">
              <Crumbs items={crumbs} />
              <span className="x-pill">The Enterprise offer</span>
              <h1 className="os-h1">One branded sales and operations portal for <span className="x-hl">multi-branch service companies</span>.</h1>
              <p className="x-lede">{OFFERS.enterprise.name}: {OFFERS.enterprise.promise.toLowerCase()} Your name on the door, every branch inside.</p>
              <ReportCtas secondary={CTA.audit} />
            </div>
          </div>
        </section>

        <section className="x-sec--tight x-tone-ink">
          <div className="os-wrap">
            <div className="x-answer os-reveal">
              <h2>What is {OFFERS.enterprise.name}?</h2>
              <div>
                <p>{ANSWER}</p>
                <p>It is for companies with several offices or brands, a sales team and a service desk. Not there yet? Start with <a href={OFFERS.growth.href} style={{ color: "var(--accent)" }}>{OFFERS.growth.name}</a> or <a href={OFFERS.operations.href} style={{ color: "var(--accent)" }}>{OFFERS.operations.name}</a> and grow into it.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="x-sec x-tone-graphite" aria-labelledby="diff-h">
          <div className="os-wrap">
            <THead id="diff-h" ghost="Your brand" title={<>What changes when it runs <span className="x-hl">under your own brand</span>.</>} />
            <Pairs items={DIFFERENT} />
            {/* What "under your brand" looks like: real captures under a sample name. */}
            <div className="t-shots t-shots--2" style={{ marginTop: "clamp(28px, 4vw, 48px)" }}>
              {SHOTS.map((x) => <Screen key={x.k} k={x.k} zoom title={x.name} caption={x.caption} sizes="(max-width: 640px) 210vw, (max-width: 900px) 135vw, 840px" />)}
            </div>
            <div style={{ marginTop: 28 }}><TextLink href="/success-stories">See a branded portal running for Noovis</TextLink></div>
          </div>
        </section>

        <section className="x-sec x-tone-navy" aria-labelledby="net-h" style={{ overflow: "hidden" }}>
          <div className="os-wrap">
            <div className="x-head os-reveal">
              <span className="x-chip x-chip--build" style={{ width: "fit-content" }}>Built with you, not live yet</span>
              <h2 id="net-h" className="os-h2">One new building is four separate sales. <span className="x-hl">The partner network times each one</span>.</h2>
              <p className="x-lede">When a public record is a fit for a company you trust, send it across in one click; when it fits you, receive it. Opt-in, company by company, and nothing private is ever shared.</p>
            </div>
            <div className="x-photo x-photo--grade os-reveal" style={{ aspectRatio: "21 / 9", minHeight: 220 }}>
              <BgPhoto k="siteFormwork" sizes="100vw" />
            </div>
            <ol className="x-pairs os-reveal" style={{ marginTop: 28 }}>
              {STAGES.map((s) => (
                <li key={s.who}><h3><span className="x-accent">{s.at}.</span> {s.who}</h3><p>{s.what}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="x-sec x-tone-ink" aria-labelledby="efaq-h">
          <div className="os-wrap x-faq-split">
            <div className="os-reveal">
              <span className="x-pill">Common questions</span>
              <h2 id="efaq-h" className="os-h2">Questions about <span className="x-hl">{OFFERS.enterprise.name}</span>.</h2>
              <p className="x-lede">Terms, data and how the branches fit together.</p>
              <ReportCtas secondary={null} under={false} />
            </div>
            <FaqList items={FAQ} />
          </div>
        </section>
      </main>
      <Footer close={{ title: "What would one view of every branch show you first?", text: "Start with your market report, or the free efficiency audit, which ends in a one-page plan for the whole company." }} />
    </div>
  );
}
