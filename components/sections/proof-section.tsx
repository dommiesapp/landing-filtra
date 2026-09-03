import Image from "next/image";
import { Activity, Hourglass, TrendingUp, UserX } from "lucide-react";

import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/motion/reveal";
import { ScrollRevealText } from "@/components/motion/scroll-reveal-text";
import { WhatsAppIcon } from "@/components/media/whatsapp-icon";

const STATEMENT =
  "Cada minuto que un corredor pierde con un curioso es un minuto que no le dedica a un cliente real. Filtra existe para devolverte ese tiempo y para que ningún lead bueno se enfríe esperando tu respuesta.";

/* ---- Piezas del bento ---- */

const card = "flex flex-col rounded-3xl p-6";

const tones = {
  dark: "bg-primary text-primary-foreground",
  gray: "bg-neutral-200/70",
  dashed: "border border-dashed border-neutral-300 bg-neutral-100",
  white: "bg-white shadow-sm",
};

/** Texto de apoyo */
function Caption({
  children,
  onDark = false,
  className,
}: {
  children: React.ReactNode;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "inter-display-sm",
        onDark ? "text-primary-foreground/70" : "text-[#1a1a1a]/80",
        className,
      )}
    >
      {children}
    </p>
  );
}

function IconSquare({
  children,
  onDark = false,
}: {
  children: React.ReactNode;
  onDark?: boolean;
}) {
  return (
    <span
      className={cn(
        "flex h-11 w-11 items-center justify-center rounded-xl text-foreground",
        onDark ? "bg-background" : "bg-white",
      )}
    >
      {children}
    </span>
  );
}

/* ---- Avatares ---- */

function AvatarStack() {
  const avatars = [
    "/images/agente-inmobiliaria1.jpg",
    "/images/agente-inmobiliaria2.jpg", 
    "/images/agente-inmobiliaria3.jpg",
  ];

  return (
    <div className="flex -space-x-3">
      {avatars.map((src, i) => (
        <span
          key={i}
          className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-neutral-100"
        >
          <Image
            src={src}
            alt=""
            fill
            sizes="40px"
            className="object-cover"
          />
        </span>
      ))}
    </div>
  );
}

/* ---- Donut ---- */

function DonutRatio({ className }: { className?: string }) {
  const r = 26;
  const c = 2 * Math.PI * r;

  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <circle
        cx="32"
        cy="32"
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth="8"
        className="opacity-20"
      />

      <circle
        cx="32"
        cy="32"
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={`${c * 0.7} ${c}`}
        transform="rotate(-90 32 32)"
      />
    </svg>
  );
}

/* ---- Barras ---- */

function RangeBars({ className }: { className?: string }) {
  const bars = [0.35, 0.55, 1, 1, 0.55, 0.35];

  return (
    <svg viewBox="0 0 64 40" aria-hidden="true" className={className}>
      {bars.map((h, i) => (
        <rect
          key={i}
          x={i * 11 + 2}
          y={40 - h * 34}
          width="7"
          height={h * 34}
          rx="2"
          fill="currentColor"
          className={i === 2 || i === 3 ? "" : "opacity-25"}
        />
      ))}
    </svg>
  );
}

/* ---- Ráfaga radial ---- */

function RadialBurst() {
  const ticks = Array.from({ length: 44 });

  return (
    <div className="relative h-16 w-16 shrink-0">
      <svg
        viewBox="0 0 112 112"
        aria-hidden="true"
        className="h-full w-full text-muted-foreground/40"
      >
        {ticks.map((_, i) => {
          const angle = (i / ticks.length) * 360;
          const len = i % 4 === 0 ? 14 : 8;

          return (
            <line
              key={i}
              x1="56"
              y1="6"
              x2="56"
              y2={6 + len}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              transform={`rotate(${angle} 56 56)`}
            />
          );
        })}
      </svg>

      <span className="absolute inset-0 m-auto flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <Activity className="h-3 w-3" />
      </span>
    </div>
  );
}

/**
 * Sección "Filtra AI / prueba":
 * la frase se rellena con el scroll y todos los datos viven
 * en un bento de 4 columnas.
 */
export function ProofSection() {
  return (
    <Section className="pt-4 sm:pt-6">
      <ScrollRevealText
        text={STATEMENT}
        className="max-w-4xl text-2xl leading-[1.25] sm:text-3xl lg:text-[2.5rem] lg:leading-[1.2]"
      />

      <Reveal delay={80}>
        <div className="mt-12 grid gap-4 md:grid-cols-4">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground md:col-span-4">
            El problema · el 70% de mensajes nunca iba a cerrar
          </p>

          {/* Ancla — la única oscura y alta */}
          <div
            className={cn(
              card,
              tones.dark,
              "min-h-[13rem] justify-between md:row-span-2",
            )}
          >
            <IconSquare onDark>
              <TrendingUp className="h-5 w-5" />
            </IconSquare>

            <div className="mt-auto">
                <span className="text-[clamp(1.5rem,2.5vw,2rem)] text-bold-white">
                   CRM Incluido
                </span>
              <Caption onDark className="mt-2 max-w-[15rem] text-sm">
                Cada lead con su puntaje, motivo e historial, listo para retomar cuando quieras.
              </Caption>
            </div>
          </div>

          {/* ~70% */}
          <div className={cn(card, tones.gray, "min-h-[14rem]")}>
            <div className="flex items-start justify-between">
              <IconSquare>
                <UserX className="h-5 w-5" />
              </IconSquare>

              <DonutRatio className="h-11 w-11 shrink-0 text-neutral-500/60" />
            </div>

            <p className="mt-5 text-4xl font-bold tracking-tight">70%</p>

            <h3 className="mt-2 text-sm font-semibold">
              Leads sin capacidad real
            </h3>

            <Caption className="mt-1">
              Curiosos o sin documentación: consumen tu tiempo y nunca cierran.
            </Caption>
          </div>

          {/* 3–5 · avatares */}
          <div className={cn(card, tones.dashed, "min-h-[14rem]")}>
            <AvatarStack />

            <p className="mt-5 text-4xl font-bold tracking-tight">3 a 5</p>

            <h3 className="mt-2 text-sm font-semibold">
              Corredores reciben el mismo lead
            </h3>

            <Caption className="mt-1">
              Agendan con el primero que responde.
            </Caption>
          </div>

          {/* 2–4 h */}
          <div className={cn(card, tones.gray, "min-h-[14rem]")}>
            <div className="flex items-start justify-between">
              <IconSquare>
                <Hourglass className="h-5 w-5" />
              </IconSquare>

              <RangeBars className="h-10 w-14 shrink-0 text-neutral-500/60" />
            </div>

            <p className="mt-5 text-4xl font-bold tracking-tight">2 a 4h</p>

            <h3 className="mt-2 text-sm font-semibold">
              Perdidas por cada lead falso
            </h3>

            <Caption className="mt-1">
              entre chats, llamadas y visitas que no convierten.
            </Caption>
          </div>

          {/* 24/7 — compacto */}
          <div
            className={cn(
              card,
              tones.gray,
              "min-h-[7rem] flex-row items-center justify-between gap-3 p-5",
            )}
          >
            <div className="min-w-0">
              <p className="text-3xl font-bold leading-none tracking-tight">
                Instante
              </p>

              <p className="mt-1 max-w-[11rem] text-[11px] leading-[1.35] text-[#1a1a1a]/70">
                La IA atiende a cualquier horario 24/7.
              </p>
            </div>

            <RadialBurst />
          </div>

          {/* WhatsApp — compacto */}
          <div
            className={cn(
              card,
              tones.white,
              "min-h-[7rem] flex-row items-center gap-3 self-start p-5",
            )}
          >
            <WhatsAppIcon className="h-7 w-7 shrink-0 text-[#25D366]" />

            <div className="min-w-0">
              <p className="text-sm font-semibold leading-tight">
                API oficial de WhatsApp Business
              </p>
              <p className="mt-1 max-w-[11rem] text-[11px] leading-[1.35] text-[#1a1a1a]/70">
                Tu número protegido.
              </p>
            </div>
          </div>

          {/* 1h — pequeño rectangular */}
          <div
            className={cn(
              card,
              tones.white,
              "min-h-[7rem] flex-row items-center gap-4 self-start p-5",
            )}
          >
            <p className="shrink-0 text-3xl font-bold leading-none tracking-tight">
              1<span className="text-lg text-muted-foreground">h</span>
            </p>

            <p className="text-[11px] leading-[1.35] text-[#1a1a1a]/70">
              Instalación completa, sin conocimientos técnicos.
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}