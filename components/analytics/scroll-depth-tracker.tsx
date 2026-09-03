"use client";

import { useEffect, useRef } from "react";
import { track } from "@/lib/analytics";

const THRESHOLDS = [25, 50, 75, 100] as const;

/**
 * Dispara scroll_depth {depth} una sola vez por umbral (25/50/75/100)
 * en la home. Listener pasivo + requestAnimationFrame: cero jank.
 */
export function ScrollDepthTracker() {
  const fired = useRef<Set<number>>(new Set());

  useEffect(() => {
    let ticking = false;

    const measure = () => {
      ticking = false;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const depth =
        scrollable <= 0
          ? 100
          : Math.min(100, Math.round((window.scrollY / scrollable) * 100));
      for (const threshold of THRESHOLDS) {
        if (depth >= threshold && !fired.current.has(threshold)) {
          fired.current.add(threshold);
          track("scroll_depth", { depth: threshold });
        }
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(measure);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return null;
}
