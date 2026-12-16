# Kopp pass (2026-12-15)

Matt sent two videos by the designer Kopp: "10 steps to unslop a hero" and "a $20K site vs a $500 site". This file records the audit of the site against every point and what was built. Branch `kopp-motion`, PR into `simpl-os-site`.

## Audit (state of `simpl-os-site` before this pass)

| # | Kopp point | What we found | Plan |
|---|---|---|---|
| 1 | No eyebrow | Small uppercase mono labels above almost every heading: `x-pill` (11 pages), `o-pill` (offer heroes and five FAQ blocks), the ghost words behind headings ("Services", "Process"), `os-cat` above the get-started and report H1s, `rp-num` section numbers, the offer name above each homepage service card, blog category tags, the brand label as a small line above the hero H1 | Remove every one. Move the brand label to its own corner of the hero (still inside the H1). Move the blog post meta under its title. Drop uppercase tracking from all remaining small text |
| 2 | Cut hero clutter | Label, slogan, a rotating "Built for" line, a paragraph, two buttons: little clutter, but all of it stacked in one block | Keep only what says what we are; tie the trade line to the media switch so it earns its place |
| 3 | Change the typeface | Geist (body), Unbounded (headings), Bricolage Grotesque (hero): the default AI picks | Archivo (width axis, condensed, heavy) for display; Schibsted Grotesk for body. Both self-hosted by next/font |
| 4 | Three font sizes | 94 distinct `font-size` values in CSS, 74 in inline styles, plus Tailwind text classes | Three CSS variables, every size in the repo mapped to one of them |
| 5 | Real full-screen media | Real Pexels video loop, full screen. Good already | Keep, and add real photos for the media switch |
| 6 | Spread layout | Everything in one left-hand block | Label top left, paragraph top right, slogan huge across the bottom, trade line and timer bottom left, buttons bottom right |
| 7 | Simple header | Two mega-menus with photo cards, uppercase links | Logo, six links, Log in, one button. Full-screen phone menu |
| 8 | Short preloader | None (page popped in) | ~1.1 s CSS preloader, homepage only, skipped on repeat visits and with reduced motion, never holds back the largest paint |
| 9 | Text reveal after it | Hero copy appeared at once | Slogan word by word from behind masks, the rest rising on a stagger, expo easing |
| 10 | Media switch | One continuous loop, no switch | Four scenes (building loop + three trade photos) that wipe over each other every 6 s, synced to the "Built for" trade, with a clickable timer |
| + | Mobile | Worked; header right edge poked 2px past a 390px screen | One-column hero, full-screen menu, checked for overflow |
| S1 | Section transitions | Sections stacked edge to edge | Each section rises over the last with rounded top corners and a light edge, widening to full bleed as it enters |
| S2 | Page transitions | None | A panel lifts off each new page (`app/template.tsx`); first load skips it |
| S3 | Subtle parallax | Hero only | Hero media and copy, plus story, closing and split photos sitewide |
| S4 | Scroll animations | CSS scroll timelines (Chrome only) | IntersectionObserver reveals in every browser, directional per section. Homepage steps section (`WhatWeDo.tsx`, `.w-*` in `app/home.css`) rebuilt to Kopp's reference: a sticky photo panel on the left carrying the section heading (its photo cross-fades to the step in front), and on the right four sticky stacking cards (01 to 04, navy and baby blue alternating) that slide up over each other, the covered ones shrinking, dimming and peeking 14px at the top like a deck. Native page scroll, no pin; section is about 2.5 screens tall. Phones: panel on top (not sticky), cards still stack, each with its photo as a thumbnail. Reduced motion and short screens: plain list |
| S5 | Cursor interactions | Hero lean only | A trailing ring that swells over links and media; magnetic buttons; hero scene leans from the pointer |
| S6 | Media showcase | None | Photos below the fold open from a smaller rounded window while the picture settles from a zoom |
| S7 | Micro-interactions | Card hovers existed | Buttons glow, lift their arrow and press in; cards press in; header links roll |

## What was built

- **Type scale** (`app/globals.css`): `--fs-1` clamp(16px to 18px) body and labels, `--fs-2` clamp(28px to 48px) section headings and long page H1s, `--fs-3` clamp(44px to 104px) the hero slogan, offer-page H1s and big numbers. Tailwind's text sizes map to the same three (`tailwind.config.ts`).
- **Typeface** (`app/layout.tsx`): Archivo for display, set at width 72 to 82, weight 650 to 800: it reads like building-directory lettering, fits the commercial trades, and one variable file covers every heading. Schibsted Grotesk for body: a newsroom grotesk built for long reading. Variable names unchanged, so every page switched at once.
- **Hero** (`app/components/os/home/Hero.tsx`, `app/home.css`).
- **Header** (`app/components/Header.tsx`).
- **Motion layer** (`app/components/MotionLayer.tsx`, `app/kopp.css`, `app/template.tsx`): Lenis smooth scroll, reveals, media showcase, parallax, cursor, magnetic buttons, section and route transitions. Everything off under `prefers-reduced-motion`; nothing is hidden unless a script has confirmed it is below the first screen.
- **Lint**: Next 16 dropped `next lint`; added ESLint 9 + `eslint-config-next` and `npm run lint` (0 errors; the React Compiler rules that flag older pages are warnings).

No copy meaning, prices or routes changed. No JSON-LD changed (no content in it moved). No new paid or AI-generated media.

## Hero revision (2026-12-15, Matt's notes)

- **H1** is now the category line, "The #1 Growth & Automation Partner for Commercial Services.", three set lines on wide screens with "Commercial Services." in the accent. The "We're Simpl..." label in the top left and the long top-right paragraph are gone.
- **Layout**: everything sits on the bottom edge so the film owns the top. H1 left; right of it one supporting line ("Know who's buying first." leads it) and the two buttons; under both, one strip with "Built for [trade]" and the scene timer. One column at 1100px and below.
- **Scenes**: four, all real Pexels video (8 s, muted, no audio track): glass tower with the drone rising (commercial building services), glass elevator cars in a lit shaft (elevator contractors), welder with sparks on mechanical pipe (HVAC and mechanical contractors), crew rigging a tower crane beside glass towers (commercial contractors). The old eight-shot loop (cable close-ups, control panels, the tablet shot) and the three still photos are removed. `HERO_TERMS` in `app/lib/os/niches.ts` matches the clips.
- **Loading**: first poster preloaded; first video after page load; each later video one scene ahead of its turn; only the scene on screen plays; all pause off screen or in a hidden tab; reduced motion and Save-Data get the first poster only. Desktop path about 7.7 MB if all four scenes are watched, phones about 4.5 MB. Sources in `public/video/hero/CREDITS.txt`.
- **Tools row** ("Built on the best tools you trust") removed from the homepage with its JSON-LD list: fewer than four business tools could be proven as connected for a client today (Jira, Excel export and the client's phone system only), so the section went instead of being padded.
