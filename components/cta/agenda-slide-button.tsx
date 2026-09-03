"use client";

import * as React from "react";

import { track } from "@/lib/analytics";
import { ArrowBoxButton } from "@/components/cta/arrow-box-button";

/**
 * "Agendar llamada" con el diseño de caja + flecha pixelada (ver
 * ArrowBoxButton). Navega a /#agenda y dispara cta_agenda_click.
 */
export function AgendaSlideButton({
  source = "nav",
  className,
  tone = "light",
  children = "Agendar asesoría gratuita",
}: {
  source?: string;
  className?: string;
  tone?: "light" | "dark";
  children?: React.ReactNode;
}) {
  return (
    <ArrowBoxButton
      href="/#agenda"
      onClick={() => track("cta_agenda_click", { source })}
      tone={tone}
      className={className}
    >
      {children}
    </ArrowBoxButton>
  );
}
