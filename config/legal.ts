/** Las páginas legales, en el orden de las pestañas y del footer. Meta pide sus URL para la app de WhatsApp. */
export const legalPages = [
  { href: "/privacidad", label: "Privacidad" },
  { href: "/terminos", label: "Términos" },
  { href: "/eliminacion", label: "Eliminación de datos" },
] as const;

export type LegalHref = (typeof legalPages)[number]["href"];

/** Correo de contacto para privacidad, términos y eliminación de datos. */
export const legalEmail = "filtrape@gmail.com";

/** Fecha de la última actualización de los textos legales. */
export const legalUpdated = "5 de diciembre de 2026";
