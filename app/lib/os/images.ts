/**
 * Every photograph on the rebuilt site, with its real size and a description
 * of what is actually in the frame.
 *
 * All are Unsplash License photos (credits in public/img/CREDITS.json). None
 * is client work, none shows a client, and none shows a dashboard, a report
 * or a result. Alt text describes the photograph, never a claim about Simpl.
 */
export const IMG = {
  heroFacade: { src: "/img/hero-facade.jpg", w: 1997, h: 1123, alt: "The glass face of a commercial office tower at dusk, hundreds of windows in a repeating grid" },
  closeOfficeNight: { src: "/img/close-office-night.jpg", w: 2000, h: 1125, alt: "An office building at night with rows of lit windows" },
  growthRepCall: { src: "/img/growth-rep-call.jpg", w: 1600, h: 900, alt: "A salesman on a phone call at his desk, laptop open, in a dim office" },
  opsFieldTech: { src: "/img/ops-field-tech.jpg", w: 1600, h: 1067, alt: "A technician kneeling to inspect stainless steel equipment in a large plant room" },
  entMarbleLobby: { src: "/img/ent-marble-lobby.jpg", w: 1600, h: 1200, alt: "A marble elevator lobby in a commercial building, elevator doors on both sides" },
  recordsFileCabinet: { src: "/img/records-file-cabinet.jpg", w: 1600, h: 1065, alt: "An open drawer of a steel filing cabinet packed with index cards" },
  tradeElevator: { src: "/img/trade-elevator-lobby.jpg", w: 1080, h: 1350, alt: "A building lobby with a reception desk and a bank of elevators" },
  tradeLowVoltage: { src: "/img/trade-low-voltage.jpg", w: 1200, h: 1500, alt: "A technician in a safety vest working inside a network equipment rack" },
  tradeLifeSafety: { src: "/img/trade-life-safety.jpg", w: 1200, h: 1500, alt: "Fire sprinkler piping running across a bare concrete ceiling" },
  tradeConcrete: { src: "/img/trade-concrete.jpg", w: 1200, h: 1500, alt: "A worker in a hard hat cutting concrete block with an angle grinder" },
  tradeSeniorLiving: { src: "/img/trade-senior-living.jpg", w: 1200, h: 1500, alt: "A tall residential building with rows of balconies" },
  siteFormwork: { src: "/img/site-formwork.jpg", w: 2000, h: 857, alt: "A building site with formwork, scaffolding and a tower crane under a cloudy sky" },
  opsReportReview: { src: "/img/ops-report-review.jpg", w: 1600, h: 900, alt: "A man in glasses reading a page on a clipboard at his desk" },
  auditConversation: { src: "/img/audit-conversation.jpg", w: 1600, h: 900, alt: "Two men in suits talking across a table with a laptop and coffee" },
  opsAfterHours: { src: "/img/ops-after-hours.jpg", w: 1600, h: 900, alt: "One person working late at a desk lamp in an otherwise dark office" },
  elevatorHall: { src: "/img/elevator-hall.jpg", w: 1600, h: 1200, alt: "A quiet elevator hall with stone walls and a wood ceiling" },
  buildCrew: { src: "/img/build-crew.jpg", w: 1600, h: 1067, alt: "A construction crew in hard hats placing concrete beside a new building" },
} as const;

export type ImgKey = keyof typeof IMG;

/** Absolute URL for schema and Open Graph. */
export function imgUrl(k: ImgKey): string {
  return `https://www.simpl.pro${IMG[k].src}`;
}
