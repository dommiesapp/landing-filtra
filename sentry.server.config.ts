import * as Sentry from "@sentry/nextjs";

// Sentry en el runtime Node (route handlers, server components, server actions).
Sentry.init({
  dsn:
    process.env.SENTRY_DSN ??
    process.env.NEXT_PUBLIC_SENTRY_DSN ??
    "https://eb0272b579b41097070dff525d5cbf59@o4512023555014656.ingest.us.sentry.io/4512023556587520",

  tracesSampleRate: process.env.NODE_ENV === "development" ? 1.0 : 0.1,

  debug: false,
});
