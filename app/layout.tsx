import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { AnalyticsProvider } from "@/components/analytics/analytics-provider";
import { cn } from "@/lib/utils";
import { site } from "@/config/site";
import "./globals.css";

/* Inter (self-hosted, https://rsms.me/inter/ — licencia OFL en app/fonts).
   Fuente única de toda la landing: `--font-sans` y `--font-mono` apuntan a ella. */
const inter = localFont({
  src: [
    { path: "./fonts/InterVariable.woff2", weight: "100 900", style: "normal" },
    {
      path: "./fonts/InterVariable-Italic.woff2",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Filtra — Califica tus leads inmobiliarios por WhatsApp | Perú",
    template: "%s | Filtra",
  },
  description:
    "Filtra conversa con cada lead que escribe a tu WhatsApp, verifica presupuesto, ingresos y urgencia real, y te entrega solo prospectos listos para agendar visita. Para corredores inmobiliarios en Perú.",
  keywords: [
    "leads inmobiliarios",
    "calificación de leads",
    "corredores inmobiliarios Perú",
    "WhatsApp inmobiliario",
    "IA inmobiliaria",
  ],
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: site.url,
    siteName: "Filtra",
    title: "Filtra — Califica tus leads inmobiliarios por WhatsApp | Perú",
    description:
      "Deja de perder horas con curiosos. Filtra verifica presupuesto, ingresos y urgencia de cada lead por WhatsApp y te entrega solo prospectos listos para agendar visita.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Filtra — Califica tus leads inmobiliarios por WhatsApp | Perú",
    description:
      "IA que califica tus leads inmobiliarios por WhatsApp. Solo atiende a quien sí puede pagar.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-PE" suppressHydrationWarning>
      <body
        className={cn(
          inter.variable,
          "min-h-screen bg-background font-sans antialiased",
        )}
      >
        <AnalyticsProvider>{children}</AnalyticsProvider>
      </body>
    </html>
  );
}
