import { withSentryConfig } from "@sentry/nextjs/config";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};

export default withSentryConfig(nextConfig, {
  org: "filtra-es",
  project: "javascript-nextjs",

  // Token de subida de source maps (solo build-time; se lee de env / CI).
  authToken: process.env.SENTRY_AUTH_TOKEN,

  // Sube más archivos de cliente → stack traces de producción más legibles.
  widenClientFileUpload: true,

  // Ruta proxy para que los bloqueadores de anuncios no corten los eventos.
  tunnelRoute: "/monitoring",

  // Sin ruido en el output salvo en CI.
  silent: !process.env.CI,
});
