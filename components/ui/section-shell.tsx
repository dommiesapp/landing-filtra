import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * "Hoja" que envuelve cada sección de la landing: fondo en un tono de gris (o
 * negro), esquinas redondeadas y una sombra suave (sin borde/contorno sólido),
 * flotando sobre el fondo blanco de la página (el gap blanco lo da el `<main>`
 * con padding + space-y).
 *
 * `tone="white"` no dibuja hoja: la sección se funde con el blanco de la
 * página, sin sombra ni esquinas.
 */
const TONES = {
  paper: "bg-neutral-50",
  mist: "bg-neutral-100",
  fog: "bg-neutral-200/70",
  dark: "bg-neutral-950 text-neutral-50",
} as const;

export type SectionTone = keyof typeof TONES | "white";

export function SectionShell({
  tone = "mist",
  className,
  children,
}: {
  tone?: SectionTone;
  className?: string;
  children: React.ReactNode;
}) {
  if (tone === "white") {
    return <div className={cn("bg-background", className)}>{children}</div>;
  }
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[1.75rem] shadow-sm",
        TONES[tone],
        className,
      )}
    >
      {children}
    </div>
  );
}
