"use client";

import { useEffect, useRef } from "react";
import { track } from "@/lib/analytics";

/** Dispara blog_post_read {slug} una sola vez al superar 70% de scroll */
export function BlogReadTracker({ slug }: { slug: string }) {
  const fired = useRef(false);

  useEffect(() => {
    let ticking = false;

    const measure = () => {
      ticking = false;
      if (fired.current) return;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const depth = scrollable <= 0 ? 100 : (window.scrollY / scrollable) * 100;
      if (depth > 70) {
        fired.current = true;
        track("blog_post_read", { slug });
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
  }, [slug]);

  return null;
}
