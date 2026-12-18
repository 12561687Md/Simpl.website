import Image from "next/image";
import { Caveat } from "next/font/google";
import { SimplMark } from "@/components/ui/simpl-brand";

// Signature script for the founder's name on the photo caption (same card as
// the original simpl.pro founder section, Matt 12-18: bring it back on About).
const signature = Caveat({ subsets: ["latin"], weight: "700", display: "swap" });

export function FounderSection() {
  return (
    <section className="x-sec x-tone-navy" aria-labelledby="founder-h">
      <div className="os-wrap x-check" style={{ alignItems: "center" }}>
        <figure
          className="os-reveal"
          style={{
            margin: "0 auto",
            maxWidth: 340,
            width: "100%",
            position: "relative",
            aspectRatio: "4 / 5",
            borderRadius: 16,
            overflow: "hidden",
            border: "1px solid var(--rule)",
            boxShadow: "0 30px 80px -40px rgba(0,0,0,0.8)",
          }}
        >
          <Image
            src="/team/matt-dubois.png"
            alt="Matt DuBois, founder and CEO of Simpl"
            fill
            sizes="(max-width: 900px) 90vw, 340px"
            style={{ objectFit: "cover", objectPosition: "50% 18%" }}
          />
          {/* Scrim over the blazer so the white caption reads without dimming his face. */}
          <figcaption
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              padding: "56px 24px 22px",
              background: "linear-gradient(180deg, transparent, rgba(0,0,0,0.78))",
              display: "flex",
              alignItems: "center",
              gap: 11,
            }}
          >
            <SimplMark size={38} style={{ flexShrink: 0 }} />
            <span style={{ display: "grid", gap: 3 }}>
              <span className={signature.className} style={{ fontSize: 30, color: "#fff", lineHeight: 0.95 }}>Matt DuBois</span>
              <span className="mono" style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.72)" }}>
                Founder &amp; CEO
              </span>
            </span>
          </figcaption>
        </figure>

        <div className="x-row-copy os-reveal" style={{ display: "grid", gap: 18 }}>
          <h2 id="founder-h" className="os-h2">Meet the founder.</h2>
          <p>
            I&apos;m Matt DuBois. I started Simpl because I kept seeing the same thing: the companies that keep
            elevators running, fire systems tested and buildings wired do great work, and still lose jobs to whoever
            happened to call first. The work was never the problem. Knowing where it was, and when, was.
          </p>
          <p>
            These are the people nobody thinks about until something stops working, and they deserve better tools than
            a spreadsheet and a hunch. So that is what our team builds: a system shaped around each company&apos;s trade,
            territory and crew, and kept right every week.
          </p>
          <p>
            The best part of this job is hearing that a client won a building they never would have known about. If you
            want to talk through your market, you will usually get me on the first call.
          </p>
        </div>
      </div>
    </section>
  );
}
