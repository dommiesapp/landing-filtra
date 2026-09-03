"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

import { reviews } from "@/lib/reviews";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { AsteriskMarquee } from "@/components/sections/asterisk-marquee";
import { FluidBackground } from "@/components/effects";

/**
 * Experiencias — carrusel de tarjetas retrato. Cada tarjeta muestra la foto
 * del/la agente; al pasar el cursor (o tocar en móvil) la foto se oculta y
 * aparece la reseña sobre un fondo por shader. Esquina superior-izquierda
 * recta, el resto redondeada. Sección oscura.
 */
export function ExperiencesSection() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<number | null>(null);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const c = el.querySelector<HTMLElement>("[data-card]");
    el.scrollBy({ left: dir * ((c?.offsetWidth ?? 260) + 16), behavior: "smooth" });
  };

  // El hover abre/cierra solo con mouse; en táctil el pointer-enter/leave se
  // ignora para que el toque (onClick) alterne sin que se cancele a sí mismo.
  const hoverEnter = (i: number) => (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") setActive(i);
  };
  const hoverLeave = (i: number) => (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") setActive((a) => (a === i ? null : a));
  };

  return (
    <section className="py-16 sm:py-24">
      <AsteriskMarquee text="Experiencias" dark />

      <Container className="mt-10">
        <div className="flex flex-col items-center gap-6 text-center">
          <p className="max-w-md text-sm text-neutral-400">
            Lo que dicen los agentes y corredores que ya usan Filtra para
            calificar sus leads por WhatsApp.
          </p>
          {reviews.length > 1 ? (
            <div className="flex gap-2">
              {(["prev", "next"] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => scrollByCard(d === "next" ? 1 : -1)}
                  aria-label={
                    d === "next" ? "Testimonio siguiente" : "Testimonio anterior"
                  }
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-neutral-900 transition-opacity hover:opacity-80"
                >
                  {d === "next" ? (
                    <ChevronRight className="h-4 w-4" />
                  ) : (
                    <ChevronLeft className="h-4 w-4" />
                  )}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </Container>

      {reviews.length > 0 ? (
        <Reveal delay={60}>
          <Container className="mt-10">
            <ul
              ref={trackRef}
              className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 [&::-webkit-scrollbar]:hidden"
            >
              {reviews.map((review, i) => {
                const revealed = active === i;
                return (
                  <li
                    key={review.name}
                    data-card
                    className="w-[240px] shrink-0 snap-start sm:w-[280px]"
                  >
                    <button
                      type="button"
                      onPointerEnter={hoverEnter(i)}
                      onPointerLeave={hoverLeave(i)}
                      onClick={() => setActive((a) => (a === i ? null : i))}
                      aria-label={`Ver reseña de ${review.name}`}
                      className="group relative block aspect-[3/4] w-full overflow-hidden rounded-[1.5rem] rounded-tl-none ring-1 ring-white/10"
                    >
                      {/* Cara: foto */}
                      <span
                        className={cn(
                          "absolute inset-0 bg-neutral-800 transition-opacity duration-300",
                          revealed ? "opacity-0" : "opacity-100",
                        )}
                      >
                        <Image
                          src={review.image}
                          alt={review.name}
                          fill
                          sizes="(min-width: 640px) 280px, 240px"
                          loading="eager"
                          className="object-cover"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute right-4 top-4 h-4 w-9 rounded-full border border-white/70"
                        />
                      </span>

                      {/* Cara: reseña */}
                      <span
                        className={cn(
                          "absolute inset-0 flex flex-col bg-white p-5 text-left text-foreground transition-opacity duration-300",
                          revealed
                            ? "opacity-100"
                            : "pointer-events-none opacity-0",
                        )}
                      >
                        {revealed ? (
                          <FluidBackground
                            preset="mesh-fog"
                            className="opacity-90"
                          />
                        ) : null}
                        <span className="relative z-10 flex items-start justify-between">
                          <Quote className="h-5 w-5 text-muted-foreground/50" />
                          <span
                            aria-hidden="true"
                            className="h-4 w-9 rounded-full border border-foreground/50"
                          />
                        </span>
                        <p className="relative z-10 mt-4 text-[13px] leading-relaxed">
                          {review.quote}
                        </p>
                        <span className="relative z-10 mt-auto pt-4">
                          <span className="block font-mono text-[11px] font-semibold uppercase tracking-wide">
                            {review.name}
                          </span>
                          <span className="mt-0.5 block text-[11px] text-muted-foreground">
                            {review.role}
                          </span>
                        </span>
                      </span>
                    </button>

                    <div className="mt-3 border-t border-white/10 pt-3">
                      <p className="font-mono text-xs font-semibold uppercase tracking-wide">
                        {review.name}
                      </p>
                      <p className="mt-0.5 text-xs text-neutral-400">
                        {review.role}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Container>
        </Reveal>
      ) : (
        <Container className="mt-10">
          <p className="rounded-lg border border-dashed border-white/15 px-6 py-16 text-center text-sm text-neutral-400">
            Las experiencias de agentes reales aparecerán aquí en cuanto lleguen
            los primeros casos de uso. Agrégalas en{" "}
            <code className="rounded bg-white/10 px-1 py-0.5">lib/reviews.ts</code>
            .
          </p>
        </Container>
      )}
    </section>
  );
}
