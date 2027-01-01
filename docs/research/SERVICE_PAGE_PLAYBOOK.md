# Service page playbook

Round 8, researched 2026-12-08. Every technique below was read on the source page on that date. We copy structure and method only, never anyone's words, images or branding.

**Not verified (skipped):**
- **haydn.pro** returned HTTP 403 to our fetch, so nothing here is taken from it.
- **cxl.com** (Peep Laja's clarity article) also returned 403. CXL guidance appears only where a search result quoted it, and it is marked "via search".
- **mckinsey.com** did not answer.
- **cognism.com/vs/zoominfo** returned 404.
- We did not get around any bot protection.

---

## A. What the leaders in our space do (B2B data and sales intelligence)

| # | Technique | Who does it (verified) | Source |
|---|---|---|---|
| A1 | **Proof sits directly under the hero CTA.** ZoomInfo puts its review rating and report-count badge directly under the hero; Apollo puts one company-count line; 6sense and Cognism put a customer logo strip. | ZoomInfo, Apollo, 6sense, Cognism | https://www.zoominfo.com/products/sales, https://www.apollo.io/, https://6sense.com/, https://www.cognism.com/ |
| A2 | **Proof cards with one bold metric and a link to the full story.** Each quote or result card carries a number and a "see the results" link. | Cognism, ZoomInfo (case-study cards), Clay, 6sense | same |
| A3 | **A short "how it works" sequence.** Apollo shows three stages, Data → Intelligence → Execution. 6sense shows "Signals in, actions out". | Apollo, 6sense | https://www.apollo.io/, https://6sense.com/ |
| A4 | **Segment routing: "for teams like yours".** Cognism has SMB / Mid-Market / Enterprise columns. ZoomInfo has revenue leaders / AEs / RevOps. Each column links to its own page. | Cognism, ZoomInfo | https://www.cognism.com/, https://www.zoominfo.com/products/sales |
| A5 | **The FAQ handles objections, not trivia.** Cognism covers fit, onboarding speed, small-team pricing (no numbers), accuracy and refresh, and compliance. 6sense covers onboarding, privacy and "how is this different". | Cognism, 6sense, ZoomInfo | same |
| A6 | **Closing CTA band.** A summary headline plus the main action again. | Cognism, Apollo, 6sense | same |
| A7 | **Every capability block links to its own deeper page.** This gives internal links on every module. | ZoomInfo ("Learn more" per feature), Apollo (layer pages), Clay | same |
| A8 | **A comparison table is rare on homepages.** None of ZoomInfo, Apollo, Clay or 6sense has one; 6sense covers "how is this different" in its FAQ. We still use one, on the service pages, because NN/g supports it for a small set of options (C3) and Dunford says to position against the real alternatives (B1). | Observation across the four | same |

## B. Positioning and copy (experts, primary sources)

| # | Technique | Who teaches it | Source |
|---|---|---|---|
| B1 | **Start from the competitive alternatives, including "do nothing".** Show how you differ from what buyers would really do instead, and leave out phantom competitors. | April Dunford | https://www.aprildunford.com/post/a-quickstart-guide-to-positioning |
| B2 | **Lead with value for the customers who care most.** Name the best-fit customer, not "everyone". | April Dunford | same |
| B3 | **Name the type of customer you serve.** "People pay attention when they know something is specifically for them." | Harry Dry, Marketing Examples | https://marketingexamples.com/copywriting/conversion |
| B4 | **Get specific: no unfalsifiable "more, easier, faster".** Use concrete counts and named records. | Harry Dry | same |
| B5 | **Call-to-value, not call-to-action.** The button or link says what you get. | Harry Dry | same |
| B6 | **Break long blocks into appetizing chunks.** | Harry Dry | same |
| B7 | **Use the customer's own words.** Mine what customers say and put their sticky language at the top of the page. | Joanna Wiebe, Copyhackers | https://copyhackers.com/join-the-conversation-customer/ |
| B8 | **A value proposition is a specific, testable statement of relevance, quantified value and differentiation, not a slogan.** (via search; the CXL page itself returned 403) | Peep Laja, CXL | https://cxl.com/blog/improving-clarity/ (blocked) |

## C. UX and trust (Nielsen Norman Group, primary sources)

| # | Technique | Source |
|---|---|---|
| C1 | **Inverted pyramid.** The main point comes first, and "the first sentence of every paragraph should be the most important". Headings are descriptive. | https://www.nngroup.com/articles/inverted-pyramid/ |
| C2 | **Speak to both users and choosers.** Cover the day-to-day for users; cost, reliability, integration effort and ROI for choosers. Structure case studies as Challenge, Solution, Results. | https://www.nngroup.com/articles/b2b-vs-b2c/ |
| C3 | **Comparison tables.** Use them for 5 or fewer options, with options as columns and attributes as rows. Keep cells short and values consistent. Include only attributes users care about. On mobile, turn columns into lists. "Do the work for the consumer." | https://www.nngroup.com/articles/comparison-tables/ |
| C4 | **Trust.** Explain the pricing model even when the price varies. Give at least an email and a phone number, and offer several ways to reach you. Explain why you ask for information. Testimonials that move from doubt to confidence work best. "Clear copy builds trust." | https://www.nngroup.com/articles/b2b-trust-from-b2c/ |
| C5 | **FAQs.** Use real buyer questions in the buyer's words, frank answers rather than hype, chunked by topic. Include the concerns prospects have before they buy. | https://www.nngroup.com/articles/faqs-deliver-value/ |
| C6 | **About Us.** Put a plain summary of what the company does at the top. Show purpose and background, offer several contact options, link it from the footer, and keep the story consistent everywhere. | https://www.nngroup.com/articles/about-us-information-on-websites/ |

## D. Agencies and consultancies (verified)

| # | Technique | Who | Source |
|---|---|---|---|
| D1 | **Early proof as a few counts, right under the hero.** | Directive | https://directiveconsulting.com/ |
| D2 | **Verticals as their own cards, each with a link.** Readers find their industry in one glance. | Directive | same |
| D3 | **Named method with numbered steps.** | Directive (five-step method) | same |
| D4 | **Differentiators written as contrasts with the typical vendor.** No table, just bold-led statements. | Directive | same |
| D5 | **Client results placed early with large figures, then grouped services, then one "contact the team" CTA.** | BCG | https://www.bcg.com/capabilities/marketing-sales/overview |

---

## E. Where each technique goes on simpl.pro

Our hard rules override any technique:
- No invented numbers, clients, quotes or results.
- The client story (Matt, 2026-12-31): the client is never named on this site. Every reference, in a proof line or anywhere else, stays generic ("a Maryland network integrator").
- No prices.
- No pills.
- No "AI" or "agents" in our voice.

| Page | Applied |
|---|---|
| /growth, /operations, /enterprise | A1 + D1: one proof line under the hero CTAs, made of real system facts linked to the story. B3 + B2: a "built for" line naming the trades. A3: the 3-step how-it-works (kept). B1 + C3: a comparison table against the real alternatives (Growth: hiring an SDR, a data tool, an agency; Operations: hiring office help, another software tool, leaving it as is), with stacked lists on phones. D2 + A4: a "find your trade" grid on Growth, each trade linking to its own article. B5: a call-to-value link to the free market report after the table. A5 + C5: objection FAQ (kept). A6: closing form in the footer (kept). |
| Module pages (/growth/*, /operations/*) | B3: a "built for" line in the hero. A1: a proof line on live modules only, taken from the live system. A5 + C5: three objection FAQs per module, with FAQPage JSON-LD. A7: links back to the offer and to related modules (kept). |
| /why-simpl (About) | C6: a plain summary of what we do and who for. D2: a trades grid. C4: contact options (email, phone, form). |
| /success-stories | C2: the lead story card gets Challenge, What we built, and What runs today. A2: one fact with a link. |
| /faq | C4 + C5: clickable email, phone and form options at the end. |
| /how-it-works | C1: wording fixed so the plain point comes first, and "AI" is no longer used in our voice. A2: proof next to the weekly-release step. A5 + C5: an objection FAQ with JSON-LD. |
| /blog | D2 + A4: "Start with your trade" links into each trade's article. |
| /get-started | C4: phone and email alternatives, and why we ask for company details. |
| /login | C4: a help line with an email address. |

### Round 8b (2026-12-08, Matt's answers)

- **One comparison table** on /growth (#compare), with columns Hiring (an SDR or office help), Software, An agency and Simpl, and rows grouped Finding buyers / Running the office / Working together (B1, C3). Operations links to it instead of keeping its own table.
- **Main CTA is now a call-to-value**, "See who's buying in your market", used site-wide and still pointing at /get-started (B5).
- **Trade grid is now compact rows** of name, one line and a link (D2), so phones no longer get a long scroll.
- **Prices** stay off (C4 noted, not applied).
