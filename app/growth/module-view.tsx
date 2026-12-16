import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Btn, JsonLd, TextLink } from "../components/os/ui";
import { BgPhoto, Crumbs, Photo } from "../components/os/x";
import { ModuleGrid, ProofLine, Steps } from "../components/os/Offer";
import { BeforeAfter, UrgentRules } from "../components/os/ModuleKit";
import { CONSULT, CTA, OFFERS, SITE_URL, breadcrumb, serviceLd, webPageLd } from "../lib/os/site";
import { IMG } from "../lib/os/images";
import { modulesFor, moduleHref, type Module } from "../lib/os/modules";
import { TOURS, URGENT_EXAMPLES } from "../lib/os/module-tours";
import { FaqList } from "../components/os/Sections";
import { faqLd, faqsById } from "../lib/os/faq";
import { FOR_WHO, MODULE_FAQ, PROOF_MODULE, audienceOf } from "../lib/os/pageproof";
import "../offer.css";
import "../module.css";

/**
 * One module page (/growth/[module] and /operations/[module]). Shared by both
 * routes. 12-16 (Matt): the About-page hero on every page, varied per module
 * (lib/os/module-tours.ts), no status badges, things to click through instead
 * of flat boxes, and the main button three times: under the first section,
 * mid-page and in the closing band. A module marked "build" is always written
 * as what we build for you, never as something already running.
 */

export function moduleMetadata(m: Module): Metadata {
  const url = `${SITE_URL}${moduleHref(m)}`;
  const img = IMG[m.k];
  const image = { url: `${SITE_URL}${img.src}`, width: img.w, height: img.h, alt: img.alt };
  return {
    title: { absolute: m.title },
    description: m.description,
    openGraph: { title: m.title, description: m.description, url, images: [image] },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: [image.url] },
    alternates: { canonical: url },
  };
}

const HOW: Record<Module["status"], string> = {
  live: "We set it up for your trade and your territory, and run it for you every week.",
  pilot: "We set it up on your number with your rules, and review the calls with you every week.",
  build: "We build it for your company during setup, then run it and improve it every week.",
};

const MID = {
  growth: "See it on your own territory, with the buildings in your trade.",
  operations: "See what we would take off your team's plate first.",
} as const;

export default function ModuleView({ m }: { m: Module }) {
  const offer = OFFERS[m.offer];
  const href = moduleHref(m);
  const crumbs = [{ name: offer.name, path: offer.href }, { name: m.name, path: href }];
  const related = modulesFor(m.offer).filter((x) => x.slug !== m.slug).slice(0, 3);
  const live = m.status !== "build";
  const faq = faqsById(...(MODULE_FAQ[m.slug] ?? []));
  const proof = m.status === "live" ? PROOF_MODULE[m.slug] : undefined;
  const t = TOURS[m.slug];
  const h = t.hero;
  // Growth sells accounts (the market call); Operations sells hours back (the efficiency audit).
  const cta = m.offer === "growth" ? CONSULT : CTA.audit;
  const support = m.slug === "support-line";
  // Section tones alternate; the support line has one extra section.
  const tone = (n: number) => (n % 2 ? " o-sec--deep" : "");

  return (
    <div className="os">
      <Header />
      <main className="os-main" style={{ paddingTop: 0 }}>
        <JsonLd
          data={[
            webPageLd(href, m.title, m.description),
            { ...serviceLd({ name: `${offer.name}: ${m.name}`, promise: m.promise, href }, m.answer, IMG[m.k].src, audienceOf(FOR_WHO[m.offer])), isRelatedTo: { "@id": `${SITE_URL}${offer.href}#service` } },
            breadcrumb(crumbs),
            ...(faq.length ? [faqLd(faq, href)] : []),
          ]}
        />

        {/* The About-page hero: photo, crumbs, one H1, the H2 that follows it. Nothing else. */}
        <section className="x-hero x-hero--page mh" data-align={h.align} data-shade={h.shade} data-size={h.size ?? "lg"} data-motion={h.motion}>
          <div className="x-hero-media mh-media" style={{ "--mh-pos": h.pos ?? "center 45%" } as React.CSSProperties}>
            <BgPhoto k={h.k} priority />
          </div>
          <div className="os-wrap x-hero-in mh-in" style={{ paddingTop: "calc(var(--os-header-h) + 48px)" }}>
            <div className="mh-copy">
              <Crumbs items={crumbs} />
              <h1 className="os-h1 mh-h1">{h.h1} <span className="x-hl">{h.hl}</span></h1>
              <h2 className="x-lede x-hero-sub mh-sub">{h.lede}</h2>
            </div>
          </div>
        </section>

        {/* Directly under the hero (hard rule): what we do for your team. Button 1. */}
        <section className="o-sec mv-what" aria-labelledby="what-h">
          <div className="os-wrap mv-what-grid">
            <div className="mv-what-copy os-reveal">
              <h2 id="what-h" className="os-h2">What we {t.verb} for your <span className="x-hl">{t.team}</span>.</h2>
              <p className="mv-answer">{m.answer}</p>
              <p className="mv-how">{HOW[m.status]}</p>
              <p className="mv-for">{FOR_WHO[m.offer]}</p>
              {proof ? <ProofLine p={proof} /> : null}
              <div className="mv-cta">
                <Btn href={cta.href}>{cta.label}</Btn>
                <p className="x-under">{cta.under}</p>
              </div>
            </div>
            <Photo k={t.photo ?? m.k} className="mv-what-photo" sizes="(max-width: 900px) 100vw, 38vw" offset />
          </div>
        </section>

        {/* One real moment, step by step. */}
        <section className={`o-sec${tone(1)} mv-tour`} aria-labelledby="tour-h">
          <div className="os-wrap">
            <div className="o-head os-reveal">
              <h2 id="tour-h" className="os-h2">{t.tourTitle} <span className="x-hl">{t.tourHl}</span>.</h2>
              <p>{t.tourLede}</p>
            </div>
            {/* Matt 12-16: the sample-screen stepper was too much; the moment reads as four plain steps. */}
            <Steps items={t.steps.map((x) => ({ title: x.title, text: x.text }))} />
          </div>
        </section>

        {support ? (
          <section className="o-sec mv-rules" aria-labelledby="rules-h">
            <div className="os-wrap mv-rules-grid">
              <div className="o-head os-reveal">
                <h2 id="rules-h" className="os-h2">You decide <span className="x-hl">what wakes someone up</span>.</h2>
                <p>Tap a call to change its rule. These are examples. On setup we write your own list with you, and the line follows it every night.</p>
              </div>
              <UrgentRules items={URGENT_EXAMPLES} />
            </div>
          </section>
        ) : null}

        {/* What you get, against today: one switch. Then button 2. */}
        <section id="get" className={`o-sec${tone(support ? 3 : 2)} mv-get`} aria-labelledby="get-h">
          <div className="os-wrap">
            <div className="mv-get-grid">
              <div className="o-head os-reveal">
                <h2 id="get-h" className="os-h2">What <span className="x-hl">you get</span>, next to what you have now.</h2>
                <p>Flip the switch to compare your week today with your week once we {live ? "run" : "build"} it for you.</p>
              </div>
              <BeforeAfter before={t.before} after={m.gets} />
            </div>
            <div className="mv-band os-reveal">
              <p className="mv-band-q">{MID[m.offer]}</p>
              <Btn href={cta.href}>{cta.label}</Btn>
            </div>
          </div>
        </section>

        <section className={`o-sec${tone(support ? 4 : 3)}`} aria-labelledby="setup-h">
          <div className="os-wrap">
            <div className="o-head os-reveal">
              <h2 id="setup-h" className="os-h2">How we <span className="x-hl">set it up</span>.</h2>
              <p>{live ? "Most of the work is ours. Your team gives us one call and a few answers." : "We build it with you. Your team gives us one call, a few examples and a yes at each step."}</p>
            </div>
            <Steps items={m.steps} />
            <div className="o-ctas" style={{ marginTop: 32 }}>
              <TextLink href={offer.href}>Everything in {offer.name}</TextLink>
            </div>
          </div>
        </section>

        {faq.length ? (
          <section className={`o-sec${tone(support ? 5 : 4)}`} aria-labelledby="mfaq-h">
            <div className="os-wrap x-faq-split">
              <div>
                <h2 id="mfaq-h" className="os-h2">Before you <span className="x-hl">book the call</span>.</h2>
                <p className="x-lede">What owners and managers ask us about this first.</p>
              </div>
              <FaqList items={faq} />
            </div>
          </section>
        ) : null}

        {related.length ? (
          <section className={`o-sec${tone(support ? 6 : 5)}`} aria-labelledby="rel-h">
            <div className="os-wrap">
              <div className="o-head os-reveal">
                <h2 id="rel-h" className="os-h2">More in <span className="x-hl">{offer.name}</span>.</h2>
              </div>
              <ModuleGrid modules={related} />
            </div>
          </section>
        ) : null}

        {/* Button 3: the closing question. */}
        <section className="x-close" aria-labelledby="x-close-h">
          <div className="x-close-media"><BgPhoto k={m.offer === "growth" ? "closeOfficeNight" : "opsReportReview"} /></div>
          <div className="os-wrap">
            <div className="x-close-in os-reveal">
              <h2 id="x-close-h" className="os-h2">{t.close.title}</h2>
              <p className="x-lede">{t.close.text}</p>
              <div className="x-hero-ctas">
                <Btn href={cta.href}>{cta.label}</Btn>
              </div>
              <p className="x-under">{cta.under}</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
