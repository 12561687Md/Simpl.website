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
export const NICHES = [
  { term: "commercial building services", audience: "Commercial building service companies" },
  { term: "elevator contractors", audience: "Elevator service and modernization contractors" },
  { term: "fire and life safety", audience: "Fire protection and life safety contractors" },
  { term: "low-voltage integrators", audience: "IT, network and low-voltage integrators" },
  { term: "structured cabling", audience: "Structured cabling contractors" },
  { term: "security and access control", audience: "Security and access control integrators" },
  { term: "HVAC and mechanical", audience: "HVAC and mechanical contractors" },
  { term: "concrete scanning and GPR", audience: "Concrete scanning and GPR companies" },
  { term: "senior living suppliers", audience: "Suppliers to senior living communities" },
] as const;
