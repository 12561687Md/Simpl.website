# Template spec: what shoppositioner.com and haydn.pro share

Rendered in a real browser (Playwright, 1440 and 390 wide) on 2026-12-01: home plus every main page type on each site (service pages, pricing, reviews, careers, program, blog index, blog post, gallery, contact). Screenshots, hover states and computed measurements are in `Desktop\simpl-os-site\references\`. Measurements come from `references\facts.json`.

**Agree** = both sites do it, so it is the template. **Differ** = only one does it; the call we made is noted. Structure and feel come from them; every word, number, image, logo and offer on our site is ours.

## The shared system

| Element | Shop Positioner | Haydn | Template (what we use) |
|---|---|---|---|
| Theme | near-black #080808 on every section | black #000 on every section | **Agree: dark throughout.** No light sections on either site. Rhythm comes from near-black steps (#080808, #0d0d0d, #111) and from bordered and accent-filled panels, not from light bands. |
| Accent | one hot accent, used on second heading lines, labels, buttons | one cool accent rgb(137,210,216), used on keywords, buttons, filled cards | **Agree: one accent.** Ours is baby blue #89CFF0 (very close to Haydn's). |
| Display type | Orbitron 800 to 900, uppercase, H1 42 to 60px, H2 52px | Audiowide, uppercase, H1 38px, H2 33px | **Agree: a wide geometric display face, uppercase, for H1 to H3.** We use Unbounded (a different face with the same wide, engineered feel), never theirs. |
| Two-tone headings | first line white, second line accent | keywords inside the line in accent | **Agree.** We color the key phrase of each heading in the accent. |
| Body type | Saira 16 to 18px / about 1.65 | Tomorrow 15 to 17px / about 1.45 | **Agree: plain sans, 16 to 18px.** Ours stays Geist. |
| Container | 1392 outer, content about 1160 | 1200 to 1280 | **About 1200px content.** Ours: 1200. |
| Section padding | 86px top and bottom, closing sections 130 to 151 | about 70 to 90px | **About 88px.** Ours: clamp(64px, 7vw, 96px). |
| Buttons | pill, 64px, uppercase 12px label, ring outline | 43px, 5px radius, accent fill with dark text, outline twin | **Agree: accent-filled primary plus an outlined secondary, uppercase or small-caps label.** Differ on shape; we use a 6px radius (Haydn) because a pill with a ring is Shop Positioner's signature. |
| Cards | dark fill, thin border, one cut corner (0 28px 0 12px), accent top edge | dark gradient fill, thin border, 10px radius, some cards filled solid accent | **Agree: dark bordered cards.** We use 10px radius, an accent edge on hover, and one accent-filled card per grid (Haydn's device; it is the main source of color variety on a dark site). |
| Ghost words | none | huge outlined word behind section headings (NEW SYSTEM, PROCESS, WHY US, REVIEWS) | **Differ.** We use it on a few sections only (not every one). |
| Header | logo left, nav centered with dropdowns, pill CTA right; sits over the hero | logo left, nav right with a dropdown; sits over the hero | **Agree: logo, nav with dropdowns, one CTA on the right.** Ours stays fixed and solid so the CTA is always reachable. |
| Footer | logo and blurb, contact, hours, link row, legal bar | 4 columns: logo and blurb, services, quick links, contact; legal bar | **Agree: 4 columns plus a legal bar.** Ours already matches. |
| Motion | fade and rise on scroll; hover glow on cards | fade on scroll; marquee text strip; hover lift | **Agree: scroll reveal and hover lift.** One marquee strip (Haydn), honoring reduced motion. |
| Photos | full-bleed hero with dark scrim; photo splits with shaped frames | full-bleed hero with dark scrim; photo splits with an accent offset block behind | **Agree: dark-scrimmed full-bleed hero and image/text splits.** We use the offset accent block behind split photos. |

## Page types, section by section

### Home
1. **Hero:** full-bleed photo with a dark scrim, a small label above the H1, the H1 with an accent phrase, a subhead, an accent button and an outlined button. (Agree. Shop puts it left, Haydn centers it; we keep it left because our H1 is long.)
2. **Proof band** straight under the hero: three big numbers with labels split by thin rules (Shop), or a logo strip (Haydn). **Ours:** three public-record numbers, each linked to its record, plus a strip naming the public sources we read. These are sources, not partners.
3. **About split:** photo with an offset frame, then a label, a two-tone heading, a paragraph and two buttons. (Haydn.) **Ours:** the problem block beside the record photo.
4. **Video:** a framed video with an accent border under a centered heading and a ghost word. (Haydn.) **Ours:** the brand film.
5. **Results:** cards with big numbers. (Shop.) **Ours:** the client story band with its verified system counts. We have no client revenue results and invent none.
6. **Pains:** two columns of short pain lines with + markers. (Shop.)
7. **Method:** three numbered steps in bordered boxes. (Both.) **Ours:** the Simpl Record Check, numbered.
8. **Services:** a grid of bordered cards, each with an image or icon, a title, a line and a button. (Both.) **Ours:** Growth, Operations, Enterprise.
9. **Process:** 3 to 4 numbered boxes, the first one accent-filled. (Haydn.)
10. **Who we work with:** qualifier list beside a heading. (Shop.) **Ours:** the trades.
11. **Marquee strip.** (Haydn.)
12. **Reviews and testimonials.** (Both.) **Ours:** left out; we have none. The honesty block stands in.
13. **FAQ**, then the **closing form or CTA band**, then the **footer**.

### Service page (our Growth, Operations, Enterprise)
1. **Hero:** label, two-tone H1, two short paragraphs, button, then an image (Haydn) or a video (Shop) inside a rounded panel.
2. **Stats band:** three numbers. (Shop.)
3. **"What is X?":** answer split with photo and an offset block, plus a checklist. (Haydn.)
4. **Benefits grid** of icon cards, with one accent-filled card. (Both.)
5. **Why us:** list cards plus one big photo card. (Haydn.)
6. **Process:** four numbered boxes. (Haydn.)
7. **Proof:** case cards (Shop) or recent work (Haydn). **Ours:** the client story and real records.
8. **FAQ split:** heading, line and button on the left; bordered accordion on the right with the open item accent-headed. (Haydn.) Shop uses a stacked FAQ.
9. **Closing form.**

### Blog index and post (Haydn)
- **Index:** H1 band, then a grid of image cards with title, excerpt and a read link.
- **Post:** H1 band, then a single readable column with images and H2s, then related reading.

### Reviews or case study page
- **Reviews (both):** H1, then a review widget grid.
- **Ours:** the anonymous client case study, laid out as a hero split, a stats band, an at-a-glance side panel and a body. We have no review widget and fake none.

### Contact and quote
- **Shop:** "Let's build your plan" heading, copy and the form beside it.
- **Haydn:** quote form band.
- **Ours:** `/get-started` and the `/report` gate: heading and copy on the left, form panel on the right, on the same dark bordered panel style.

### Pricing (Shop web design page only)
- Plan cards and a price line.
- **Ours:** left out; the site shows no prices.

## Where we cannot match truthfully, and what we use instead
| Template section | What we put there |
|---|---|
| Client logo strip (Haydn) | A strip naming the public sources we read |
| Result cards with revenue numbers (Shop) | The client system counts (5,045 organizations, 55,000+ permits, 17,509 re-checked, 352 checked with zero mismatches) |
| Google review widget and "5.0 client ratings" (Haydn) | Left out; the honesty block and the Record Check stand in |
| Video testimonial from a client (Shop) | Our brand film |
| Founder or team photo (both) | Left out; no real team photo is approved for the site |
| Pricing cards (Shop) | Left out; "every price is quoted after the free audit" is said in the FAQ |
| Product UI panels: CRM pipeline, phone app screens (both) | Real photography; mock software stays banned |
