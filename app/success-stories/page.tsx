import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { JsonLd, Tag } from "../components/os/ui";
import { BRAND, CATEGORY, SHOW_CLIENT_NAMES, SITE_URL, breadcrumb } from "../lib/os/site";
import { STORIES, storyWho } from "../lib/os/stories";

/**
 * SAMPLE STORIES. NOT CLIENT RESULTS.
 *
 * Every story on this page is a sample scope with illustrative numbers, and the
 * page says so at the top and again on each story. No testimonial, no quote
 * from a real person, no invented outcome presented as measured.
 *
 * The page stays `noindex` for exactly that reason: a sample should never be
 * the thing a search result or an AI answer cites as proof. Flip it to indexable
 * only when these are replaced with real, consented case studies.
 */
export const metadata: Metadata = {
  title: "Sample stories",
  description: "Sample scopes with illustrative numbers: what a Simpl system looks like at work for five kinds of B2B service company. Not client results.",
  robots: { index: false, follow: true },
  alternates: { canonical: `${SITE_URL}/success-stories` },
};

export default function SuccessStoriesPage() {
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd data={breadcrumb([{ name: "Sample stories", path: "/success-stories" }])} />

        <section className="os-pagehero os-pagehero--solo">
          <div className="os-wrap">
            <div className="os-pagehero-copy">
              <p className="os-cat">{BRAND}, {CATEGORY}</p>
              <h1 className="os-h1">What a {BRAND} system looks like at work.</h1>
              <p className="os-lead">
                These are sample scopes with illustrative numbers. They show what we build and how we would measure it. They are not client results.
              </p>
              <p className="os-body">
                Every company&apos;s scope and terms are its own. These five are not on the same package: some are one workflow, some are a full system.
              </p>
              {SHOW_CLIENT_NAMES ? (
                <p className="os-notice">
                  Company names are showing because this is a local preview. They are switched off everywhere else, and no name goes public without that company&apos;s written okay.
                </p>
              ) : null}
            </div>
          </div>
        </section>

        <section style={{ paddingBottom: "clamp(56px, 8vw, 104px)" }}>
          <div className="os-wrap">
            {STORIES.map((s) => {
              const who = storyWho(s);
              return (
                <article key={s.id} id={s.id} className="os-case os-reveal" style={{ scrollMarginTop: 96 }}>
                  <div className="os-case-side">
                    <span><Tag tone="warn">Sample scope, illustrative numbers</Tag></span>
                    <h2 className="os-h2">{who.title}</h2>
                    {who.sub ? <p className="os-body">{who.sub}</p> : null}
                    <p className="os-fine">{s.status}</p>
                    <p className="os-fine"><strong style={{ color: "var(--fg)", fontWeight: 600 }}>Built from:</strong> {s.offer}</p>
                  </div>

                  <div className="os-case-main">
                    {s.facts?.length ? (
                      <div className="os-case-block">
                        <h3>Real, from the record</h3>
                        <ul>
                          {s.facts.map((f) => (
                            <li key={f.text}>
                              {f.text}
                              {f.sourceUrl ? (
                                <>
                                  {" "}
                                  <a href={f.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", textUnderlineOffset: 4 }}>
                                    {f.sourceLabel}
                                  </a>
                                  .
                                </>
                              ) : null}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    <div className="os-case-block">
                      <h3>The problem</h3>
                      <p>{s.problem}</p>
                    </div>

                    <div className="os-case-block">
                      <h3>What we would install</h3>
                      <ul>{s.installed.map((x) => <li key={x}>{x}</li>)}</ul>
                    </div>

                    <div className="os-case-block">
                      <h3>Timeline</h3>
                      <ul>{s.timeline.map((x) => <li key={x}>{x}</li>)}</ul>
                    </div>

                    <div className="os-case-result">
                      <h3 className="os-fine" style={{ fontWeight: 600 }}>Modeled result</h3>
                      <p>{s.result}</p>
                      <p className="os-fine"><strong style={{ color: "var(--fg)", fontWeight: 600 }}>Assumptions:</strong> {s.assumptions}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
