"use client";

import * as React from "react";
import { MeshGradient, Water, Warp } from "@paper-design/shaders-react";

import { cn } from "@/lib/utils";

/**
 * Fondo animado por shader (WebGL) — envuelve @paper-design/shaders-react.
 *
 * Se posiciona en absoluto para llenar el contenedor `relative` padre:
 *
 *   <section className="relative">
 *     <FluidBackground preset="fluid-sim-login" />
 *     <div className="relative z-10"> ...contenido... </div>
 *   </section>
 *
 * Con `prefers-reduced-motion` la animación se congela (speed = 0).
 */
export type FluidPreset =
  | "fluid-sim-login"
  | "mesh-ink"
  | "mesh-fog"
  | "mesh-vibrant"
  | "water"
  | "warp"
  | "warp-mono";

type ShaderRender = (opts: { speed: number }) => React.ReactNode;

const FILL: React.CSSProperties = { width: "100%", height: "100%" };

const PRESETS: Record<FluidPreset, ShaderRender> = {
  "fluid-sim-login": ({ speed }) => (
    <MeshGradient
      style={FILL}
      colors={["#e7ecf5", "#c9d6ec", "#a9bfe0", "#eef1f7"]}
      distortion={0.85}
      swirl={0.12}
      speed={speed * 0.35}
    />
  ),
  "mesh-ink": ({ speed }) => (
    <MeshGradient
      style={FILL}
      colors={["#ffffff", "#d4d4d4", "#0a0a0a", "#525252"]}
      distortion={1}
      swirl={0.2}
      speed={speed * 0.4}
    />
  ),
  /* Gris muy suave, para capas de ambiente sobre foto o sobre hoja gris */
  "mesh-fog": ({ speed }) => (
    <MeshGradient
      style={FILL}
      colors={["#fafafa", "#ededed", "#dcdcdc", "#f4f4f4"]}
      distortion={0.75}
      swirl={0.18}
      speed={speed * 0.28}
    />
  ),
  "mesh-vibrant": ({ speed }) => (
    <MeshGradient
      style={FILL}
      colors={["#e0eaff", "#241d9a", "#f75092", "#9f50d3"]}
      distortion={0.8}
      swirl={0.1}
      speed={speed * 0.6}
    />
  ),
  water: ({ speed }) => (
    <Water
      style={FILL}
      colorBack="#0b1220"
      colorHighlight="#7dd3fc"
      caustic={0.4}
      waves={0.5}
      speed={speed}
    />
  ),
  warp: ({ speed }) => (
    <Warp
      style={FILL}
      colors={["#111827", "#4338ca", "#0ea5e9"]}
      distortion={0.5}
      swirl={0.7}
      speed={speed * 0.6}
    />
  ),
  /* Remolino monocromo (grises claros) para detrás de un titular grande */
  "warp-mono": ({ speed }) => (
    <Warp
      style={FILL}
      colors={["#f5f5f5", "#c9c9c9", "#9a9a9a", "#ededed"]}
      distortion={0.45}
      swirl={0.85}
      speed={speed * 0.45}
    />
  ),
};

export interface FluidBackgroundProps {
  preset?: FluidPreset;
  className?: string;
}

export function FluidBackground({
  preset = "fluid-sim-login",
  className,
}: FluidBackgroundProps) {
  const [reducedMotion, setReducedMotion] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const render = PRESETS[preset] ?? PRESETS["fluid-sim-login"];

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      {render({ speed: reducedMotion ? 0 : 1 })}
    </div>
  );
}
