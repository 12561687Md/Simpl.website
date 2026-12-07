import type { Metadata } from "next";
import HomeView, { HOME_METADATA } from "../home-view";

// Hero option B for review (Matt, 2026-12-07), reached as /?hero=b through a
// rewrite in next.config.ts. Same page as the homepage, never indexed, and its
// canonical is the homepage.
export const metadata: Metadata = { ...HOME_METADATA, robots: { index: false, follow: true } };

export default function HeroBPage() {
  return <HomeView hero="b" />;
}
