import Link from "next/link";
import CardCoverflow, { type CoverflowSlide } from "@/components/ui/card-coverflow";

/**
 * "What we do" showcases. Custom Website embeds the live Wildgrove demo; every
 * other tab rotates (coverflow) through real MARKETING visuals: a site-health
 * score, the Google local pack, an AI overview, positively trending graphs of
 * week/month progress and profit, an ad dashboard, a quarterly plan, and
 * references to our own blog guides on the same subject.
 *
 * All coded SVG/markup so the numbers stay crisp and honest (never AI-garbled),
 * and it's all server markup except the coverflow itself. Every showcase uses
 * SHOW_H so the box is the same height on every tab and never jumps.
 */
export const REVEAL_HREFS = new Set<string>([
  "/services/website-build",
  "/services/quick-wins",
  "/services/local-seo",
  "/services/paid-ads",
  "/services/organic-growth",
  "/services/strategy",
]);

const SHOW_H = "clamp(360px, 50vh, 440px)";
const GOOD = "#34A853";
const BAD = "#E05252";
const GOLD = "#f5b301";

/* ---------- shared chrome ---------- */
function Labels({ left, right }: { left: string; right: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 9, gap: 8 }}>
      <span className="mono" style={{ fontSize: "var(--fs-1)", letterSpacing: 0, textTransform: "none", color: "var(--accent)" }}>{left}</span>
      <span className="mono" style={{ fontSize: "var(--fs-1)", letterSpacing: "0.06em", color: "var(--fg-dim)", whiteSpace: "nowrap" }}>{right}</span>
    </div>
  );
}
function Frame({ children, pad = true }: { children: React.ReactNode; pad?: boolean }) {
  return (
    <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid var(--rule)", boxShadow: "0 30px 80px -40px rgba(0,0,0,0.8)", height: SHOW_H, background: "var(--bg-soft)", padding: pad ? 16 : 0, display: "flex", flexDirection: "column" }}>
      {children}
    </div>
  );
}
function Caption({ children }: { children: React.ReactNode }) {
  return <p style={{ margin: "12px 0 0", fontSize: "var(--fs-1)", lineHeight: 1.5, color: "var(--muted)" }}>{children}</p>;
}

/* ---------- card primitives ---------- */
const tileS: React.CSSProperties = { background: "var(--bg)", border: "1px solid var(--rule)", borderRadius: 9, padding: "9px 10px" };
const chipS = (c: string): React.CSSProperties => ({ fontSize: "var(--fs-1)", fontWeight: 700, color: c, background: `color-mix(in srgb, ${c} 16%, transparent)`, padding: "2px 7px", borderRadius: 999, whiteSpace: "nowrap" });

function MCard({ title, right, children }: { title: string; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div style={{ width: "100%", height: "100%", background: "var(--bg-elev)", border: "1px solid var(--rule)", borderRadius: 14, padding: 16, display: "flex", flexDirection: "column", overflow: "hidden", boxShadow: "0 24px 60px -30px rgba(0,0,0,0.75)" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12, gap: 8 }}>
        <span className="mono" style={{ fontSize: "var(--fs-1)", letterSpacing: 0, textTransform: "none", color: "var(--accent)" }}>{title}</span>
        {right ? <span className="mono" style={{ fontSize: "var(--fs-1)", letterSpacing: "0.06em", color: "var(--fg-dim)", whiteSpace: "nowrap" }}>{right}</span> : null}
      </div>
      <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>{children}</div>
    </div>
  );
}

/* ===== Site health ===== */
const TRIAGE: [string, string][] = [
  ["Contact form fixed", "Fixed"],
  ["SSL renewed · 4 dead links repaired", "Done"],
  ["Mobile load 6.1s → 1.8s", "Faster"],
];
function HealthCard() {
  return (
    <MCard title="Site health" right="week one">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <span style={{ fontSize: "var(--fs-1)", color: "var(--muted)" }}>Overall score</span>
        <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "var(--fs-1)", fontWeight: 800, lineHeight: 1 }}>
          <span style={{ color: BAD }}>52</span><span style={{ color: "var(--fg-dim)", fontSize: "var(--fs-1)" }}>→</span><span style={{ color: GOOD }}>88</span>
        </span>
      </div>
      <div style={{ height: 8, borderRadius: 999, background: "var(--bg)", border: "1px solid var(--rule)", overflow: "hidden", marginBottom: 14 }}>
        <div style={{ width: "88%", height: "100%", background: `linear-gradient(90deg, ${GOOD}, var(--accent))` }} />
      </div>
      <div style={{ display: "grid", gap: 8 }}>
        {TRIAGE.map(([label, status]) => (
          <div key={label} style={{ ...tileS, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
            <span style={{ display: "flex", alignItems: "center", gap: 9, fontSize: "var(--fs-1)", color: "var(--fg)" }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={GOOD} strokeWidth="2.6" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              {label}
            </span>
            <span style={chipS(GOOD)}>{status}</span>
          </div>
        ))}
      </div>
    </MCard>
  );
}

/* ===== Google local pack ===== */
const PACK: [string, string, string, boolean][] = [
  ["Wildgrove Landscaping", "4.9", "84", true],
  ["Green Valley Lawn Co.", "4.4", "31", false],
  ["Triangle Yard Pros", "4.2", "58", false],
];
function LocalPackCard() {
  return (
    <MCard title="Google local pack" right="lawn care near me">
      <div style={{ display: "grid", gap: 8 }}>
        {PACK.map(([name, rating, count, top], i) => (
          <div key={name} style={{ ...tileS, display: "flex", alignItems: "center", gap: 10, borderColor: top ? "var(--accent)" : "var(--rule)", background: top ? "var(--accent-soft)" : "var(--bg)" }}>
            <span className="mono" style={{ fontSize: "var(--fs-1)", fontWeight: 700, color: top ? "var(--accent)" : "var(--muted)", width: 14 }}>{i + 1}</span>
            <span style={{ flex: 1, minWidth: 0, fontSize: "var(--fs-1)", fontWeight: top ? 700 : 500, color: "var(--fg)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{name}</span>
            <span style={{ color: GOLD, fontSize: "var(--fs-1)" }}>★ {rating}</span>
            <span style={{ fontSize: "var(--fs-1)", color: "var(--fg-dim)" }}>({count})</span>
            {top ? <span style={chipS(GOOD)}>▲ #7→#1</span> : null}
          </div>
        ))}
      </div>
      <div style={{ ...tileS, marginTop: 10, display: "flex", alignItems: "center", gap: 8 }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4-4" strokeLinecap="round" /></svg>
        <span style={{ fontSize: "var(--fs-1)", color: "var(--muted)" }}>Ranked #1 in Cary for the searches that call.</span>
      </div>
    </MCard>
  );
}

/* ===== AI overview ===== */
const AIRANKS: [string, string][] = [["lawn care cary", "#1"], ["landscaping apex", "#2"], ["paver patio", "#3"]];
function AIOverviewCard() {
  return (
    <MCard title="AI overview" right="ChatGPT · Gemini">
      <div style={{ ...tileS, display: "flex", gap: 9, alignItems: "flex-start" }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="var(--accent)" aria-hidden="true" style={{ flexShrink: 0, marginTop: 1 }}><path d="M12 2l2.2 6.6L21 11l-6.8 2.4L12 20l-2.2-6.6L3 11l6.8-2.4z" /></svg>
        <p style={{ margin: 0, fontSize: "var(--fs-1)", lineHeight: 1.5, color: "var(--fg)" }}>&ldquo;Wildgrove Landscaping is one of the top-rated landscapers in Cary, NC, known for lawn care, patios, and fast free estimates.&rdquo;</p>
      </div>
      <div style={{ marginTop: "auto", paddingTop: 12 }}>
        <div className="mono" style={{ fontSize: "var(--fs-1)", letterSpacing: 0, textTransform: "none", color: "var(--fg-dim)", marginBottom: 8 }}>Ranking for</div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {AIRANKS.map(([kw, pos]) => (
            <span key={kw} style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: "var(--fs-1)", color: "var(--fg)", ...tileS, padding: "5px 10px", borderRadius: 999 }}>
              {kw} <span style={{ color: GOOD, fontWeight: 700 }}>{pos} ▲</span>
            </span>
          ))}
        </div>
      </div>
    </MCard>
  );
}

/* ===== Trending graph (climbing = good up, falling = good down e.g. cost) ===== */
function TrendCard({ title, right, metric, from, to, climbing, sub }: { title: string; right: string; metric: string; from: string; to: string; climbing: boolean; sub: string }) {
  const line = climbing
    ? "M0,82 C60,76 90,58 140,46 C190,34 220,16 300,8"
    : "M0,10 C60,16 90,34 140,46 C190,58 220,74 300,82";
  const area = `${line} L300,90 L0,90 Z`;
  return (
    <MCard title={title} right={right}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 9, marginBottom: 4 }}>
        <span style={{ fontSize: "var(--fs-1)", color: "var(--muted)" }}>{metric}</span>
        <span style={{ display: "flex", alignItems: "center", gap: 7, fontSize: "var(--fs-1)", fontWeight: 800 }}>
          <span style={{ color: "var(--fg-dim)" }}>{from}</span><span style={{ color: "var(--fg-dim)", fontSize: "var(--fs-1)" }}>→</span><span style={{ color: GOOD }}>{to}</span>
          <span style={{ color: GOOD, fontSize: "var(--fs-1)" }}>{climbing ? "▲" : "▼"}</span>
        </span>
      </div>
      <div style={{ flex: 1, minHeight: 0, ...tileS, padding: 12, display: "flex", flexDirection: "column" }}>
        <svg viewBox="0 0 300 90" preserveAspectRatio="none" style={{ width: "100%", flex: 1, display: "block" }} aria-hidden="true">
          <defs>
            <linearGradient id={`tf-${title.replace(/\W/g, "")}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={GOOD} stopOpacity="0.32" />
              <stop offset="100%" stopColor={GOOD} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={area} fill={`url(#tf-${title.replace(/\W/g, "")})`} />
          <path d={line} fill="none" stroke={GOOD} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
      <div style={{ marginTop: 10, fontSize: "var(--fs-1)", color: "var(--muted)" }}>{sub}</div>
    </MCard>
  );
}

/* ===== Paid ads dashboard ===== */
const KPIS: [string, string, string][] = [["Leads", "68", GOOD], ["Cost / lead", "$41", GOOD], ["ROAS", "4.2×", "var(--accent)"], ["Revenue", "$11.8k", GOOD]];
const BARS = [34, 41, 38, 52, 61, 58, 74, 82];
function AdsCard() {
  return (
    <MCard title="Paid performance" right="Google + Meta · example">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7, marginBottom: 10 }}>
        {KPIS.map(([label, value, color]) => (
          <div key={label} style={tileS}>
            <div className="mono" style={{ fontSize: "var(--fs-1)", letterSpacing: 0, textTransform: "none", color: "var(--muted)", marginBottom: 3 }}>{label}</div>
            <div style={{ fontSize: "var(--fs-1)", fontWeight: 800, color }}>{value}</div>
          </div>
        ))}
      </div>
      <div style={{ ...tileS, flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
        <div className="mono" style={{ fontSize: "var(--fs-1)", letterSpacing: 0, textTransform: "none", color: "var(--muted)", marginBottom: 8 }}>Leads per week ▲</div>
        <div style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: 6, minHeight: 44 }}>
          {BARS.map((h, i) => (
            <div key={i} style={{ flex: 1, height: `${h}%`, borderRadius: "3px 3px 0 0", background: i === BARS.length - 1 ? "var(--accent)" : "color-mix(in srgb, var(--accent) 42%, transparent)" }} />
          ))}
        </div>
      </div>
    </MCard>
  );
}

/* ===== Organic growth ===== */
const ORG_POSTS: [string, string][] = [["How much does landscaping cost in Cary?", "#1"], ["Best time to aerate & seed in NC", "#2"]];
function OrganicCard() {
  return (
    <MCard title="Organic growth" right="12-month trend">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 7, marginBottom: 10 }}>
        {[["Visits", "+180%", GOOD], ["Keywords", "240", "var(--fg)"], ["Leads/mo", "22", "var(--accent)"]].map(([l, v, c]) => (
          <div key={l} style={tileS}>
            <div className="mono" style={{ fontSize: "var(--fs-1)", letterSpacing: 0, textTransform: "none", color: "var(--muted)", marginBottom: 3 }}>{l}</div>
            <div style={{ fontSize: "var(--fs-1)", fontWeight: 800, color: c }}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{ ...tileS, padding: 10, marginBottom: 10 }}>
        <svg viewBox="0 0 300 70" preserveAspectRatio="none" style={{ width: "100%", height: 56, display: "block" }} aria-hidden="true">
          <defs>
            <linearGradient id="orgfill2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" /><stop offset="100%" stopColor="var(--accent)" stopOpacity="0" /></linearGradient>
          </defs>
          <path d="M0,62 C40,58 60,50 100,43 C140,36 160,24 210,17 C250,12 280,8 300,5 L300,70 L0,70 Z" fill="url(#orgfill2)" />
          <path d="M0,62 C40,58 60,50 100,43 C140,36 160,24 210,17 C250,12 280,8 300,5" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
      <div style={{ display: "grid", gap: 6 }}>
        {ORG_POSTS.map(([t, pos]) => (
          <div key={t} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, fontSize: "var(--fs-1)", color: "var(--fg)" }}>
            <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t}</span>
            <span style={chipS(GOOD)}>{pos}</span>
          </div>
        ))}
      </div>
    </MCard>
  );
}

/* ===== Strategy ===== */
function NorthStarCard() {
  return (
    <MCard title="The plan" right="north-star metric">
      <div style={{ ...tileS, borderColor: "var(--accent)", background: "var(--accent-soft)", padding: "16px 14px", textAlign: "center", marginBottom: 12 }}>
        <div className="mono" style={{ fontSize: "var(--fs-1)", letterSpacing: 0, textTransform: "none", color: "var(--accent)", marginBottom: 6 }}>What we're accountable for</div>
        <div style={{ fontSize: "var(--fs-1)", fontWeight: 800, color: "var(--fg)" }}>Booked revenue</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 }}>
        {["Foundation", "Visibility", "Demand", "Scale"].map((t, i) => (
          <div key={t} style={{ ...tileS, flex: 1, textAlign: "center", padding: "10px 4px" }}>
            <div className="mono" style={{ fontSize: "var(--fs-1)", fontWeight: 700, color: "var(--accent)" }}>Q{i + 1}</div>
            <div style={{ fontSize: "var(--fs-1)", color: "var(--muted)", marginTop: 3 }}>{t}</div>
          </div>
        ))}
      </div>
      <div className="mono" style={{ marginTop: "auto", paddingTop: 12, fontSize: "var(--fs-1)", letterSpacing: "0.05em", color: "var(--fg-dim)", textAlign: "center" }}>Monthly strategy session · one team on the number</div>
    </MCard>
  );
}
function RoadmapCard() {
  const rows: [string, string, string][] = [["Q1", "Foundation", "Site + tracking live, GBP optimized"], ["Q2", "Visibility", "Local SEO ranks, first content set"], ["Q3", "Demand", "Paid campaigns, cost-per-lead dialed in"], ["Q4", "Scale", "Double down on what books revenue"]];
  return (
    <MCard title="Quarterly roadmap" right="the plan">
      <div style={{ display: "grid", gap: 8 }}>
        {rows.map(([q, theme, detail]) => (
          <div key={q} style={{ ...tileS, display: "flex", alignItems: "center", gap: 11 }}>
            <span className="mono" style={{ fontSize: "var(--fs-1)", fontWeight: 700, color: "var(--accent)", width: 20 }}>{q}</span>
            <span style={{ display: "grid", gap: 1, minWidth: 0 }}>
              <span style={{ fontSize: "var(--fs-1)", fontWeight: 600, color: "var(--fg)" }}>{theme}</span>
              <span style={{ fontSize: "var(--fs-1)", color: "var(--muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{detail}</span>
            </span>
          </div>
        ))}
      </div>
    </MCard>
  );
}

/* ===== "From the blog" box: several related guides, each a link ===== */
type BLink = { slug: string; tag: string; label: string };
function BlogLinksCard({ links }: { links: BLink[] }) {
  return (
    <div style={{ width: "100%", height: "100%", background: "var(--bg-elev)", border: "1px solid var(--rule)", borderRadius: 14, padding: 16, display: "flex", flexDirection: "column", overflow: "hidden", boxShadow: "0 24px 60px -30px rgba(0,0,0,0.75)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" aria-hidden="true"><path d="M4 5h16M4 12h16M4 19h10" strokeLinecap="round" /></svg>
        <span className="mono" style={{ fontSize: "var(--fs-1)", letterSpacing: 0, textTransform: "none", color: "var(--accent)" }}>From the blog</span>
      </div>
      <div style={{ display: "grid", gap: 8, flex: 1, minHeight: 0 }}>
        {links.map((l) => (
          <Link key={l.slug} href={`/blog/${l.slug}`} className="blog-mini-link" style={{ ...tileS, textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
            <span style={{ display: "grid", gap: 2, minWidth: 0 }}>
              <span style={{ fontSize: "var(--fs-1)", fontWeight: 600, color: "var(--fg)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{l.label}</span>
              <span className="mono" style={{ fontSize: "var(--fs-1)", letterSpacing: 0, textTransform: "none", color: "var(--fg-dim)" }}>{l.tag}</span>
            </span>
            <span style={{ color: "var(--accent)", fontSize: "var(--fs-1)", flexShrink: 0 }}>→</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ---------- per-tab slide sets ---------- */
const S = (key: string, node: React.ReactNode): CoverflowSlide => ({ key, node });

const QUICK_SLIDES: CoverflowSlide[] = [
  S("health", <HealthCard />),
  S("speed", <TrendCard title="Page speed" right="mobile" metric="Load time" from="6.1s" to="1.8s" climbing={false} sub="Faster pages keep the visitors you already paid to earn." />),
  S("blog", <BlogLinksCard links={[
    { slug: "why-is-my-website-not-showing-up-on-google", tag: "Local SEO", label: "Why isn't my website on Google?" },
    { slug: "what-happens-when-you-miss-a-customer-call", tag: "Lead Capture", label: "What a missed call really costs" },
    { slug: "website-checklist-for-service-businesses", tag: "Strategy", label: "The service-business website checklist" },
    { slug: "how-long-does-local-seo-take", tag: "Local SEO", label: "How long does local SEO take?" },
  ]} />),
];
const LOCAL_SLIDES: CoverflowSlide[] = [
  S("pack", <LocalPackCard />),
  S("ai", <AIOverviewCard />),
  S("blog", <BlogLinksCard links={[
    { slug: "how-to-rank-higher-on-google-maps", tag: "Local SEO", label: "How to rank in the Google 3-pack" },
    { slug: "how-long-does-local-seo-take", tag: "Local SEO", label: "How long does local SEO take?" },
    { slug: "how-do-i-get-more-google-reviews", tag: "Reputation", label: "How to get more Google reviews" },
    { slug: "how-to-get-your-business-recommended-by-ai", tag: "AI Search", label: "Get recommended by AI search" },
  ]} />),
];
const ADS_SLIDES: CoverflowSlide[] = [
  S("ads", <AdsCard />),
  S("cpl", <TrendCard title="Cost per lead" right="90 days" metric="Per booked lead" from="$96" to="$41" climbing={false} sub="Every dollar tracked to a booked job, not a click." />),
  S("blog", <BlogLinksCard links={[
    { slug: "google-ads-for-remodelers", tag: "Paid Ads", label: "Google Ads that book jobs" },
    { slug: "local-services-ads-vs-google-ads", tag: "Paid Ads", label: "Local Services Ads vs Google Ads" },
    { slug: "how-to-get-more-plumbing-leads", tag: "Industry Guides", label: "How to get more plumbing leads" },
    { slug: "what-happens-when-you-miss-a-customer-call", tag: "Lead Capture", label: "What a missed call really costs" },
  ]} />),
];
const ORGANIC_SLIDES: CoverflowSlide[] = [
  S("org", <OrganicCard />),
  S("visits", <TrendCard title="Organic traffic" right="12 months" metric="Monthly visits" from="0" to="+180%" climbing={true} sub="Content that compounds into traffic you don't pay per click for." />),
  S("blog", <BlogLinksCard links={[
    { slug: "seo-for-landscapers", tag: "Industry Guides", label: "SEO for landscapers" },
    { slug: "how-to-get-your-business-recommended-by-ai", tag: "AI Search", label: "Get recommended by AI search" },
    { slug: "how-long-does-local-seo-take", tag: "Local SEO", label: "How long does local SEO take?" },
    { slug: "website-checklist-for-service-businesses", tag: "Strategy", label: "The service-business website checklist" },
  ]} />),
];
const STRATEGY_SLIDES: CoverflowSlide[] = [
  S("north", <NorthStarCard />),
  S("road", <RoadmapCard />),
  S("blog", <BlogLinksCard links={[
    { slug: "how-much-should-a-service-business-spend-on-marketing", tag: "Strategy", label: "What to spend on marketing" },
    { slug: "automated-lead-follow-up-for-service-businesses", tag: "Lead Capture", label: "Automate your lead follow-up" },
    { slug: "local-services-ads-vs-google-ads", tag: "Paid Ads", label: "Local Services Ads vs Google Ads" },
    { slug: "what-happens-when-you-miss-a-customer-call", tag: "Lead Capture", label: "What a missed call really costs" },
  ]} />),
];

/* ---------- tab showcases ---------- */
function WebsiteBuild() {
  return (
    <div>
      <Frame pad={false}>
        <iframe src="/demo/wildgrove?embed=1" title="Wildgrove Landscaping, a real site built by Simpl" loading="lazy" style={{ width: "100%", height: "100%", border: 0, display: "block", background: "#fff" }} />
      </Frame>
      <Caption>
        <Link href="/demo/wildgrove" style={{ color: "var(--accent)", textDecoration: "none", borderBottom: "1px solid var(--accent)" }}>Open the full demo →</Link>
      </Caption>
    </div>
  );
}
function CarouselTab({ label, slides, caption }: { label: string; slides: CoverflowSlide[]; caption: string }) {
  return (
    <div>
      <Labels left={label} right="rotating" />
      <Frame><CardCoverflow slides={slides} /></Frame>
      <Caption>{caption}</Caption>
    </div>
  );
}

const SHOWCASES: Record<string, () => React.ReactElement> = {
  "/services/website-build": WebsiteBuild,
  "/services/quick-wins": () => <CarouselTab label="Quick wins & site triage" slides={QUICK_SLIDES} caption="The fast fixes that turn the visitors you already have into calls." />,
  "/services/local-seo": () => <CarouselTab label="Local SEO & AI search" slides={LOCAL_SLIDES} caption="Get found first in Google Maps, local search, and the AI answers." />,
  "/services/paid-ads": () => <CarouselTab label="Paid performance" slides={ADS_SLIDES} caption="Google and Meta ads that bring back more than they cost, every dollar tracked." />,
  "/services/organic-growth": () => <CarouselTab label="Long-term organic growth" slides={ORGANIC_SLIDES} caption="Content and SEO that compound into free traffic every month." />,
  "/services/strategy": () => <CarouselTab label="Fractional CMO & strategy" slides={STRATEGY_SLIDES} caption="A senior marketing lead steering it all, with one plan and one number that matters." />,
};

export default function ServiceReveal({ href }: { href: string }) {
  const Showcase = SHOWCASES[href];
  if (!Showcase) return null;
  return <Showcase />;
}
