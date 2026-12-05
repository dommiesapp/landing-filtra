import Link from "next/link";
import Image from "next/image";

import { Container } from "@/components/ui/container";
import { AgendaLink } from "@/components/cta/agenda-link";
import { FacebookIcon, InstagramIcon } from "@/components/media/social-icons";
import { site } from "@/config/site";
import { legalPages } from "@/config/legal";

const links = [
  { href: "/#como-funciona", label: "Cómo funciona" },
  { href: "/#planes", label: "Planes" },
  { href: "/#blog", label: "Blog" },
  { href: "/#faq", label: "FAQ" },
];

const socials = [
  { href: site.links.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: site.links.facebook, label: "Facebook", Icon: FacebookIcon },
];

/**
 * Footer a sangre completa con foto de fondo (footer.jpg, oscurecida). Reúne el
 * CTA de cierre ("Empieza hoy…") + el pie de página (wordmark, ubicación,
 * navegación). Es el cierre de la página, fuera del sistema de "hojas".
 */
export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden bg-neutral-950 text-white">
      <Image
        src="/images/footer.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover opacity-40"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-neutral-950/75 via-neutral-950/60 to-neutral-950/90"
      />

      <Container className="py-20 sm:py-28">
        {/* Cierre / CTA */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-white/50">
            Empieza hoy
          </p>
          <h2 className="mt-4 text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
            Con Filtra te encargas solo de las visitas y cierres. Todo lo demás lo hace la IA.
          </h2>
          <div className="mt-8">
            <AgendaLink
              source="final"
              variant="fillOutline"
              size="lg"
              className="rounded-full"
            >
              Solicitar Asesoría Gratuita
            </AgendaLink>
          </div>
          <p className="mt-4 text-xs uppercase tracking-widest text-white/50">
            Instalación en 1 hora · Sin permanencia
          </p>
        </div>

        <hr className="my-14 border-white/15" />

        {/* Pie */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Link
              href="/"
              aria-label="Filtra — inicio"
              className="inline-flex"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-filtra.svg"
                alt="Filtra"
                className="h-7 w-auto [filter:brightness(0)_invert(1)]"
              />
            </Link>
            <p className="mt-2 max-w-md text-sm text-white/60">
              IA para WhatsApp y CRM para corredores inmobiliarios. Lima, Perú ·
              2026 · Hecho para corredores, por gente que vive el rubro.
            </p>
            <div className="mt-5 flex gap-2.5">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-white/40 hover:text-white"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <nav aria-label="Pie de página">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Legal: privacidad, términos y eliminación de datos (las pide Meta para la app de WhatsApp). */}
        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Dommies S.A.C. · RUC 20615933482 · Filtra es su nombre comercial.</p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {legalPages.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className="transition-colors hover:text-white">
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
