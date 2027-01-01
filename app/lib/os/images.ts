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
  recordsFileCabinet: { src: "/img/records-file-cabinet.jpg", w: 1600, h: 1065, alt: "An open drawer of a steel filing cabinet packed with index cards" },
  tradeLowVoltage: { src: "/img/trade-low-voltage.jpg", w: 1200, h: 1500, alt: "A technician in a safety vest working inside a network equipment rack" },
  tradeLifeSafety: { src: "/img/trade-life-safety.jpg", w: 1200, h: 1500, alt: "Fire sprinkler piping running across a bare concrete ceiling" },
  tradeConcrete: { src: "/img/trade-concrete.jpg", w: 1200, h: 1500, alt: "A worker in a hard hat cutting concrete block with an angle grinder" },
  tradeSeniorLiving: { src: "/img/trade-senior-living.jpg", w: 1200, h: 1500, alt: "A tall residential building with rows of balconies" },
  siteFormwork: { src: "/img/site-formwork.jpg", w: 2000, h: 857, alt: "A building site with formwork, scaffolding and a tower crane under a cloudy sky" },
  opsReportReview: { src: "/img/skyline-dusk.jpg", w: 1600, h: 900, alt: "A city skyline at dusk under a pink and violet sky" },
  opsAfterHours: { src: "/img/ops-after-hours.jpg", w: 1600, h: 900, alt: "One person working late at a desk lamp in an otherwise dark office" },
  buildCrew: { src: "/img/build-crew.jpg", w: 1600, h: 1067, alt: "A construction crew in hard hats placing concrete beside a new building" },
  /* The four homepage steps (2026-12-15, second pass, Matt: a stronger market shot, a real inspection, a call floor, and follow-through instead of wiring). Pexels License. */
  stepMap: { src: "/img/step-skyline.webp", w: 1400, h: 933, alt: "A downtown skyline from the air at dusk, office towers lit against a deep blue sky above the highways" },
  stepSpot: { src: "/img/step-signal.webp", w: 1400, h: 933, alt: "An inspector in a hard hat and safety vest writing on a clipboard inside a commercial building" },
  stepCall: { src: "/img/step-calls.webp", w: 1400, h: 933, alt: "Three people in headsets making calls at a row of desks and monitors in a bright office" },
  stepRun: { src: "/img/step-follow.webp", w: 1400, h: 933, alt: "Three colleagues in suits reviewing accounts together on a pair of desk monitors" },
  /* The three offer cards on the homepage (2026-12-15): the outcome of each offer. Pexels License. */
  svcGrowth: { src: "/img/svc-growth.webp", w: 1600, h: 1000, alt: "Two men shaking hands by a tall office window with commercial buildings on the street below" },
  svcOperations: { src: "/img/ops-field-tech.jpg", w: 1600, h: 1067, alt: "A technician kneeling to inspect stainless steel equipment in a large plant room" }, // Matt 12-16: real field work, not a stock call-center shot
  svcEnterprise: { src: "/img/svc-enterprise-boardroom.webp", w: 1600, h: 1000, alt: "A leadership team in a meeting around a boardroom table by tall office windows" },
  accentGlass: { src: "/img/accent-glass-corner.jpg", w: 1400, h: 1050, alt: "The corner of a glass building against a teal sky" },
  /* Real screens of a client portal Simpl built. The client is not named
     (Matt, 2026-12-31), including in these file names. Cropped so no person,
     prospect or client site shows. */
  workMapLayers: { src: "/img/work-integrator-map-layers.jpg", w: 1366, h: 596, alt: "The map screen of a client portal Simpl built: ZIP-code bubbles over Baltimore with layers for security, water damage, power outages, phone lines, Wi-Fi complaints, permits and contracts" },
  workSixState: { src: "/img/work-integrator-six-state.jpg", w: 1536, h: 700, alt: "A client portal map zoomed out to its six-state market, from Pennsylvania to Virginia, with each new reason to call as a green dot" },
  /* Real captures of the elevator system Simpl built on Maryland's public
     inspection records (the same privacy-checked frames the launch film uses,
     cropped to the screen itself). Looked at one by one on 2026-12-01: no
     client name, no person, no phone or email column, no prices. Building
     names and inspection facts are public state records. */
  shotHome: { src: "/img/product/home.webp", w: 1475, h: 830, alt: "The home screen of a Simpl portal under the sample name Your Company: the best building to call now, this week's work, a chart of inspections coming due and counts by branch" },
  shotCall: { src: "/img/product/call.webp", w: 1475, h: 830, alt: "The call list screen: 946 buildings ranked with the strongest reason first, with filters for branch, county and reason, and the reason to call written beside the first building" },
  shotRecord: { src: "/img/product/record.webp", w: 1484, h: 820, alt: "One elevator's state record: four inspections in 2026, all four failed, the certificate expiry date, and the registration details from the state's active elevator list" },
  shotHeat: { src: "/img/product/heatmap.webp", w: 1600, h: 1000, alt: "A heatmap of central Maryland from Baltimore to the DC line: every building with elevators on the state record, glowing where they pack together, each dot colored by its reason to call: a failed inspection, an expired certificate, a certificate due in 90 days, or a recent sale" },
  shotMap: { src: "/img/product/map.webp", w: 1477, h: 820, alt: "The territory board: 946 buildings with a reason to call and 2,099 elevators, drawn on a map of Maryland in clusters by branch" },
  shotDue: { src: "/img/product/due.webp", w: 1476, h: 816, alt: "The inspection calendar: 489 buildings due for the annual inspection in the next 90 days, listed week by week with the best time to call" },
  /* 2026-12-14, the elevator industry page: no client name, and no line on
     where the information comes from (Matt 12-14: public content never says
     how we get it). Home and calendar are the captures above with the
     "reading the state's records" label, the date-range note and one branch
     line painted out; out of service is the 12-10 launch film still cropped
     to the screen body, with a branch name and "from the records" painted out. */
  indElevHome: { src: "/img/industries/elevator-home.webp", w: 1475, h: 830, alt: "The home screen of a Simpl portal under the sample name Your Company: the best building to call now, this week's work, a chart of inspections coming due and counts by branch" },
  indElevDue: { src: "/img/industries/elevator-due.webp", w: 1476, h: 816, alt: "The inspection calendar: 489 buildings due for the annual inspection in the next 90 days, listed week by week with the best time to call" },
  indElevOut: { src: "/img/industries/elevator-out-of-service.webp", w: 1600, h: 787, alt: "The out of service screen: 94 buildings with an elevator sealed or likely out of service, each with its registration number, the failed inspection and a phone number" },
  shotContracts: { src: "/img/product/contracts.webp", w: 1364, h: 820, alt: "The contracts screen: 43 public elevator contracts ending in the next 12 months and two open bids from the State of Maryland and Baltimore City, each with its due date" },
  /* Round 3 (2026-12-07): brighter photographs of the trades we serve. Pexels License (credits in public/img/CREDITS.json). */
  tradeNetwork: { src: "/img/trade-network.webp", w: 1200, h: 1500, alt: "Teal fiber optic patch cords plugged into a row of network switch ports" },
  tradeFire: { src: "/img/trade-fire.webp", w: 1200, h: 1500, alt: "A technician in a hard hat and safety vest working in a fire pump room with red piping and a red control cabinet" },
  tradeElevatorAtrium: { src: "/img/trade-elevator-atrium.webp", w: 1200, h: 1500, alt: "A glass elevator shaft rising through the atrium of a modern building" },
  tradeConcretePour: { src: "/img/trade-concrete-pour.webp", w: 1200, h: 1500, alt: "A worker guiding a concrete pump hose on a construction site" },
  tradeSeniorCommunity: { src: "/img/trade-senior-community.webp", w: 1200, h: 1500, alt: "Older residents sharing drinks around a table in a bright community lounge" },
  teamTable: { src: "/img/team-table.webp", w: 1200, h: 1500, alt: "A team working through papers and laptops around a shared office table" },
  /* Round 7 (2026-12-07): trade photographs so each owner sees their own field.
     All Pexels License, real photographs (no renders, no AI), one picture per
     page or card. Credits in public/img/CREDITS.json. */
  /* Pexels 30673501, Wolfgang Weiser (6832x5124 original). */
  elevCabins: { src: "/img/elevCabins.webp", w: 1920, h: 1080, alt: "Two elevator cars standing in an open steel shaft structure" },
  /* Pexels 32460436, El Capra (6000x4000 original). */
  elevShaftDown: { src: "/img/elevShaftDown.webp", w: 1600, h: 1000, alt: "Looking down an open elevator shaft past its steel frame and rails" },
  /* Pexels 30810254, Wolfgang Weiser (8173x5451 original). */
  elevShaftRig: { src: "/img/elevShaftRig.webp", w: 1600, h: 900, alt: "Elevator cars and their steel guide frames seen from below in an open shaft" },
  /* Pexels 19521860, Jean-Paul Wettstein (6064x4040 original). */
  elevMachine: { src: "/img/elevMachine.webp", w: 1600, h: 900, alt: "A red elevator hoist machine seen from above in its machine room" },
  /* Pexels 17731035, Miguel Delima (6014x4003 original). */
  elevSheaves: { src: "/img/elevSheaves.webp", w: 1600, h: 900, alt: "Steel hoist ropes running over a row of sheaves" },
  /* Pexels 16026075, Erik Mclean (6000x4000 original). */
  elevPanel: { src: "/img/elevPanel.webp", w: 1200, h: 1500, alt: "The floor buttons on an elevator car's control panel" },
  /* Pexels 31161354, Jan van der Wolf (6000x4000 original). */
  elevDoorsRed: { src: "/img/elevDoorsRed.webp", w: 1200, h: 1500, alt: "Two brushed steel elevator doors set into a red wall" },
  /* Pexels 30379883, Mukhtar Shuaib Mukhtar (6000x4000 original). */
  surveyorLevel: { src: "/img/surveyorLevel.webp", w: 1600, h: 1000, alt: "A surveyor in a hard hat sighting through a level on a construction site" },
  /* Pexels 12043589, Vladimir Srajber (7952x5304 original). */
  firePumpPanel: { src: "/img/firePumpPanel.webp", w: 1600, h: 1000, alt: "A fire pump controller with gauges above red and green piping" },
  /* Pexels 4484155, Tiger Lily (6000x4000 original). */
  techTablet: { src: "/img/techTablet.webp", w: 1600, h: 1000, alt: "A worker in a hard hat checking a tablet among warehouse racking" },
  /* Pexels 32845663, Sergey Sergeev (6048x4024 original). */
  techControlPanel: { src: "/img/techControlPanel.webp", w: 1600, h: 1000, alt: "An engineer in a hard hat working at an electrical control panel" },
  /* Pexels 41195808, Mohammed Alnaily (6961x3916 original). */
  rebarWorker: { src: "/img/rebarWorker.webp", w: 1920, h: 1080, alt: "A worker in a hard hat and safety vest kneeling to tie rebar on a construction deck" },
  /* Pexels 36360393, Optical Chemist (7562x4759 original). */
  hvacRooftopDucts: { src: "/img/hvacRooftopDucts.webp", w: 1600, h: 1000, alt: "Air handling units and ductwork on a commercial roof" },
  /* Pexels 7146867, Brett Sayles (6048x4024 original). */
  fireDeptConnection: { src: "/img/fireDeptConnection.webp", w: 1200, h: 1500, alt: "A fire department connection with red caps mounted on a stone wall" },
  /* Pexels 13657444, Susanne Plank (7360x4912 original). */
  cardReader: { src: "/img/cardReader.webp", w: 1200, h: 1500, alt: "A hand holding an access card up to a door reader" },
  /* Pexels 13963756, Vladimir Srajber (7169x4779 original). */
  switchPorts: { src: "/img/switchPorts.webp", w: 1200, h: 1500, alt: "Patch cables plugged into the ports of a network switch" },
  /* Pexels 31538509, Arlind D (6000x4000 original). */
  seniorBuilding: { src: "/img/seniorBuilding.webp", w: 1200, h: 1500, alt: "A senior living residence with yellow walls and rows of windows" },
  /* Pexels 33430528, Anton Ivanov (7709x5804 original). */
  hvacDuctFacade: { src: "/img/hvacDuctFacade.webp", w: 1200, h: 1500, alt: "Metal ductwork climbing the side of a commercial building" },
  /* Pexels 29866272, Thomas VEILLON (6240x4160 original). */
  domeCamera: { src: "/img/domeCamera.webp", w: 1200, h: 1500, alt: "A dome security camera mounted on a wall" },
  /* Pexels 11142768, David McElwee (4000x6000 original). */
  fireRiser: { src: "/img/fireRiser.webp", w: 1200, h: 1500, alt: "A fire sprinkler riser with valves and gauges on a building wall" },
  /* Pexels 13086370, Crab Lens (6137x4091 original). */
  hvacRoofWorker: { src: "/img/hvacRoofWorker.webp", w: 1600, h: 900, alt: "A worker on a commercial rooftop among large HVAC units" },
  /* Pexels 28910500, Nishino Minase (6016x4016 original). */
  fireStandpipe: { src: "/img/fireStandpipe.webp", w: 1600, h: 900, alt: "Red standpipe and hydrant valves along a building wall" },
  /* Pexels 12029111, Egor Komarov (6240x4160 original). */
  seniorResidence: { src: "/img/seniorResidence.webp", w: 1280, h: 720, alt: "A residential care building with rows of balconies among trees" },
  /* Pexels 4716292, Brett Sayles (6048x4024 original). */
  patchBlue: { src: "/img/patchBlue.webp", w: 1600, h: 900, alt: "Blue patch cables plugged into a network rack" },
  /* Pexels 14887794, Joshua Mueller (6000x4000 original). */
  telephonePole: { src: "/img/telephonePole.webp", w: 1600, h: 900, alt: "A telephone pole carrying copper lines against a blue sky" },
  /* Pexels 38849968, Matthew Jackson (9000x5952 original). */
  govColumns: { src: "/img/govColumns.webp", w: 1600, h: 900, alt: "Stone columns across the front of a government building" },
  /* Pexels 31283302, Michael D Beckwith (8688x5792 original). */
  cityHall: { src: "/img/cityHall.webp", w: 1600, h: 900, alt: "A white city hall with a clock tower" },
  /* Pexels 7937300, Pavel Danilyuk (6016x4016 original). */
  boilerValves: { src: "/img/boilerValves.webp", w: 1600, h: 900, alt: "Valves, gauges and red piping in a boiler room" },
  /* Pexels 19969240, Masood Aslami (6178x4119 original). */
  towersUp: { src: "/img/towersUp.webp", w: 1600, h: 900, alt: "Office towers seen from street level, looking straight up" },
  /* Pexels 31094777, Tom Fisk (8640x5760 original). */
  mainStreet: { src: "/img/mainStreet.webp", w: 1600, h: 900, alt: "A main street lined with brick storefronts" },
  /* Pexels 37538043, panumas nikhomkhai (6000x4000 original). */
  accessFingerprint: { src: "/img/accessFingerprint.webp", w: 1600, h: 1360, alt: "A fingerprint access reader beside a glass security door" },
  /* Pexels 4458205, Ivan S (6495x4335 original). */
  blueprints: { src: "/img/blueprints.webp", w: 1600, h: 1360, alt: "Architectural floor plans spread across a table" },
  /* Pexels 33803478, K (12288x6912 original). */
  rpCover: { src: "/img/rpCover.webp", w: 1920, h: 1080, alt: "A city at night seen from above" },
  /* Pexels 34431069, K (12288x6912 original). */
  rpMarket: { src: "/img/rpMarket.webp", w: 1600, h: 600, alt: "City blocks seen from directly above" },
  /* Pexels 38247895, Magda Ehlers (7999x5367 original). */
  rpOnline: { src: "/img/rpOnline.webp", w: 1600, h: 600, alt: "A curved glass office facade reflecting the sky" },
  /* Pexels 17834841, Andrew Patrick Photo (7089x4726 original). */
  rpPosition: { src: "/img/rpPosition.webp", w: 1600, h: 600, alt: "Downtown office towers under a blue sky" },
  /* Pexels 41178666, Paul Oor (6000x4000 original). */
  rpMoves: { src: "/img/rpMoves.webp", w: 1600, h: 600, alt: "Scaffolding wrapped around a building under construction" },
  /* Pexels 10349474, Francesco Ungaro (6240x4160 original). */
  rpSales: { src: "/img/rpSales.webp", w: 1600, h: 600, alt: "An office building at dusk with its windows lit" },
  /* Pexels 6804585, cottonbro studio (6529x4353 original). */
  techInCables: { src: "/img/techInCables.webp", w: 1600, h: 1360, alt: "A technician working among bundles of network cable" },
  /* Pexels 15559037, cnrdmroglu (6000x4000 original). */
  cablesBundle: { src: "/img/cablesBundle.webp", w: 1200, h: 1500, alt: "Bundles of blue network cable hanging inside a rack" },
  /* Pexels 430208, Scott Webb (6000x4000 original). */
  securityCams: { src: "/img/securityCams.webp", w: 1600, h: 1000, alt: "Two security cameras mounted on a gray wall" },
  /* Pexels 34938442, МОБО Модульные Котельные (5712x4284 original). */
  techAtPanel: { src: "/img/techAtPanel.webp", w: 1600, h: 1360, alt: "A technician working at an open electrical panel" },
  /* Pexels 39183052, Caleb Oquendo (8056x5373 original). */
  fireHorn: { src: "/img/fireHorn.webp", w: 1200, h: 1500, alt: "A fire alarm horn mounted on a white ceiling" },
  /* Pexels 37668424, abdo alshreef (7008x4672 original). */
  workerHardHat: { src: "/img/workerHardHat.webp", w: 1200, h: 1500, alt: "A worker in a hard hat looking up at the equipment he is installing" },
  /* Pexels 7598375, Max Vakhtbovych (7360x4912 original). */
  seniorCampus: { src: "/img/seniorCampus.webp", w: 1200, h: 1500, alt: "A modern residential care campus among pine trees" },
  /* Pexels 2881233, Brett Sayles (6048x4024 original). */
  cablesRack: { src: "/img/cablesRack.webp", w: 1920, h: 1080, alt: "Network cables plugged into a rack of servers" },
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
