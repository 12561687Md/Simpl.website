import HomeView, { HOME_METADATA } from "./home-view";

// The homepage. Hero option A by default; /?hero=b is rewritten to /hero-b
// (next.config.ts) so both options stay static pages.
export const metadata = HOME_METADATA;

export default function HomePage() {
  return <HomeView hero="a" />;
}
