import type { Metadata } from "next";
import HomeView, { HOME_METADATA } from "../home-view";

// Hero option A for review (Matt, 2026-12-07): the elevator-only loop, reached
// as /?hero=a through a rewrite in next.config.ts. Same page as the homepage,
// never indexed, and its canonical is the homepage.
export const metadata: Metadata = { ...HOME_METADATA, robots: { index: false, follow: true } };

export default function HeroAPage() {
  return <HomeView hero="a" />;
}
