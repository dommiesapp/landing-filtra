"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

import { Section } from "@/components/ui/section";
import { FluidBackground } from "@/components/effects";
import { images } from "@/config/images";

/**
 * Mockup de la app — vídeo del dashboard. Se reproduce UNA sola vez, cuando
 * entra al viewport, y al terminar vuelve al primer frame y se queda ahí (no
 * hace loop, no congela el final). Al hacer scroll el panel deriva con una leve
 * inclinación 3D (parallax). Con `prefers-reduced-motion` no se reproduce: se
 * queda en el primer frame. La ruta se configura en `config/images.ts`.
 */
export function ShowcaseSection() {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [70, -70]);
  const scale = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    reduce ? [1, 1, 1] : [0.92, 1, 1],
  );
  const rotateX = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    reduce ? [0, 0, 0] : [8, 0, -4],
  );
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.18],
    reduce ? [1, 1] : [0.5, 1],
  );

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    // Al terminar, volver al primer frame y quedarse ahí (no congela el final).
    const onEnded = () => {
      el.pause();
      try {
        el.currentTime = 0;
      } catch {
        /* noop */
      }
    };
    el.addEventListener("ended", onEnded);

    // Menos movimiento (o sin IO): no reproducir, se queda en el primer frame.
    if (reduce || typeof IntersectionObserver === "undefined") {
      return () => el.removeEventListener("ended", onEnded);
    }

    // Reproducir una sola vez al entrar al viewport; luego se desconecta el
    // observer, así nunca se vuelve a reproducir.
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.play().catch(() => {
            /* autoplay bloqueado: queda en el primer frame */
          });
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      el.removeEventListener("ended", onEnded);
      io.disconnect();
    };
  }, [reduce]);

  if (!images.showcase) return null;

  return (
    <Section className="pt-0">
      <div ref={ref} className="relative isolate [perspective:1600px]">
        <FluidBackground
          preset="warp-mono"
          className="-z-10 opacity-40 [mask-image:radial-gradient(70%_65%_at_50%_45%,#000,transparent_78%)]"
        />
        <motion.video
          ref={videoRef}
          src={images.showcase}
          muted
          playsInline
          preload="auto"
          aria-label="Panel de Filtra: leads calificados por WhatsApp con su puntaje y motivo"
          className="mx-auto block w-full [transform-style:preserve-3d] will-change-transform"
          style={{ y, scale, rotateX, opacity }}
        />
      </div>
    </Section>
  );
}
