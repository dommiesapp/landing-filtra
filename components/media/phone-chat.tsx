"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";

import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type ChatMessage = { from: "cliente" | "filtra"; text: string; time: string };

/** Conversación de demo — información del producto (no tocar el copy). */
const MESSAGES: ChatMessage[] = [
  {
    from: "cliente",
    text: "Hola! Vi el depa de 2 dorm en Jesús María. ¿Sigue disponible? 🙌",
    time: "9:41",
  },
  {
    from: "filtra",
    text: "¡Hola! Sí, disponible 😊 El alquiler es S/ 2,400 + mantenimiento. ¿Ese rango va con tu presupuesto?",
    time: "9:41",
  },
  {
    from: "cliente",
    text: "Sí, estoy buscando hasta S/ 2,600. Me urge mudarme este mes.",
    time: "9:42",
  },
  {
    from: "filtra",
    text: "Perfecto. Para agendar visita el propietario pide sustento de ingresos (boletas o recibos). ¿Cuentas con eso?",
    time: "9:42",
  },
  {
    from: "cliente",
    text: "Sí, soy planilla en BCP hace 3 años. ¿Puedo ir el sábado?",
    time: "9:43",
  },
];

const VERDICT_CHECKS = [
  "Presupuesto confirmado (S/ 2,600)",
  "Ingresos formales · planilla 3 años",
  "Urgencia alta · mudanza este mes",
];

const TOTAL_STEPS = MESSAGES.length + 1;
const STAGGER_MS = 800;
const LOOP_PAUSE_MS = 6000;

/**
 * Mockup de teléfono con la conversación de demo animada.
 * - Mensajes escalonados cada ~0.8s, tarjeta de veredicto al final.
 * - Al terminar dispara chat_animation_completed (una vez) y loopea tras 6s.
 * - Con prefers-reduced-motion se muestra estático.
 * - Estilos neutros del stack (sin marca).
 */
export function PhoneChat({ className }: { className?: string }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const completedOnce = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReducedMotion(true);
      setVisibleCount(TOTAL_STEPS);
    }
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    let timer: number;
    if (visibleCount < TOTAL_STEPS) {
      timer = window.setTimeout(
        () => setVisibleCount((count) => count + 1),
        STAGGER_MS,
      );
    } else {
      if (!completedOnce.current) {
        completedOnce.current = true;
        track("chat_animation_completed");
      }
      timer = window.setTimeout(() => setVisibleCount(0), LOOP_PAUSE_MS);
    }
    return () => window.clearTimeout(timer);
  }, [visibleCount, reducedMotion]);

  return (
    <div
      aria-label="Demostración: Filtra califica un lead por WhatsApp"
      className={cn(
        "mx-auto w-full max-w-[340px] select-none overflow-hidden rounded-[2rem] border-4 border-foreground bg-foreground shadow-2xl",
        className,
      )}
    >
      {/* Header */}
      <div className="flex items-center gap-3 bg-foreground px-4 pb-3 pt-4 text-background">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-background text-sm font-semibold text-foreground">
          CM
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">Carlos Mendoza · Lead</p>
          <p className="text-[11px] text-background/70">
            Filtra respondiendo por ti…
          </p>
        </div>
      </div>

      {/* Conversación */}
      <div className="flex flex-col gap-2 bg-muted px-3 py-4">
        {MESSAGES.map((message, index) => {
          const isFiltra = message.from === "filtra";
          return (
            <div
              key={index}
              className={cn(
                "flex transition-all duration-300",
                isFiltra ? "justify-end" : "justify-start",
                visibleCount > index
                  ? "translate-y-0 opacity-100"
                  : "translate-y-2 opacity-0",
              )}
            >
              <div
                className={cn(
                  "max-w-[85%] rounded-2xl px-3 py-2 text-[13px] leading-snug shadow-sm",
                  isFiltra
                    ? "rounded-tr-sm bg-primary text-primary-foreground"
                    : "rounded-tl-sm bg-background text-foreground",
                )}
              >
                <p>{message.text}</p>
                <span
                  className={cn(
                    "mt-0.5 block text-right text-[9px]",
                    isFiltra
                      ? "text-primary-foreground/70"
                      : "text-muted-foreground",
                  )}
                >
                  {message.time}
                </span>
              </div>
            </div>
          );
        })}

        {/* Tarjeta de veredicto */}
        <div
          className={cn(
            "mt-1 transition-all duration-300",
            visibleCount > MESSAGES.length
              ? "translate-y-0 opacity-100"
              : "translate-y-2 opacity-0",
          )}
        >
          <div className="rounded-lg border border-l-4 border-l-foreground bg-background p-3 shadow-md">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              Lead calificado
            </p>
            <p className="mt-0.5 text-lg font-bold">Puntaje 92/100</p>
            <ul className="mt-2 space-y-1.5">
              {VERDICT_CHECKS.map((check) => (
                <li
                  key={check}
                  className="flex items-start gap-2 text-[12px] leading-snug text-muted-foreground"
                >
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  {check}
                </li>
              ))}
            </ul>
            <p className="mt-3 inline-flex rounded-full bg-primary px-4 py-1.5 text-[12px] font-semibold text-primary-foreground">
              Agendar visita
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
