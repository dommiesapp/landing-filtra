import Image from "next/image";

import { cn } from "@/lib/utils";

export type MarqueeLogo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Alto en clases Tailwind, p. ej. "h-8" */
  className?: string;
};

/**
 * Franja de logos en bucle continuo, desplazándose de derecha a izquierda.
 * El track contiene el set de logos duplicado; la animación lo mueve -50%
 * (un set completo) para un loop sin costuras. Se pausa al pasar el cursor y
 * se detiene con prefers-reduced-motion.
 */
export function LogoMarquee({
  logos,
  className,
  /** Duración de una vuelta completa, en segundos */
  speed = 32,
  gap = "mr-14 sm:mr-20",
}: {
  logos: MarqueeLogo[];
  className?: string;
  speed?: number;
  gap?: string;
}) {
  const loop = [...logos, ...logos];

  return (
    <div
      className={cn(
        "group relative overflow-hidden",
        "[mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)]",
        "[-webkit-mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)]",
        className,
      )}
    >
      <ul
        className="flex w-max animate-marquee-rtl items-center group-hover:[animation-play-state:paused] motion-reduce:animate-none"
        style={{ animationDuration: `${speed}s` }}
      >
        {loop.map((logo, i) => (
          <li
            key={i}
            aria-hidden={i >= logos.length}
            className={cn("shrink-0", gap)}
          >
            <Image
              src={logo.src}
              alt={i >= logos.length ? "" : logo.alt}
              width={logo.width}
              height={logo.height}
              className={cn(
                "w-auto object-contain opacity-90",
                logo.className ?? "h-8",
              )}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
