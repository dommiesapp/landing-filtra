"use client";

import * as React from "react";
import { Calendar } from "lucide-react";

import { track } from "@/lib/analytics";
import { Button, type ButtonProps } from "@/components/ui/button";

/**
 * CTA que lleva a la sección de agenda (/#agenda en la home) para reservar
 * la llamada de demo. No abre WhatsApp: navega / hace scroll a la agenda.
 */
export interface AgendaLinkProps
  extends Pick<ButtonProps, "variant" | "size" | "className"> {
  /** Ubicación del CTA: hero | nav | final | blog_post */
  source: string;
  children: React.ReactNode;
  withIcon?: boolean;
}

export function AgendaLink({
  source,
  children,
  withIcon = true,
  variant,
  size,
  className,
}: AgendaLinkProps) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a href="/#agenda" onClick={() => track("cta_agenda_click", { source })}>
        {withIcon ? <Calendar /> : null}
        {children}
      </a>
    </Button>
  );
}
