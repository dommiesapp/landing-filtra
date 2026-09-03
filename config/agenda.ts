/**
 * Slot de la agenda de Filtra (calendario embebido por iframe).
 *
 * `iframeUrl` es la URL de embed del calendario, ya con los parámetros de
 * personalización aplicados. Si está en `null`,
 * `components/sections/agenda-section.tsx` cae a un CTA de respaldo por WhatsApp.
 * `origin` es el origen exacto desde el que llega el `postMessage`
 * (resize / booked); tiene que coincidir con `event.origin`.
 *
 * Parámetros de embed soportados (van en el query string de `iframeUrl`):
 *   embed=1       fuerza el modo embed (evita el parpadeo del header al cargar)
 *   heading=0     oculta el título/subtítulo propios del calendario — la sección
 *                 de la landing ya trae su <SectionHeading>
 *   accent=HEX    color de los botones principales — `171717` = `--primary`
 *   context=CTX   qué lista de servicios ve el selector (portfolio = todos)
 *   service=SLUG  preselecciona y BLOQUEA un servicio por su slug; el visitante
 *                 ya no ve el selector, entra directo a los horarios
 *   title=…       reemplaza el título (URL-encoded, ≤120)  — no se usa con heading=0
 *   subtitle=…    reemplaza el subtítulo (URL-encoded, ≤200) — idem
 *
 * Aquí se fija `service=agentes-ia` ("Agentes de IA personalizados", del context
 * `portfolio`): el visitante entra directo a los horarios de esa única opción,
 * sin selector y sin ver ningún otro servicio. `context=portfolio` va explícito
 * por si el default del calendario cambiara. Slugs disponibles: agentes-ia,
 * automatizacion, sistemas-medida, seo-performance, producto-digital.
 */
const EMBED_PARAMS =
  "embed=1&heading=0&accent=171717&context=portfolio&service=agentes-ia";

export const agenda: {
  iframeUrl: string | null;
  origin: string | null;
} = {
  iframeUrl: `https://yanelulpianonieto.com/agenda?${EMBED_PARAMS}`,
  origin: "https://yanelulpianonieto.com",
};
