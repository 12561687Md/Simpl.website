"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The moving hero background (Matt, 2026-12-01: "it needs to be a moving
 * background").
 *
 * The poster is a normal, preloaded image, so the largest paint is the still
 * and never waits for video. The loop (720p, 10 s, about 1.8 MB, no audio) is
 * only attached after the page has loaded, and never for a visitor who asked
 * for reduced motion or has Save-Data on: they keep the still.
 */
export default function HeroVideo({ poster, src }: { poster: string; src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduced || saveData) return;
    const start = () => setOn(true);
    if (document.readyState === "complete") {
      const t = window.setTimeout(start, 300);
      return () => window.clearTimeout(t);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  useEffect(() => {
    if (on) ref.current?.play().catch(() => { /* autoplay refused: the still stays */ });
  }, [on]);

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="x-hero-still" src={poster} alt="" fetchPriority="high" decoding="async" />
      {on ? (
        <video
          ref={ref}
          className="x-hero-video"
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          autoPlay
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
        />
      ) : null}
    </>
  );
}
