import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { JsonLd } from "../../components/os/ui";
import { Crumbs, Photo, ReportCtas } from "../../components/os/x";
import { Screen } from "../../components/os/Proof";
import { BRAND, CONSULT, OFFERS, ORG_REF, SITE_URL, breadcrumb, webPageLd } from "../../lib/os/site";
import { STORY, STORY_FACTS, STORY_HEADLINE, STORY_HOW, STORY_LIVE, STORY_NOT_YET, STORY_SOURCES } from "../../lib/os/casestudy";
import { IMG, imgUrl } from "../../lib/os/images";

/**
 * THE NOOVIS STORY (Matt, 2026-12-01: Noovis is the one client that may be
 * named). Replaces the five sample stories, which are gone entirely. Since
 * round 6 it lives at /success-stories/noovis, one card on the hub page.
 *
 * Every claim reads from app/lib/os/casestudy.ts, where each one carries the
 * project file it came from. No quotes, no fees, no customer names, no sales
 * results (none are documented), and no before-and-after (no baseline was
 * captured). The page is indexable now that it is real.
 */

const PATH = "/success-stories/noovis";
const TITLE = "Noovis Case Study: Public-Record Sales Intelligence | Simpl";
const HEADLINE = STORY_HEADLINE;
const DESCRIPTION =
  "How Simpl built and runs a private, branded sales intelligence portal for Noovis, a Maryland network integrator: the records it reads and what the team uses.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { type: "article", title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, images: [{ url: imgUrl("techInCables"), width: 1600, height: 1360, alt: IMG.techInCables.alt }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [imgUrl("techInCables")] },
  alternates: { canonical: `${SITE_URL}${PATH}` },
};

export default function SuccessStoryPage() {
  const crumbs = [{ name: "Success Stories", path: "/success-stories" }, { name: "Noovis", path: PATH }];
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd
          data={[
            webPageLd(PATH, TITLE, DESCRIPTION),
            breadcrumb(crumbs),
            {
              "@context": "https://schema.org",
              "@type": "Article",
              "@id": `${SITE_URL}${PATH}#article`,
              articleSection: "Case study",
              headline: HEADLINE,
              description: DESCRIPTION,
              image: [imgUrl("tradeLowVoltage"), imgUrl("workMapLayers")],
              datePublished: "2026-12-01",
              dateModified: STORY.updated,
              mainEntityOfPage: `${SITE_URL}${PATH}`,
              author: ORG_REF,
              publisher: ORG_REF,
              about: [
                { "@type": "Organization", name: "Noovis, LLC", url: "https://noovis.com", address: { "@type": "PostalAddress", addressLocality: "Hanover", addressRegion: "MD", addressCountry: "US" } },
                { "@type": "Service", name: OFFERS.growth.name, url: `${SITE_URL}${OFFERS.growth.href}` },
              ],
            },
          ]}
        />

        <article>
          <section className="x-phero x-panel">
            <div className="os-wrap x-phero-grid">
              <div className="x-phero-copy">
                <Crumbs items={crumbs} />
                <span className="x-pill">Success story</span>
                <h1 className="os-h1">How <span className="x-hl">Noovis</span>, a Maryland network integrator, works a six-state market with a private {BRAND} system.</h1>
                <p className="x-lede">
                  Noovis sells network, security and smart-building work on six to eighteen month sales cycles. {BRAND} built them a private portal, under their own brand, that reads public records every hour and shows their team which buildings to call, why, and when.
                </p>
                <p className="os-fine">Published December 1, 2026. Written by the {BRAND} team.</p>
              </div>
              <Photo k="techInCables" offset className="x-phero-photo" priority sizes="(max-width: 960px) 100vw, 46vw" caption="Network and low-voltage work, the trade Noovis sells. Photograph for illustration." />
            </div>
          </section>

          {/* Results first, the way the references' case studies open: the
              biggest documented numbers, each one a count from the system we
              built or a check we ran on it (sources in casestudy.ts). */}
          <section className="t-results" aria-label="The Noovis system in numbers">
            <div className="os-wrap">
              <ul className="t-results-grid t-results-grid--4">
                {STORY_FACTS.map((f) => (
                  <li key={f.label}>
                    <span className="t-results-num">{f.value}</span>
                    <span className="t-results-label">{f.label}</span>
                  </li>
                ))}
              </ul>
              <p className="t-results-by">Counts from the system we built and run for Noovis, and checks we ran on it. They describe the work, not Noovis&apos; sales.</p>
            </div>
          </section>

          {/* The 30-second version (principle: summarize for a skim). */}
          <section className="x-sec--tight x-tone-ink">
            <div className="os-wrap">
              <div className="x-answer os-reveal">
                <h2>The short version</h2>
                <div>
                  <p>
                    <strong>The setting:</strong> sales cycles of six to eighteen months across a six-state territory, with work won through relationships, referrals and public bids. <strong>What we built:</strong> a branded portal that reads federal, state and county records every hour, scores every account, and links each reason to its source. <strong>Where it stands:</strong> live for the Noovis team, improved every week.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="x-sec x-tone-graphite">
            <div className="os-wrap x-story">
              <aside className="x-story-side os-reveal" aria-label="At a glance">
                <dl>
                  <div><dt>Client</dt><dd>Noovis, LLC</dd></div>
                  <div><dt>What they do</dt><dd>{STORY.who}</dd></div>
                  <div><dt>Territory</dt><dd>{STORY.territory}</dd></div>
                  <div><dt>Client since</dt><dd>{STORY.signedLabel}</dd></div>
                  <div><dt>Built on</dt><dd><Link href={OFFERS.growth.href}>{OFFERS.growth.name}</Link>, under the client&apos;s own brand</dd></div>
                  <div><dt>Releases</dt><dd>{STORY.cadence}</dd></div>
                </dl>
              </aside>

              <div className="x-story-body">
                <section aria-labelledby="s-challenge">
                  <h2 id="s-challenge">The setting: a long sales cycle and a wide map.</h2>
                  <p><strong>Who they are.</strong> {STORY.who} <strong>What they sell.</strong> {STORY.sells}</p>
                  <p><strong>How they sell.</strong> {STORY.howTheySell} <strong>Where.</strong> {STORY.territory} That is thousands of buildings, and a sales team that can only call a few of them each day. The question was the one every building-service company has: which ones, and why now?</p>
                </section>

                <section aria-labelledby="s-built">
                  <h2 id="s-built">What we built: one private portal that reads the public record.</h2>
                  <p>{STORY.where} It reads these public sources, matches them to one account per organization, scores each account by market, and links every claim to the record it came from:</p>
                  <ul>
                    {STORY_SOURCES.map((s) => <li key={s}><Check size={16} aria-hidden="true" /><span>{s}</span></li>)}
                  </ul>
                  <p>Every hour, on the hour, it re-reads those sources, pulls new permits and filings, re-scores everything and posts what changed. A building that files a permit in the morning can be on the team&apos;s screen that afternoon.</p>
                  <Screen k="workMapLayers" title="The map" sizes="(max-width: 900px) 100vw, 60vw" caption="A real capture of the portal: each bubble is a ZIP code, with layers for security, water damage, outages, phone lines, Wi-Fi complaints, permits and contracts." />
                </section>



                <section aria-labelledby="s-uses">
                  <h2 id="s-uses">What the Noovis team uses every day.</h2>
                  <div className="x-mini">
                    {STORY_LIVE.map((x) => <div key={x.title}><h3>{x.title}</h3><p>{x.text}</p></div>)}
                  </div>
                </section>

                <section aria-labelledby="s-how">
                  <h2 id="s-how">How the work runs, week to week.</h2>
                  {STORY_HOW.map((x) => (
                    <div key={x.title} style={{ display: "grid", gap: 6 }}>
                      <h3>{x.title}</h3>
                      <p>{x.text}</p>
                    </div>
                  ))}
                </section>

                <section aria-labelledby="s-next">
                  <h2 id="s-next">What is not live yet, said plainly.</h2>
                  <ul>
                    {STORY_NOT_YET.map((s) => <li key={s}><Check size={16} aria-hidden="true" /><span>{s}</span></li>)}
                  </ul>
                  <p>We do not publish sales results for Noovis here. Their deals are theirs, and building-service sales take months to close. What this page describes is the system they use and how it is kept honest.</p>
                </section>

                <section aria-labelledby="s-you">
                  <h2 id="s-you">What the same system would read for your trade.</h2>
                  <p>The engine is built per trade and per state. For an elevator company in Maryland it reads the state&apos;s inspection files and capital budgets; for a concrete scanning company it reads permits and filed plans. <Link href={`${OFFERS.growth.href}#records`}>See the records we read, trade by trade</Link>, or <Link href={CONSULT.href}>see who&apos;s buying in your market</Link>.</p>
                  <ReportCtas secondary={{ label: "How it works", href: "/how-it-works" }} />
                </section>
              </div>
            </div>
          </section>
        </article>
      </main>
      <Footer close={{ title: "What would your market look like on the same screen?", text: "Your free market report shows the public records that flag buildings in your state, and what your website tells them. It opens the moment you ask." }} />
    </div>
  );
}
