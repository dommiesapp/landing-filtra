import Link from "next/link";

import { Container } from "@/components/ui/container";
import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import { legalEmail, legalPages, legalUpdated, type LegalHref } from "@/config/legal";
import { cn } from "@/lib/utils";

/**
 * Página legal: el header y el footer de la landing, pestañas para pasar entre
 * Privacidad, Términos y Eliminación de datos, y el texto con tipografía de lectura.
 */
export function LegalPage({
  current,
  title,
  children,
}: {
  current: LegalHref;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main>
        <Container className="max-w-3xl pb-16 pt-28">
          <nav aria-label="Documentos legales" className="border-b">
            <ul className="-mb-px flex flex-wrap gap-x-6">
              {legalPages.map((page) => {
                const active = page.href === current;
                return (
                  <li key={page.href}>
                    <Link
                      href={page.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "inline-block border-b-2 py-3 text-sm transition-colors",
                        active
                          ? "border-foreground font-medium text-foreground"
                          : "border-transparent text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {page.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <header className="mt-10">
            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              {title}
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Última actualización: {legalUpdated}
            </p>
          </header>
          <div className="text-base">{children}</div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}

/* Tipografía de lectura, la misma del blog. */
export function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-10 text-xl font-bold tracking-tight">{children}</h2>;
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 leading-relaxed text-muted-foreground">{children}</p>;
}

export function Ol({ children }: { children: React.ReactNode }) {
  return (
    <ol className="mt-4 list-decimal space-y-2 pl-6 leading-relaxed text-muted-foreground">
      {children}
    </ol>
  );
}

export function Strong({ children }: { children: React.ReactNode }) {
  return <strong className="font-semibold text-foreground">{children}</strong>;
}

export function A({ href, children }: { href: string; children: React.ReactNode }) {
  const className = "font-medium text-foreground underline underline-offset-2";
  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

/** El correo de contacto como enlace; `subject` prellena el asunto. */
export function Email({ subject }: { subject?: string }) {
  const href = `mailto:${legalEmail}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
  return <A href={href}>{legalEmail}</A>;
}
