import Link from "next/link";

import { Container } from "@/components/ui/container";
import { AgendaSlideButton } from "@/components/cta/agenda-slide-button";

const links = [
  { href: "/#como-funciona", label: "Cómo funciona" },
  { href: "/#planes", label: "Planes" },
  { href: "/#blog", label: "Blog" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#agenda", label: "Agenda" },
];

/**
 * Header flotante: barra transparente (no ocupa el ancho completo). A la
 * izquierda, una píldora con el wordmark + navegación; a la derecha, el botón
 * "Agendar llamada" con efecto slider.
 */
export function SiteHeader() {
  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-50 pt-4">
      <Container>
        <div className="flex items-center justify-between gap-4">
          <nav
            aria-label="Principal"
            className="pointer-events-auto flex items-center gap-1 rounded-full border bg-background/90 px-2 py-1.5 shadow-sm backdrop-blur"
          >
            <Link
              href="/"
              aria-label="Filtra — inicio"
              className="flex items-center rounded-full px-3 py-1"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-filtra.svg"
                alt="Filtra"
                className="h-6 w-auto"
              />
            </Link>
            <ul className="hidden items-center md:flex">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="rounded-full px-3 py-1 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <AgendaSlideButton source="nav" className="pointer-events-auto" />
        </div>
      </Container>
    </header>
  );
}
