import { withSentryConfig } from "@sentry/nextjs/config";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};

/**
 * Subir source maps y crear releases en Sentry solo tiene sentido cuando hay
 * SENTRY_AUTH_TOKEN (defínelo en las Environment Variables de Vercel para que
 * los stack traces de producción sean legibles). Sin token no se intenta nada,
 * así el build queda limpio (sin los warnings "No auth token provided").
 */
const hasSentryAuthToken = Boolean(process.env.SENTRY_AUTH_TOKEN);

export default withSentryConfig(nextConfig, {
  org: "filtra-es",
  project: "javascript-nextjs",
  authToken: process.env.SENTRY_AUTH_TOKEN,

  // Sube más archivos de cliente → stack traces de producción más legibles.
  widenClientFileUpload: true,

  // Ruta proxy para que los bloqueadores de anuncios no corten los eventos.
  tunnelRoute: "/monitoring",

  // Sin token: no subir source maps ni crear release (evita los warnings).
  sourcemaps: { disable: !hasSentryAuthToken },
  release: { create: hasSentryAuthToken },

  // Log de build silencioso + sin telemetría del plugin.
  silent: true,
  telemetry: false,
});
