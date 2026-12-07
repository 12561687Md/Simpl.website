/**
 * Every photograph on the rebuilt site, with its real size and a description
 * of what is actually in the frame.
 *
 * Unsplash License and Pexels License photos (credits in public/img/CREDITS.json). None
 * is client work, none shows a client, and none shows a dashboard, a report
 * or a result. Alt text describes the photograph, never a claim about Simpl.
 */
export const IMG = {
  /* The homepage hero (2026-12-07): Adhitya Sibikumar on Unsplash, graded cool, two wall notices painted out. */
  heroElevator: { src: "/img/hero-elevator.webp", w: 2400, h: 1350, alt: "An elevator standing open in a dark lobby, its lit car spilling light onto a terrazzo floor" },
  heroFacade: { src: "/img/hero-facade.jpg", w: 1997, h: 1123, alt: "The glass face of a commercial office tower at dusk, hundreds of windows in a repeating grid" },
  closeOfficeNight: { src: "/img/close-office-night.jpg", w: 2000, h: 1125, alt: "An office building at night with rows of lit windows" },
  growthRepCall: { src: "/img/tower-daylight.jpg", w: 1600, h: 900, alt: "Looking up the glass face of an office tower against a pale blue sky" },
  opsFieldTech: { src: "/img/ops-field-tech.jpg", w: 1600, h: 1067, alt: "A technician kneeling to inspect stainless steel equipment in a large plant room" },
  entMarbleLobby: { src: "/img/ent-marble-lobby.jpg", w: 1600, h: 1200, alt: "A marble elevator lobby in a commercial building, elevator doors on both sides" },
  recordsFileCabinet: { src: "/img/records-file-cabinet.jpg", w: 1600, h: 1065, alt: "An open drawer of a steel filing cabinet packed with index cards" },
  tradeElevator: { src: "/img/trade-elevator-lobby.jpg", w: 1080, h: 1350, alt: "A building lobby with a reception desk and a bank of elevators" },
  tradeLowVoltage: { src: "/img/trade-low-voltage.jpg", w: 1200, h: 1500, alt: "A technician in a safety vest working inside a network equipment rack" },
  tradeLifeSafety: { src: "/img/trade-life-safety.jpg", w: 1200, h: 1500, alt: "Fire sprinkler piping running across a bare concrete ceiling" },
  tradeConcrete: { src: "/img/trade-concrete.jpg", w: 1200, h: 1500, alt: "A worker in a hard hat cutting concrete block with an angle grinder" },
  tradeSeniorLiving: { src: "/img/trade-senior-living.jpg", w: 1200, h: 1500, alt: "A tall residential building with rows of balconies" },
  siteFormwork: { src: "/img/site-formwork.jpg", w: 2000, h: 857, alt: "A building site with formwork, scaffolding and a tower crane under a cloudy sky" },
  opsReportReview: { src: "/img/skyline-dusk.jpg", w: 1600, h: 900, alt: "A city skyline at dusk under a pink and violet sky" },
  auditConversation: { src: "/img/desk-lamp.jpg", w: 1600, h: 900, alt: "A desk with a laptop, notebooks and a coffee pot under a warm lamp" },
  opsAfterHours: { src: "/img/ops-after-hours.jpg", w: 1600, h: 900, alt: "One person working late at a desk lamp in an otherwise dark office" },
  elevatorHall: { src: "/img/elevator-hall.jpg", w: 1600, h: 1200, alt: "A quiet elevator hall with stone walls and a wood ceiling" },
  buildCrew: { src: "/img/build-crew.jpg", w: 1600, h: 1067, alt: "A construction crew in hard hats placing concrete beside a new building" },
  accentGlass: { src: "/img/accent-glass-corner.jpg", w: 1400, h: 1050, alt: "The corner of a glass building against a teal sky" },
  /* Real screens of the Simpl system built for Noovis (the one client that may
     be named). Cropped so no person, prospect or client site shows. */
  workMapLayers: { src: "/img/work-noovis-map-layers.jpg", w: 1366, h: 596, alt: "The map screen of a client portal Simpl built: ZIP-code bubbles over Baltimore with layers for security, water damage, power outages, phone lines, Wi-Fi complaints, permits and contracts" },
  workSixState: { src: "/img/work-noovis-six-state.jpg", w: 1536, h: 700, alt: "A client portal map zoomed out to its six-state market, from Pennsylvania to Virginia, with each new reason to call as a green dot" },
  /* Real captures of the elevator system Simpl built on Maryland's public
     inspection records (the same privacy-checked frames the launch film uses,
     cropped to the screen itself). Looked at one by one on 2026-12-01: no
     client name, no person, no phone or email column, no prices. Building
     names and inspection facts are public state records. */
  shotHome: { src: "/img/product/home.webp", w: 1475, h: 830, alt: "The home screen of a Simpl portal under the sample name Your Company: the best building to call now, this week's work, a chart of inspections coming due and counts by branch" },
  shotCall: { src: "/img/product/call.webp", w: 1475, h: 830, alt: "The call list screen: 946 buildings ranked with the strongest reason first, with filters for branch, county and reason, and the reason to call written beside the first building" },
  shotRecord: { src: "/img/product/record.webp", w: 1484, h: 820, alt: "One elevator's state record: four inspections in 2026, all four failed, the certificate expiry date, and the registration details from the state's active elevator list" },
  shotMap: { src: "/img/product/map.webp", w: 1477, h: 820, alt: "The territory board: 946 buildings with a reason to call and 2,099 elevators, drawn on a map of Maryland in clusters by branch" },
  shotDue: { src: "/img/product/due.webp", w: 1476, h: 816, alt: "The inspection calendar: 489 buildings due for the annual inspection in the next 90 days, listed week by week with the best time to call" },
  shotContracts: { src: "/img/product/contracts.webp", w: 1364, h: 820, alt: "The contracts screen: 43 public elevator contracts ending in the next 12 months and two open bids from the State of Maryland and Baltimore City, each with its due date" },
  /* Round 3 (2026-12-07): brighter photographs of the trades we serve. Pexels License (credits in public/img/CREDITS.json). */
  tradeNetwork: { src: "/img/trade-network.webp", w: 1200, h: 1500, alt: "Teal fiber optic patch cords plugged into a row of network switch ports" },
  tradeFire: { src: "/img/trade-fire.webp", w: 1200, h: 1500, alt: "A technician in a hard hat and safety vest working in a fire pump room with red piping and a red control cabinet" },
  tradeElevatorAtrium: { src: "/img/trade-elevator-atrium.webp", w: 1200, h: 1500, alt: "A glass elevator shaft rising through the atrium of a modern building" },
  tradeConcretePour: { src: "/img/trade-concrete-pour.webp", w: 1200, h: 1500, alt: "A worker guiding a concrete pump hose on a construction site" },
  tradeSeniorCommunity: { src: "/img/trade-senior-community.webp", w: 1200, h: 1500, alt: "Older residents sharing drinks around a table in a bright community lounge" },
  teamTable: { src: "/img/team-table.webp", w: 1200, h: 1500, alt: "A team working through papers and laptops around a shared office table" },
} as const;

export type ImgKey = keyof typeof IMG;

/** ImageObject entries for the product screens a page shows, so the page's
 *  structured data names the same captures the visitor sees. */
export function screensLd(shots: { k: ImgKey; name: string; caption: string }[]) {
  return shots.map((s) => ({
    "@context": "https://schema.org",
    "@type": "ImageObject",
    name: s.name,
    caption: s.caption,
    description: IMG[s.k].alt,
    contentUrl: `https://www.simpl.pro${IMG[s.k].src}`,
    width: IMG[s.k].w,
    height: IMG[s.k].h,
    creator: { "@type": "Organization", name: "Simpl", url: "https://www.simpl.pro" },
  }));
}

/** Absolute URL for schema and Open Graph. */
export function imgUrl(k: ImgKey): string {
  return `https://www.simpl.pro${IMG[k].src}`;
}
