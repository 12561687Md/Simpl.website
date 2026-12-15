"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * ROUTE TRANSITIONS (Kopp pass, 2026-12-15).
 *
 * A template re-mounts on every navigation, so each new page arrives the same
 * way: a dark panel with a baby-blue edge lifts off the top of the screen while
 * the page fades up underneath it. The very first page load skips it (the
 * homepage has its own preloader, and a direct visit should paint at once).
 *
 * Only opacity moves on the page wrapper: a transform there would turn the
 * fixed header into a scrolling one. The panel is its own fixed layer.
 */
let firstLoad = true;

export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const [later] = useState(() => !firstLoad);
  useEffect(() => { firstLoad = false; }, []);
  const animate = later && !reduce;

  return (
    <>
      {animate ? (
        <motion.div
          className="k-curtain"
          aria-hidden="true"
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          animate={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
        />
      ) : null}
      <motion.div
        initial={animate ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: animate ? 0.25 : 0 }}
      >
        {children}
      </motion.div>
    </>
  );
}
