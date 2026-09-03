import posthog from "posthog-js";

/**
 * Wrapper único de tracking. Si PostHog no está inicializado (sin
 * NEXT_PUBLIC_POSTHOG_KEY), es un no-op silencioso: la página funciona igual.
 *
 * Cómo probar los eventos en local:
 *   1. Define NEXT_PUBLIC_POSTHOG_KEY en .env.local y corre `npm run dev`.
 *   2. En la consola del navegador ejecuta: `posthog.debug()`
 *   3. Interactúa con la página — cada evento capturado se loguea en consola
 *      con sus propiedades antes de enviarse.
 *
 * Taxonomía (11 eventos):
 *   $pageview (automático, con utm_source/utm_medium/utm_campaign de la URL),
 *   cta_whatsapp_click {source, intent}, cta_agenda_click {source},
 *   plan_view {plan}, faq_opened {question}, blog_post_click {slug},
 *   blog_post_read {slug}, community_join_click, scroll_depth {depth},
 *   chat_animation_completed, agenda_booked {service}.
 */
export function track(
  event: string,
  properties?: Record<string, string | number>
): void {
  if (typeof window === "undefined") return;
  try {
    if (posthog.__loaded) {
      posthog.capture(event, properties);
    } else if (process.env.NODE_ENV === "development") {
      // Fallback sin PostHog: visible en dev, silencioso en producción.
      console.debug(`[analytics noop] ${event}`, properties ?? {});
    }
  } catch {
    // Nunca romper la página por analytics.
  }
}
