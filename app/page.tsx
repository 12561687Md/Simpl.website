import HomeView, { HOME_METADATA } from "./home-view";

// The homepage: the trades hero. /?hero=a is rewritten to /hero-a
// (next.config.ts) so both options stay static pages.
export const metadata = HOME_METADATA;

export default function HomePage() {
  return <HomeView />;
}
