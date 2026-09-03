import Image from "next/image";

import { Container } from "@/components/ui/container";
import { FluidBackground } from "@/components/effects";
import { AgendaSlideButton } from "@/components/cta/agenda-slide-button";
import { ArrowBoxButton } from "@/components/cta/arrow-box-button";
import { LogoMarquee, type MarqueeLogo } from "@/components/media/logo-marquee";

/** Logos de inmobiliarias (c21 + remax) en blanco, en bucle sobre la parte
 *  inferior oscura de la imagen de fondo. Versiones en blanco pre-procesadas. */
const HERO_LOGOS: MarqueeLogo[] = Array.from({ length: 4 }).flatMap(() => [
  { src: "/images/c21-white.png", alt: "Century 21", width: 252, height: 199, className: "h-9" },
  { src: "/images/remax-white.png", alt: "RE/MAX", width: 720, height: 235, className: "h-6" },
]);

/**
 * Hero — estructura de la referencia: imagen de fondo a sangre completa
 * (portada.avif, anclada abajo), texto arriba a la izquierda, y al fondo una
 * línea de credibilidad + franja de logos en bucle. Sin mockups ni tarjetas.
 */
export function HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden">
      {/* Fondo */}
      <div className="absolute inset-0">
        <Image
          src="/images/portada.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-bottom"
        />
        {/* Difuminado hacia el fondo de la página en la zona superior */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-background via-background/55 to-transparent"
        />
        {/* Oscurecido inferior para el texto y los logos en blanco */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/65 via-black/20 to-transparent"
        />
        {/* Shader de ambiente (remolino monocromo) en el aire superior-derecho */}
        <FluidBackground
          preset="warp-mono"
          className="opacity-45 mix-blend-multiply [-webkit-mask-image:radial-gradient(95%_95%_at_88%_-8%,#000,transparent_62%)] [mask-image:radial-gradient(95%_95%_at_88%_-8%,#000,transparent_62%)]"
        />
      </div>

      <Container className="relative z-10 flex flex-1 flex-col pt-24 sm:pt-40">
        {/* Texto */}
        <div>
          <p className="text-sm font-medium uppercase tracking-widest text-neutral-500">
            Filtra · IA para WhatsApp + CRM para corredores inmobiliarios
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            <span className="block text-neutral-400">
              Vende y alquila más rápido con 
            </span>
            <span className="block text-black">
              inteligencia artificial en tu WhatsApp.
            </span>
          </h1>
          <p className="mt-5 max-w-sm text-xs leading-relaxed text-black">
            Filtra responde en segundos y con tu propio tono, verifica presupuesto, ingresos y urgencia real, y te entrega solo los leads listos para visitar. Cada conversación queda guardada en tu CRM.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <AgendaSlideButton source="hero">Agendar asesoría gratuita</AgendaSlideButton>
            <ArrowBoxButton href="#planes" className="bg-background/85 backdrop-blur">
              Ver planes
            </ArrowBoxButton>
          </div>
        </div>

        {/* Franja inferior */}
        <div className="mt-auto pb-10 pt-16">
          <p className="text-xs uppercase tracking-widest text-white/90">
            Agencias de estas inmobiliarias ya usan Filtra. Sé parte de los primeros
          </p>
          <LogoMarquee logos={HERO_LOGOS} className="mt-6" />
        </div>
      </Container>
    </section>
  );
}
