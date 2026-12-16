"use client";

import { useEffect, useState } from "react";

/**
 * ROUTE TRANSITIONS (Kopp pass, 2026-12-15; CSS only since 12-16).
 *
 * A template re-mounts on every navigation, so each new page arrives the same
 * way: a dark panel with a baby-blue edge lifts off the top of the screen while
 * the page fades up underneath it. The very first page load skips it (the
 * homepage has its own preloader, and a direct visit should paint at once).
 *
 * Plain CSS keyframes (kopp.css): no animation library on every page, which
 * Lighthouse flagged as unused JavaScript. Reduced motion is handled in CSS.
 * Only opacity moves on the page wrapper: a transform there would turn the
 * fixed header into a scrolling one.
 */
let firstLoad = true;

export default function Template({ children }: { children: React.ReactNode }) {
  const [later] = useState(() => !firstLoad);
  useEffect(() => { firstLoad = false; }, []);

  return (
    <>
      {later ? <div className="k-curtain k-curtain--lift" aria-hidden="true" /> : null}
      <div className={later ? "k-page-in" : undefined}>{children}</div>
    </>
  );
}
