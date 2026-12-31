/**
 * The modules inside each offer (docs/strategy/SIMPL_OS_FRAMEWORK.md sections
 * 2 and 3, read 2026-12-07). One page each at /growth/[slug] and
 * /operations/[slug].
 *
 * STATUS RULE (Matt, 2026-12-07): only what the framework marks LIVE may be
 * described as working for a client. Everything else is written as "what we
 * build for you", never as a feature that already runs. No prices anywhere.
 * Matt 12-16: no status badges in copy ("running today", "in pilot" read
 * robotic). Only "build" modules carry a label, on their grid card.
 *
 *   live   the framework marks it LIVE (working for a client)
 *   pilot  LIVE in pilot only (no client depends on it yet): never claimed as live
 *   build  BUILT, NOT LIVE or NOT BUILT: described as what we build for you
 */
import type { ImgKey } from "./images";

export type ModuleStatus = "live" | "pilot" | "build";
export type OfferKey = "growth" | "operations";

export interface Module {
  slug: string;
  offer: OfferKey;
  /** Framework row id, for whoever updates this file. */
  ref: string;
  name: string;
  /** One line under the name, outcome first. */
  promise: string;
  status: ModuleStatus;
  /** Marked "Best seller" on its card. */
  best?: boolean;
  k: ImgKey;
  /** The plain answer at the top of the page (answer-first, for search and AI answers). */
  answer: string;
  /** What the client gets. */
  gets: { title: string; text: string }[];
  /** How we set it up, in order. */
  steps: { title: string; text: string }[];
  /** Page title tag and description. */
  title: string;
  description: string;
}

export const STATUS_LABEL: Record<ModuleStatus, string> = {
  live: "Live for clients",
  pilot: "Set up on your number",
  build: "What we build for you",
};

export const MODULES: Module[] = [
  /* ── GROWTH ─────────────────────────────────────────────────────────── */
  {
    slug: "market-intelligence", offer: "growth", ref: "G1", status: "live", best: true, k: "elevPanel",
    name: "Market intelligence",
    promise: "Every building in your territory that could buy from you, in one place.",
    answer: "Market intelligence is a private map and list of every building in your territory that fits the work you sell, built for your trade and your state. We build it, keep it current and run it for you.",
    gets: [
      { title: "Your whole market, mapped", text: "Every building that fits your trade, by county and ZIP code, with the owner or operator behind it." },
      { title: "Built for your trade", text: "Elevators, fire and life safety, network and low voltage, concrete scanning, senior living. Each trade buys on different signals." },
      { title: "Kept current for you", text: "It refreshes on a schedule, so the market you see is this week's, not last year's." },
    ],
    steps: [
      { title: "We pick the signals", text: "On the first call we agree which moments move sales in your trade and your state." },
      { title: "We build your market", text: "Our team loads, matches and cleans every building, then checks a sample by hand before you see it." },
      { title: "You sign in", text: "Your team gets a private portal, and we keep it current every week." },
    ],
    title: "Market Intelligence for Commercial Building Services | Simpl",
    description: "Every building in your territory that fits the work you sell, built for your trade and state, kept current and run for you by Simpl.",
  },
  {
    slug: "buying-signals", offer: "growth", ref: "G3", status: "live", k: "fireDeptConnection",
    name: "Buying signals",
    promise: "Know which buildings are about to buy, before your competitors hear about it.",
    answer: "Buying signals are dated reasons a building is likely to buy soon: a failed inspection, a funded project, a permit, a contract ending or a new owner. We find them and score every building from 0 to 100 on how ready it is.",
    gets: [
      { title: "A reason to call, with a date", text: "Each building carries the reason in plain words, so your rep opens with a fact instead of a pitch." },
      { title: "A readiness score", text: "Every building is scored 0 to 100, so the most ready ones sit at the top of the list." },
      { title: "Only what is true", text: "A signal that stops being true comes off the list. We never pad it to look bigger." },
    ],
    steps: [
      { title: "We define your signals", text: "Together we list the events that start a buying cycle in your trade." },
      { title: "We watch for them", text: "Our system checks on a schedule and flags each new event the day it appears." },
      { title: "Your team calls first", text: "New signals land on your team's list every morning, ranked." },
    ],
    title: "Buying Signals for Building Service Sales Teams | Simpl",
    description: "Dated reasons a building is about to buy: failed inspections, funded projects, permits, contracts ending. Scored and ranked for your team by Simpl.",
  },
  {
    slug: "call-lists", offer: "growth", ref: "G6", status: "live", best: true, k: "cardReader",
    name: "Call lists and account briefs",
    promise: "A short list every morning, with what to say on each call.",
    answer: "A call list is a short, ranked list of the buildings your reps should call today, each with a one-page brief: why now, what the building has, and who runs it. Briefs print or export to Word, branded for your company.",
    gets: [
      { title: "A list you can finish", text: "Short enough to work through before lunch, ranked by how ready each account is." },
      { title: "A brief on every account", text: "Why now, what is in the building and who runs it, on one page your rep can read in a minute." },
      { title: "Branded for you", text: "Print or export any brief to Word under your company's name." },
    ],
    steps: [
      { title: "We set your territory", text: "Branches, counties and reps, so each person sees their own list." },
      { title: "We write the briefs", text: "Every account on the list gets its brief, refreshed when something changes." },
      { title: "Your reps call", text: "One screen each morning. Notes and outcomes stay with the account." },
    ],
    title: "Daily Call Lists and Account Briefs for Sales Teams | Simpl",
    description: "A short, ranked call list every morning with a one-page brief per account: why now, what the building has, and who runs it. Built and run by Simpl.",
  },
  {
    slug: "crm-follow-up", offer: "growth", ref: "G4, G7", status: "build", k: "switchPorts",
    name: "CRM follow-up",
    promise: "Every call logged and every follow-up on the calendar, without anyone typing it in.",
    answer: "CRM follow-up is what we build to connect your call list to your CRM: accounts, notes and next steps flow in on their own, and follow-up tasks are set for your reps so no account goes quiet.",
    gets: [
      { title: "Accounts in your CRM", text: "New accounts and their reasons land in your CRM with the proof attached." },
      { title: "Follow-ups set for you", text: "After a call, the next step goes on the rep's calendar with a due date." },
      { title: "Nothing goes quiet", text: "Accounts with no next step are flagged before they slip." },
    ],
    steps: [
      { title: "We connect your CRM", text: "The one you already use, or ours if you do not have one." },
      { title: "We map your pipeline", text: "Your stages, your fields, your reps. Nothing about how you sell changes." },
      { title: "It runs every day", text: "We watch it, fix it and improve it every week." },
    ],
    title: "CRM Follow-Up Automation for Building Service Companies | Simpl",
    description: "We connect your call list to your CRM: accounts, notes and next steps flow in on their own and follow-ups are set for your reps. Built for you by Simpl.",
  },
  {
    slug: "account-expansion", offer: "growth", ref: "G8", status: "live", k: "seniorBuilding",
    name: "Account expansion",
    promise: "Win one building, then see every other building that owner runs.",
    answer: "Account expansion shows every building an owner, operator or manager runs in your territory, so one won account becomes a list of the next ones to call.",
    gets: [
      { title: "The whole portfolio", text: "Every building that owner or operator runs, on one screen." },
      { title: "Where you already work", text: "Buildings you serve are marked, so the gaps are easy to see." },
      { title: "The next best call", text: "The buildings in that portfolio with a reason to buy rise to the top." },
    ],
    steps: [
      { title: "We link the owners", text: "Buildings are tied to the companies that own and run them." },
      { title: "We mark your accounts", text: "Your current customers are matched in, so you see what is left to win." },
      { title: "Your team expands", text: "Each new win opens the rest of that portfolio." },
    ],
    title: "Account Expansion: Every Building an Owner Runs | Simpl",
    description: "See every building an owner, operator or manager runs in your territory, so one won account becomes the next list of calls. Built and run by Simpl.",
  },

  /* ── OPERATIONS ───────────────────────────────────────────────────────
   * 12-31: morning briefs, field reports and renewal calendars were taken
   * down. None of them was live ("build"), so none of them had proof, and
   * the field report page described work being built for one client. The
   * support line is the only Operations module that stays: it is in pilot
   * on a real line and its case study names no one.                      */
  {
    slug: "support-line", offer: "operations", ref: "O3, O5", status: "pilot", k: "domeCamera",
    name: "24/7 support line",
    promise: "Every call answered, day or night, and turned into a numbered ticket.",
    answer: "The 24/7 support line answers your customers' calls at any hour, takes down the problem, and turns every call into a numbered ticket your team can see in the morning, or sooner when it is urgent.",
    gets: [
      { title: "Every call answered", text: "Nights, weekends and holidays, in a calm, clear voice under your company's name." },
      { title: "A ticket for every call", text: "Numbered, with the caller, the building and the problem written out." },
      { title: "Urgent goes to a person", text: "You decide what counts as urgent and who gets woken up." },
    ],
    steps: [
      { title: "We write the playbook", text: "Your common calls, your answers and your rules for urgent ones." },
      { title: "We set up the line", text: "On your number or a new one, connected to your ticket system." },
      { title: "We review every week", text: "Calls are reviewed and the answers improved." },
    ],
    title: "24/7 Support Line and Call-to-Ticket for Service Companies | Simpl",
    description: "A 24/7 support line that answers every customer call and turns it into a numbered ticket for your team. Built and run by Simpl.",
  },
];

export const modulesFor = (offer: OfferKey) => MODULES.filter((m) => m.offer === offer);
export const findModule = (offer: OfferKey, slug: string) => MODULES.find((m) => m.offer === offer && m.slug === slug);
export const moduleHref = (m: Module) => `/${m.offer}/${m.slug}`;
