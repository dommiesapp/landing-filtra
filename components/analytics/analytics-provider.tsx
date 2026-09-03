"use client";

import { useEffect } from "react";
import posthog from "posthog-js";

/**
 * Inicializa PostHog solo si NEXT_PUBLIC_POSTHOG_KEY existe.
 * Sin la key, no se inicializa nada y todo el tracking (lib/analytics.ts)
 * queda en no-op: cero errores en consola.
 *
 * $pageview se captura automáticamente (incluye utm_source, utm_medium y
 * utm_campaign leídos de la URL por PostHog). "history_change" cubre las
 * navegaciones cliente del App Router (home ↔ posts del blog).
 */
export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
    if (!key || posthog.__loaded) return;
    posthog.init(key, {
      api_host:
        process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
      capture_pageview: "history_change",
      capture_pageleave: true,
      autocapture: false,
    });
  }, []);

  return <>{children}</>;
}
