import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Btn, JsonLd, TextLink } from "../components/os/ui";
import { Crumbs } from "../components/os/x";
import { Arrive, Gets, ModuleGrid, ModuleHero, Steps } from "../components/os/Offer";
import { CONSULT, OFFERS, SITE_URL, breadcrumb, serviceLd, webPageLd } from "../lib/os/site";
import { IMG } from "../lib/os/images";
import { STATUS_LABEL, modulesFor, moduleHref, type Module } from "../lib/os/modules";
import "../offer.css";

/**
 * One module page (/growth/[module] and /operations/[module]). Shared by both
 * routes. The status pill reads straight from lib/os/modules.ts, so a module
 * marked "build" can never be shown as running today.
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

export default function ModuleView({ m }: { m: Module }) {
  const offer = OFFERS[m.offer];
  const href = moduleHref(m);
  const crumbs = [{ name: offer.name, path: offer.href }, { name: m.name, path: href }];
  const related = modulesFor(m.offer).filter((x) => x.slug !== m.slug).slice(0, 3);
  const live = m.status !== "build";

  return (
    <div className="os">
      <Header />
      <main className="os-main" style={{ paddingTop: 0 }}>
        <JsonLd
          data={[
            webPageLd(href, m.title, m.description),
            { ...serviceLd({ name: `${offer.name}: ${m.name}`, promise: m.promise, href }, m.answer, IMG[m.k].src), isRelatedTo: { "@id": `${SITE_URL}${offer.href}#service` } },
            breadcrumb(crumbs),
          ]}
        />

        <ModuleHero m={m} crumbs={<Crumbs items={crumbs} />} offerName={offer.name} />

        <section className="o-sec">
          <div className="os-wrap">
            <Arrive from="scale">
              <div className="x-answer">
                <h2>{m.name}, in plain words.</h2>
                <div>
                  <p>{m.answer}</p>
                  <p>
                    {STATUS_LABEL[m.status]}.{" "}
                    {m.status === "live"
                      ? "We set it up for your trade and your territory, and run it for you every week."
                      : m.status === "pilot"
                        ? "It is running in pilot now; we set it up on your number with your rules."
                        : "We build it for your company during setup, then run it and improve it every week."}
                  </p>
                </div>
              </div>
            </Arrive>
          </div>
        </section>

        <section id="get" className="o-sec o-sec--deep" aria-labelledby="get-h">
          <div className="os-wrap">
            <Arrive from="left" className="o-head">
              <h2 id="get-h" className="os-h2">What <span className="x-hl">you get</span>.</h2>
            </Arrive>
            <Gets items={m.gets} k={m.k} />
          </div>
        </section>

        <section className="o-sec" aria-labelledby="setup-h">
          <div className="os-wrap">
            <Arrive from="right" className="o-head">
              <h2 id="setup-h" className="os-h2">How we <span className="x-hl">set it up</span>.</h2>
              <p>{live ? "Most of the work is ours. Your team gives us one call and a few answers." : "We build it with you. Your team gives us one call, a few examples and a yes at each step."}</p>
            </Arrive>
            <Steps items={m.steps} />
            <div className="o-ctas" style={{ marginTop: 36 }}>
              <Btn href={CONSULT.href}>{CONSULT.label}</Btn>
              <TextLink href={offer.href}>Everything in {offer.name}</TextLink>
            </div>
          </div>
        </section>

        {related.length ? (
          <section className="o-sec o-sec--deep" aria-labelledby="rel-h">
            <div className="os-wrap">
              <Arrive from="left" className="o-head">
                <h2 id="rel-h" className="os-h2">More in <span className="x-hl">{offer.name}</span>.</h2>
              </Arrive>
              <ModuleGrid modules={related} />
            </div>
          </section>
        ) : null}
      </main>
      <Footer />
    </div>
  );
}
