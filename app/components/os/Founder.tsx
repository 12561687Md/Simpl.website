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
            I&apos;m Matt DuBois, and I was born into this. My dad ran a home health delivery company, so I grew up
            watching what it really takes to keep a service business going: the long hours, the stress, the phone that
            never stops, and the work that only gets done because someone stays late to do it.
          </p>
          <p>
            I started Simpl to change that. Most of what eats an owner&apos;s week can be handled by a good system:
            finding the next job, following up, keeping track of who needs what and when. Our team builds that system
            around the way your company already works, so running it gets easier, not harder.
          </p>
          <p>
            If you want to talk through how your company runs today, you will usually get me on the first call.
          </p>
        </div>
      </div>
    </section>
  );
}
