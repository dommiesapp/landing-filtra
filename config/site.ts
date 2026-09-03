/**
 * Configuración única del sitio.
 * TODOS los CTAs, precios y cupos leen de aquí — no hay valores hardcodeados
 * en los componentes.
 */

export type WhatsAppIntent = "demo" | "fundador" | "comunidad" | "ventas";

export const site = {
  name: "Filtra",
  /** Número de WhatsApp de ventas, en formato internacional sin "+" */
  whatsappNumber: "51999999999",
  /** Precio mensual del Plan Agente (soles) */
  agentePrice: 200,
  /** Precio mensual del Plan Cartera (soles) */
  carteraPrice: 400,
  /** Días de prueba gratis */
  trialDays: 14,
  /** URL pública (metadata, OG, sitemap) */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://filtra.pe",
  links: {
    instagram: "https://instagram.com/filtra.pe",
    linkedin: "https://www.linkedin.com/company/filtra-pe",
    facebook: "https://www.facebook.com/filtra.pe",
  },
} as const;

/** Mensajes pre-llenados por intención del CTA de WhatsApp */
export const waMessages: Record<WhatsAppIntent, string> = {
  demo: "Hola, quiero una demo de Filtra",
  fundador: "Hola, quiero el plan fundador de Filtra",
  comunidad: "Hola, quiero unirme a la comunidad de corredores",
  ventas: "Hola, tengo una consulta sobre los planes de Filtra",
};

/** Construye la URL wa.me con el mensaje pre-llenado según la intención */
export function waUrl(intent: WhatsAppIntent): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    waMessages[intent]
  )}`;
}
