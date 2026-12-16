/**
 * The trades the homepage H1 rotates through (round 5, Matt 2026-12-07: "like
 * the old live hero", wider range for search). Each one completes "Simpl, the
 * #1 market intelligence partner for ___." Only trades the site already
 * claims: the industry list on /get-started and /report (elevator, IT and low
 * voltage, life safety and senior living, concrete scanning, fire and
 * security, HVAC and mechanical) and the blog's trade guides. The first is the
 * one that shows with reduced motion and before the page loads its script.
 * Every term is in the server HTML, and the homepage JSON-LD audience reads
 * this same list.
 */
/** Round 6 (Matt): the hero rotates through these four only. The full list
 *  lives in the "Built for" strip and the JSON-LD. */
/** 2026-12-15 (Matt): every hero scene is moving film that literally shows its
 *  trade, so the four are the ones we have premium footage for: the glass
 *  tower, the elevator cars, the welder on mechanical pipe, the crew on the
 *  tower crane. Order matches CLIPS in components/os/home/Hero.tsx. */
export const HERO_TERMS = ["commercial building services", "elevator contractors", "HVAC and mechanical contractors", "commercial contractors"] as const;

export const NICHES = [
  { term: "commercial building services", audience: "Commercial building service companies", name: "Commercial building services", watch: "Every dated sign that a building is about to buy." },
  { term: "elevator contractors", audience: "Elevator service and modernization contractors", name: "Elevator service and modernization", watch: "Inspections, funded modernizations and contracts ending." },
  { term: "fire and life safety", audience: "Fire protection and life safety contractors", name: "Fire and life safety", watch: "New construction, ownership changes and inspection findings." },
  { term: "low-voltage integrators", audience: "IT, network and low-voltage integrators", name: "IT, network and low voltage", watch: "Permits, contract renewals and phone lines on a retirement notice." },
  { term: "structured cabling", audience: "Structured cabling contractors", name: "Structured cabling", watch: "Tenant build-outs and new construction, before the walls close." },
  { term: "security and access control", audience: "Security and access control integrators", name: "Security and access control", watch: "Build-outs, new owners and permits that call for cameras and card readers." },
  { term: "HVAC and mechanical", audience: "HVAC and mechanical contractors", name: "HVAC and mechanical", watch: "Capital budgets and mechanical permits, before the bid goes out." },
  { term: "concrete scanning and GPR", audience: "Concrete scanning and GPR companies", name: "Concrete scanning and GPR", watch: "Filed plans and permits, before the first core is drilled." },
  { term: "senior living suppliers", audience: "Suppliers to senior living communities", name: "Suppliers to senior living", watch: "Inspection citations, new communities and new owners." },
] as const;
