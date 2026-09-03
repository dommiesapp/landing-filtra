import { cn } from "@/lib/utils";
import { SpinningAsterisk } from "@/components/media/spinning-asterisk";

/**
 * Franja: una palabra grande repetida en bucle (derecha → izquierda), con un
 * asterisco de 12 puntas girando entre cada repetición. Se pausa al pasar el
 * cursor y se detiene con prefers-reduced-motion. `dark` para secciones oscuras.
 */
export function AsteriskMarquee({
  text,
  dark = false,
}: {
  text: string;
  dark?: boolean;
}) {
  const units = Array.from({ length: 5 });
  const loop = [...units, ...units];

  return (
    <div className="group relative overflow-hidden py-6 [-webkit-mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
      <div className="flex w-max animate-marquee-rtl items-center group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {loop.map((_, i) => (
          <div
            key={i}
            className="flex shrink-0 items-center gap-6 pr-6 sm:gap-10 sm:pr-10"
          >
            <span className="text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl">
              {text}
            </span>
            <SpinningAsterisk
              reverse={i % 2 === 1}
              className={cn(
                "h-10 w-10 shrink-0 sm:h-16 sm:w-16",
                dark ? "text-white/15" : "text-muted-foreground/20",
              )}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
