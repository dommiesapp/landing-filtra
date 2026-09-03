"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";

import { agenda } from "@/config/agenda";
import { track } from "@/lib/analytics";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { WhatsAppLink } from "@/components/cta/whatsapp-link";

/**
 * Agenda de Filtra — calendario embebido por iframe (config en `config/agenda.ts`).
 * Escucha los `postMessage` del iframe para autoajustar la altura (`resize`) y
 * para reaccionar a una reserva confirmada (`booked` → tracking + estado de
 * éxito con el design system). Si no hay `iframeUrl`, cae a un CTA de WhatsApp.
 *
 * `event.origin` y `data.source === "yanel-agenda"` son el contrato fijo del
 * embed (así identifica sus mensajes), no un nombre de marca visible.
 */
export function AgendaSection() {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [bookedService, setBookedService] = useState<string | null>(null);

  useEffect(() => {
    const { iframeUrl, origin } = agenda;
    if (!iframeUrl || !origin) return;

    function onMessage(event: MessageEvent) {
      if (event.origin !== origin) return;
      const data = (event.data ?? {}) as {
        source?: string;
        type?: string;
        height?: number;
        service?: string;
      };
      if (data.source !== "yanel-agenda") return;

      if (data.type === "resize" && frameRef.current && data.height) {
        frameRef.current.style.height = `${data.height}px`;
      }
      if (data.type === "booked") {
        setBookedService(data.service ?? "");
        track("agenda_booked", { service: data.service || "desconocido" });
      }
    }

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <Section id="agenda" className="scroll-mt-20">
      <SectionHeading
        eyebrow="Asesoría gratuita"
        title="Descubre si estas listo para Filtra"
        description="Agenda una llamada, te preguntamos cuántas propiedades manejas y cuántos mensajes recibes al día por WhatsApp, así la preparamos con tu volumen real."
      />

      <Reveal delay={80}>
        <div className="mt-10">
          {bookedService !== null ? (
            <div className="mx-auto flex max-w-lg flex-col items-center gap-4 rounded-2xl bg-muted/40 px-6 py-14 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Check className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-base font-semibold">Reserva confirmada</p>
                <p className="mx-auto mt-1 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  Te llega la confirmación por correo con el enlace de la
                  llamada. Si algo cambia, respóndela y la reprogramamos.
                </p>
              </div>
              <WhatsAppLink
                source="agenda_booked"
                intent="demo"
                variant="fillOutline"
                className="rounded-full"
              >
                Escríbenos por WhatsApp
              </WhatsAppLink>
            </div>
          ) : agenda.iframeUrl ? (
            <iframe
              ref={frameRef}
              id="agenda-filtra"
              src={agenda.iframeUrl}
              title="Agenda tu asesoría gratuita con Filtra"
              loading="lazy"
              className="block w-full border-0 bg-transparent"
              style={{ minHeight: 640 }}
            />
          ) : (
            <div className="mx-auto flex max-w-lg flex-col items-center gap-4 rounded-2xl border border-dashed border-border bg-muted/40 px-6 py-16 text-center">
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                El calendario se activa con la URL de embed en{" "}
                <code className="rounded bg-background px-1.5 py-0.5 text-xs">
                  config/agenda.ts
                </code>
                . Mientras tanto, coordina tu asesoría por WhatsApp:
              </p>
              <WhatsAppLink
                source="agenda_fallback"
                intent="demo"
                variant="fill"
                className="rounded-full"
              >
                Coordinar por WhatsApp
              </WhatsAppLink>
            </div>
          )}
        </div>
      </Reveal>
    </Section>
  );
}
