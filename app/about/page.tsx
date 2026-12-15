import type { Metadata } from "next";
import { OG_IMAGE } from "../lib/og";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ScanTool from "../components/ScanTool";
import ScrollReveal, { StaggerReveal, StaggerItem } from "../components/ScrollReveal";

export const metadata: Metadata = {
  title: "Why Simpl | Built for businesses tired of guessing",
  description:
    "Nobody told you your Google listing was broken. That's why we built Simpl. One scan, six categories, zero guesswork.",
  openGraph: {
    images: OG_IMAGE,
    title: "Why Simpl | Built for businesses tired of guessing",
    description: "Nobody told you your Google listing was broken. That's why we built Simpl. One scan, six categories, zero guesswork.",
    url: "https://www.simpl.pro/about",
    siteName: "Simpl",
    type: "website",
  },
  alternates: { canonical: "https://www.simpl.pro/about" },
};

const BELIEFS = [
  {
    headline: "Transparency over jargon.",
    body: "You should understand every issue we find without a marketing degree.",
  },
  {
    headline: "Results over retainers.",
    body: "If we're not making you money, we shouldn't be taking yours.",
  },
  {
    headline: "Speed over process.",
    body: "A 30-second scan tells you more than a 3-week discovery phase ever will.",
  },
  {
    headline: "Your business, your data.",
    body: "We never sell your information. Your scan results are yours.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <Header />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "name": "Why Simpl",
          "description": "Nobody told you your Google listing was broken. That's why we built Simpl. One scan, six categories, zero guesswork.",
          "url": "https://www.simpl.pro/about",
          "mainEntity": {
            "@type": "Organization",
            "name": "Simpl",
            "url": "https://www.simpl.pro",
            "description": "Digital presence platform that scans, scores, and fixes businesses' online presence.",
            "contactPoint": { "@type": "ContactPoint", "email": "team@simpl.pro", "contactType": "customer service" }
          }
        }) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.simpl.pro" },
            { "@type": "ListItem", "position": 2, "name": "Why Simpl", "item": "https://www.simpl.pro/about" }
          ]
        }) }} />
        {/* Hero */}
        <section style={{ maxWidth: 1120, margin: "0 auto", padding: "140px 32px 64px" }}>
          <ScrollReveal>
            <div
              className="mono"
              style={{
                fontSize: "var(--fs-1)",
                letterSpacing: 0,
                textTransform: "none",
                color: "var(--muted)",
                marginBottom: 40,
              }}
            >
              Why Simpl
            </div>
            <h1
              style={{
                margin: 0,
                fontSize: "var(--fs-2)",
                lineHeight: 1.08,
                letterSpacing: "-0.025em",
                fontWeight: 500,
                maxWidth: 900,
              }}
            >
              Nobody told you your Google listing was broken.
              <br />
              <span style={{ color: "var(--muted)" }}>That&apos;s why we built Simpl.</span>
            </h1>
            <p
              style={{
                marginTop: 28,
                maxWidth: 680,
                fontSize: "var(--fs-1)",
                lineHeight: 1.55,
              }}
            >
              Most small businesses are paying for marketing they can&apos;t measure, websites they can&apos;t audit, and listings they don&apos;t know are broken. We got tired of watching it happen.
            </p>
          </ScrollReveal>
        </section>

        <hr style={{ border: 0, borderTop: "1px solid var(--rule)", margin: 0 }} />

        {/* The Problem */}
        <section style={{ maxWidth: 1120, margin: "0 auto", padding: "96px 32px" }}>
          <div
            className="mono"
            style={{
              fontSize: "var(--fs-1)",
              letterSpacing: 0,
              textTransform: "none",
              color: "var(--muted)",
              marginBottom: 32,
            }}
          >
            The problem
          </div>
          <h2
            style={{
              margin: 0,
              fontSize: "var(--fs-2)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              fontWeight: 400,
              maxWidth: 800,
            }}
          >
            Your digital presence has more moving parts than you think. Most of them are breaking quietly.
          </h2>
          <p
            style={{
              marginTop: 20,
              maxWidth: 640,
              fontSize: "var(--fs-1)",
              lineHeight: 1.55,
              color: "var(--muted)",
            }}
          >
            Your website. Your Google listing. Your reviews. Your social profiles. Your SEO. Your ads. They all affect whether the phone rings tomorrow. Most business owners have no way to know which ones are working and which ones are silently leaking leads. The last person who could tell you was charging $3,000 a month and sending you a PDF full of graphs you didn&apos;t ask for. You&apos;re not bad at marketing. You just never had the right tool.
          </p>
          <p
            style={{
              marginTop: 24,
              fontSize: "var(--fs-1)",
              color: "var(--fg)",
              lineHeight: 1.55,
            }}
          >
            So what if you could see it all in one place, in 30 seconds, without paying anyone?
          </p>
        </section>

        {/* The Approach */}
        <section
          style={{
            background: "var(--bg-soft)",
            borderTop: "1px solid var(--rule)",
            borderBottom: "1px solid var(--rule)",
          }}
        >
          <div style={{ maxWidth: 1120, margin: "0 auto", padding: "96px 32px" }}>
            <div
              className="mono"
              style={{
                fontSize: "var(--fs-1)",
                letterSpacing: 0,
                textTransform: "none",
                color: "var(--muted)",
                marginBottom: 32,
              }}
            >
              How we think about it
            </div>
            <h2
              style={{
                margin: 0,
                fontSize: "var(--fs-2)",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                fontWeight: 400,
                maxWidth: 800,
              }}
            >
              One scan. Six grades. Every answer.
            </h2>
            <p
              style={{
                marginTop: 20,
                maxWidth: 640,
                fontSize: "var(--fs-1)",
                lineHeight: 1.55,
                color: "var(--muted)",
              }}
            >
              Type your URL. In 30 seconds, Simpl checks six areas of your digital presence and grades each one A through F. Every issue ranked by severity. You see exactly what&apos;s costing you leads and what to fix first. No jargon. No 47-page reports. No monthly calls where someone reads you a spreadsheet. You see what&apos;s broken. We fix it. You see the results. That&apos;s the whole thing. Plain and simpl.
            </p>
            <p
              style={{
                marginTop: 24,
                fontSize: "var(--fs-1)",
                color: "var(--accent)",
                lineHeight: 1.55,
              }}
            >
              But who would build something like that, and why?
            </p>
          </div>
        </section>

        {/* The Founder */}
        <section style={{ maxWidth: 1120, margin: "0 auto", padding: "96px 32px" }}>
          <div
            className="mono"
            style={{
              fontSize: "var(--fs-1)",
              letterSpacing: 0,
              textTransform: "none",
              color: "var(--muted)",
              marginBottom: 32,
            }}
          >
            Who built this
          </div>
          <h2
            style={{
              margin: 0,
              fontSize: "var(--fs-2)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              fontWeight: 400,
              maxWidth: 800,
            }}
          >
            Years in the industry. One obsession.
          </h2>
          <p
            style={{
              marginTop: 20,
              maxWidth: 640,
              fontSize: "var(--fs-1)",
              lineHeight: 1.55,
              color: "var(--muted)",
            }}
          >
            Simpl was built by a team that spent years inside the digital marketing industry watching the same problems on repeat. Businesses overpaying for services they couldn&apos;t measure. Agencies selling retainers with no accountability. Website problems going unnoticed for months while leads quietly disappeared. Every client conversation started the same way: &quot;I&apos;m paying for all this stuff and I have no idea if it&apos;s working.&quot;
          </p>
          <p
            style={{
              marginTop: 20,
              maxWidth: 640,
              fontSize: "var(--fs-1)",
              lineHeight: 1.55,
              color: "var(--muted)",
            }}
          >
            The only thing on our minds through all of it was how to make the whole thing simpler for everyone. Not a little simpler. Fundamentally simpler. That obsession became Simpl. Plain and simpl.
          </p>
          <p
            style={{
              marginTop: 24,
              fontSize: "var(--fs-1)",
              color: "var(--fg)",
              lineHeight: 1.55,
            }}
          >
            The obsession turned into a set of beliefs. Here&apos;s what drives every decision we make.
          </p>
        </section>

        <hr style={{ border: 0, borderTop: "1px solid var(--rule)", margin: 0 }} />

        {/* What We Believe */}
        <section style={{ maxWidth: 1120, margin: "0 auto", padding: "96px 32px" }}>
          <div
            className="mono"
            style={{
              fontSize: "var(--fs-1)",
              letterSpacing: 0,
              textTransform: "none",
              color: "var(--muted)",
              marginBottom: 32,
            }}
          >
            What we believe
          </div>
          <StaggerReveal
            className="grid-beliefs"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 1,
              background: "var(--rule)",
              border: "1px solid var(--rule)",
            }}
          >
            {BELIEFS.map((b) => (
              <StaggerItem
                key={b.headline}
                style={{
                  background: "var(--bg)",
                  padding: "36px 32px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                <div
                  style={{
                    fontSize: "var(--fs-1)",
                    fontWeight: 500,
                    lineHeight: 1.2,
                  }}
                >
                  {b.headline}
                </div>
                <div
                  style={{
                    fontSize: "var(--fs-1)",
                    lineHeight: 1.55,
                    color: "var(--muted)",
                  }}
                >
                  {b.body}
                </div>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </section>

        <hr style={{ border: 0, borderTop: "1px solid var(--rule)", margin: 0 }} />

        {/* Bottom CTA — the page's one accent moment */}
        <section style={{ maxWidth: 1120, margin: "0 auto", padding: "96px 32px" }}>
          <ScrollReveal scale>
            <div
              style={{
                borderRadius: 24,
                border: "1px solid var(--accent-line)",
                background: "linear-gradient(155deg, rgba(137,207,240,0.12), rgba(137,207,240,0.02) 60%)",
                boxShadow: "0 40px 100px -50px rgba(137,207,240,0.45), inset 0 1px 0 rgba(255,255,255,0.04)",
                padding: "clamp(32px, 5vw, 56px)",
              }}
            >
              <div className="mono" style={{ fontSize: "var(--fs-1)", letterSpacing: 0, textTransform: "none", color: "var(--accent)", marginBottom: 18 }}>
                See it for yourself
              </div>
              <h2
                style={{
                  margin: 0,
                  fontSize: "var(--fs-2)",
                  lineHeight: 1.08,
                  letterSpacing: "-0.025em",
                  fontWeight: 500,
                  maxWidth: 800,
                }}
              >
                Find out in 30 seconds what most agencies take 3 weeks to tell you.
              </h2>
              <div style={{ marginTop: 40 }}>
                <ScanTool compact />
              </div>
            </div>
          </ScrollReveal>
        </section>
      </main>
      <Footer />
    </div>
  );
}
