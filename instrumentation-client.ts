import * as Sentry from "@sentry/nextjs";

// Sentry en el navegador. Errores no capturados + rechazos de promesas +
// tracing de navegación/fetch. El DSN no es secreto (va en el bundle).
Sentry.init({
  dsn:
    process.env.NEXT_PUBLIC_SENTRY_DSN ??
    "https://eb0272b579b41097070dff525d5cbf59@o4512023555014656.ingest.us.sentry.io/4512023556587520",

  // 100% en desarrollo, 10% en producción.
  tracesSampleRate: process.env.NODE_ENV === "development" ? 1.0 : 0.1,

  // Silencioso salvo que se depure a mano.
  debug: false,
});

// Instrumenta las navegaciones del App Router (usado por Next.js 15.3+; en 14
// es un export inerte pero deja la ruta de actualización lista y calla el aviso).
export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
