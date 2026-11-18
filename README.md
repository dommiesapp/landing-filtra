# Filtra — Landing page

Landing de producción de **Filtra**: IA que califica leads inmobiliarios por WhatsApp para corredores y agentes en Perú. Objetivo único: generar clics al WhatsApp de ventas y medir cada paso del funnel.

**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS + shadcn/ui (tema neutral por defecto) · `@paper-design/shaders-react` (fondos WebGL) · Motion · PostHog · MDX (`next-mdx-remote`) · Deploy en Vercel.

La UI parte de los **defaults del stack** (shadcn neutral, sin design system de marca): el tema se define redefiniendo las CSS vars de [`app/globals.css`](app/globals.css).

## Setup local
   
```bash
npm install.  
cp .env.example .env.local   # opcional: solo si quieres analytics en local
npm run dev                  # http://localhost:3000
```

Build de producción:

```bash
npm run build && npm run start
```

## Variables de entorno

| Variable | Requerida | Descripción |
| --- | --- | --- |
| `NEXT_PUBLIC_POSTHOG_KEY` | No | Project API key de PostHog (`phc_...`). **Sin ella la página funciona igual**: todo el tracking queda en no-op, sin errores en consola. |
| `NEXT_PUBLIC_POSTHOG_HOST` | No | Host de PostHog. Default: `https://us.i.posthog.com`. |
| `NEXT_PUBLIC_SITE_URL` | No | URL pública del sitio para metadata/OG/sitemap. Default: `https://filtra.pe`. |

## Cambiar número de WhatsApp, cupos y precios

Todo vive en **un solo archivo**: [`config/site.ts`](config/site.ts).

```ts
whatsappNumber: "51999999999", // formato internacional, sin "+"
founderPrice: 99,              // US$/mes plan fundador
standardPrice: 150,            // US$/mes plan estándar
founderSlotsTotal: 10,         // cupos fundadores totales
founderSlotsLeft: 7,           // cupos restantes (actualízalo a mano)
```

Todos los CTAs, precios, cupos y el JSON-LD leen de aquí — no hay valores hardcodeados en componentes. Los mensajes pre-llenados por intención (`demo`, `fundador`, `comunidad`, `ventas`) también están en ese archivo.

## Analytics (PostHog)

Taxonomía de eventos implementada:

| Evento | Trigger | Propiedades |
| --- | --- | --- |
| `$pageview` | automático | `utm_source`, `utm_medium`, `utm_campaign` (PostHog los captura de la URL) |
| `cta_whatsapp_click` | cualquier CTA a WhatsApp | `source`, `intent` |
| `plan_view` | card de plan entra al viewport (una vez) | `plan` |
| `faq_opened` | abrir item del accordion | `question` |
| `blog_post_click` | clic en card del blog | `slug` |
| `blog_post_read` | scroll >70% en un post | `slug` |
| `community_join_click` | CTA de comunidad | — |
| `scroll_depth` | 25/50/75/100% de la home (una vez por umbral) | `depth` |
| `chat_animation_completed` | termina la animación del hero | — |

**Cómo probarlos:** con `NEXT_PUBLIC_POSTHOG_KEY` configurada, abre la consola del navegador y ejecuta `posthog.debug()`. Cada evento se loguea con sus propiedades al dispararse. También puedes verlos llegar en PostHog → Activity.

## Imágenes de portada

La landing tiene **slots de imagen** que muestran un placeholder hasta que subas tus fotos profesionales:

1. Coloca tus archivos en `public/images/` (crea la carpeta si no existe).
2. Apunta los slots en [`config/images.ts`](config/images.ts):

```ts
export const images = {
  showcase: "/images/showcase.jpg",   // panel grande bajo el hero (1600×900, 16:9)
  community: "/images/comunidad.jpg", // card de comunidad (1200×900, 4:3)
};
```

3. Para las portadas del blog, agrega `cover` al frontmatter del post:

```yaml
cover: "/images/blog/5-preguntas.jpg"  # 16:10 recomendado
```

Las imágenes se sirven con `next/image` (lazy, responsive, sin layout shift).

## Blog

Posts en [`content/blog/*.mdx`](content/blog/) con frontmatter `title`, `description`, `category`, `date`, `slug`. Para agregar un post, crea un `.mdx` nuevo con ese frontmatter: aparece automáticamente en la home, en `/blog` y en el sitemap, con página propia en `/blog/[slug]`.

## Deploy a Vercel

No hace falta `vercel.json`: Vercel detecta Next.js automáticamente.

1. Sube el repo a GitHub/GitLab.
2. En [vercel.com](https://vercel.com) → **Add New Project** → importa el repo. Framework preset: Next.js (auto).
3. En **Environment Variables** agrega `NEXT_PUBLIC_POSTHOG_KEY` y `NEXT_PUBLIC_POSTHOG_HOST` (y `NEXT_PUBLIC_SITE_URL` con tu dominio final).
4. **Deploy**. Cada push a `main` redeploya solo.

Vía CLI: `npm i -g vercel && vercel` (y `vercel --prod` para producción).

## Estructura

```
app/                      layout, home (compone <*Section/>), /blog, /blog/[slug], sitemap, robots, OG image
components/
  ui/                     primitives shadcn (button + variant `gradient`, card, badge, accordion, container, section, section-heading)
  effects/                FluidBackground — wrapper de @paper-design/shaders-react con presets ("fluid-sim-login", …)
  sections/               una sección de la home por archivo (*-section.tsx) + site-header / site-footer
  cta/                    WhatsAppLink / AgendaLink — wrappers finos sobre <Button> que disparan el tracking
  analytics/              AnalyticsProvider + ScrollDepthTracker + BlogReadTracker
  blog/                   BlogCard
  media/                  ImageSlot, PhoneChat
  motion/                 Reveal (fade-up on scroll con Motion)
config/site.ts            número de WhatsApp, precios, cupos, links (fuente única)
content/blog/             posts MDX
lib/                      analytics (wrapper PostHog no-op), blog (lector MDX), faq, reviews, utils (cn)
```

Todas las secciones se importan desde `@/components/sections`. La taxonomía de
eventos de analytics no cambió (ver tabla arriba).
