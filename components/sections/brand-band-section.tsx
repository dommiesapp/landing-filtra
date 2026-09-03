import { SpinningAsterisk } from "@/components/media/spinning-asterisk";
import { FluidBackground } from "@/components/effects";

/**
 * Franja de marca: "Filtra AI" en grande, centrado, flanqueado por dos
 * asteriscos de 12 puntas que giran, sobre un remolino monocromo por shader.
 * Encabeza la misma hoja que ProofSection.
 */
export function BrandBandSection() {
  return (
    <section className="relative isolate pb-2 pt-12 sm:pb-4 sm:pt-16">
      <FluidBackground
        preset="warp-mono"
        className="-z-10 opacity-50 [-webkit-mask-image:radial-gradient(120%_140%_at_50%_40%,#000,transparent_75%)] [mask-image:radial-gradient(120%_140%_at_50%_40%,#000,transparent_75%)]"
      />
      <div className="flex items-center justify-center gap-5 sm:gap-10">
        <SpinningAsterisk className="h-12 w-12 shrink-0 text-muted-foreground/25 sm:h-20 sm:w-20" />
        <h2 className="text-center text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl">
          Filtra AI
        </h2>
        <SpinningAsterisk
          reverse
          className="h-12 w-12 shrink-0 text-muted-foreground/25 sm:h-20 sm:w-20"
        />
      </div>
    </section>
  );
}
