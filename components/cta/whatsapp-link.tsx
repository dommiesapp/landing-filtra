"use client";

import * as React from "react";
import { MessageCircle } from "lucide-react";

import { waUrl, type WhatsAppIntent } from "@/config/site";
import { track } from "@/lib/analytics";
import { Button, type ButtonProps } from "@/components/ui/button";

/**
 * CTA a WhatsApp. Construye la URL wa.me desde config/site.ts según la
 * intención y dispara el tracking ANTES de abrir la conversación.
 * Presentación 100% del <Button> del stack (variant/size).
 */
export interface WhatsAppLinkProps
  extends Pick<ButtonProps, "variant" | "size" | "className"> {
  /** Ubicación del CTA: hero | nav | planes | comunidad | final | blog_post */
  source: string;
  intent: WhatsAppIntent;
  children: React.ReactNode;
  withIcon?: boolean;
  /** Icono a la izquierda del texto. Por defecto la burbuja de chat de lucide. */
  icon?: React.ReactNode;
}

export function WhatsAppLink({
  source,
  intent,
  children,
  withIcon = true,
  icon,
  variant,
  size,
  className,
}: WhatsAppLinkProps) {
  const handleClick = () => {
    track("cta_whatsapp_click", { source, intent });
    if (intent === "comunidad") track("community_join_click");
  };

  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a
        href={waUrl(intent)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
      >
        {withIcon ? icon ?? <MessageCircle /> : null}
        {children}
      </a>
    </Button>
  );
}
