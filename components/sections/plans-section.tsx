"use client";

import { useEffect, useRef } from "react";

import { site, waUrl, type WhatsAppIntent } from "@/config/site";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/reveal";
import { AsteriskMarquee } from "@/components/sections/asterisk-marquee";
import { ArrowBoxButton } from "@/components/cta/arrow-box-button";

type PlanSlug = "agente" | "cartera" | "medida";

const includedInAll = [
  "IA 24/7 en tu WhatsApp actual",
  "Calificación con puntaje y motivo",
  "CRM de leads",
  "Instalación guiada incluida",
];

type Plan = {
  slug: PlanSlug;
  name: string;
  price: string;
  priceNote: string;
  audience: string;
  features: string[];
  cta: string;
  intent: WhatsAppIntent;
  badge?: string;
  highlight?: boolean;
};

const plans: Plan[] = [
  {
    slug: "agente",
    name: "Plan Agente",
    price: `S/ ${site.agentePrice}`,
    priceNote: "/ mes",
    audience: "Para 1 corredor con hasta 5 inmuebles activos.",
    features: [
      "Respuesta y calificación 24/7 por WhatsApp",
      "Derivación de leads listos con resumen",
      "CRM con historial y estado de cada lead",
      "Reporte semanal",
    ],
    cta: "Solicitar demo",
    intent: "demo",
  },
  {
    slug: "cartera",
    name: "Plan Cartera",
    price: `S/ ${site.carteraPrice}`,
    priceNote: "/ mes",
    audience: "Para 1 corredor con hasta 15 inmuebles activos.",
    features: [
      "Todo lo del Plan Agente",
      "Seguimiento automático a leads que quedaron tibios",
      "Prioridad en soporte e instalación",
    ],
    cta: "Solicitar demo",
    intent: "demo",
    badge: "Más elegido",
    highlight: true,
  },
  {
    slug: "medida",
    name: "Equipos y carteras mayores",
    price: "Plan a medida",
    priceNote: "",
    audience:
      "Para inmobiliarias, equipos de varios corredores o más de 15 inmuebles.",
    features: [],
    cta: "Asesoría gratis",
    intent: "ventas",
  },
];

/** Dispara plan_view una sola vez cuando la card entra al viewport */
function usePlanView(plan: PlanSlug) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          track("plan_view", { plan });
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [plan]);

  return ref;
}

function PlanColumn({
  refObject,
  plan,
}: {
  refObject: React.RefObject<HTMLDivElement>;
  plan: Plan;
}) {
  const { name, price, priceNote, audience, features, cta, intent, badge } =
    plan;
  const highlight = plan.highlight ?? false;
  const muted = highlight ? "text-primary-foreground/60" : "text-muted-foreground";

  return (
    <div
      ref={refObject}
      className={cn(
        "flex h-full flex-col rounded-2xl p-6 sm:p-7",
        highlight
          ? "bg-primary text-primary-foreground shadow-xl"
          : "border border-border bg-background",
      )}
    >
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-lg font-bold">{name}</h3>
        {badge ? (
          <Badge className={cn(highlight && "bg-background text-foreground")}>
            {badge}
          </Badge>
        ) : null}
      </div>

      <p className="mt-3 flex items-baseline gap-2">
        <span className="text-3xl font-bold tracking-tight sm:text-4xl">
          {price}
        </span>
        {priceNote ? (
          <span className={cn("text-sm", muted)}>{priceNote}</span>
        ) : null}
      </p>
      <p className={cn("mt-1 text-sm", muted)}>{audience}</p>

      <div className="mt-5">
        <ArrowBoxButton
          tone={highlight ? "light" : "dark"}
          href={waUrl(intent)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            track("cta_whatsapp_click", { source: "planes", intent })
          }
        >
          {cta}
        </ArrowBoxButton>
      </div>

      {features.length > 0 ? (
        <>
          <hr
            className={cn(
              "my-5",
              highlight ? "border-primary-foreground/15" : "border-border",
            )}
          />
          <ul className={cn("flex flex-col gap-2 text-sm", muted)}>
            {features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  );
}

export function PlansSection() {
  const refs: Record<PlanSlug, React.RefObject<HTMLDivElement>> = {
    agente: usePlanView("agente"),
    cartera: usePlanView("cartera"),
    medida: usePlanView("medida"),
  };

  return (
    <section id="planes" className="scroll-mt-20 py-16 sm:py-24">
      <AsteriskMarquee text="Precios" />

      <Container className="mt-10">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Planes según el tamaño de tu cartera
          </h2>
          <p className="mt-4 text-muted-foreground">
            Pago mensual, sin permanencia:
            cancelas cuando quieras. Menos de lo que pierdes en una sola visita
            fallida.
          </p>
        </div>

        <div className="mt-8 rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">
            Todos los planes incluyen:
          </span>{" "}
          {includedInAll.join(" · ")}
        </div>

        <Reveal delay={60}>
          <div className="mt-8 grid items-stretch gap-4 md:grid-cols-3">
            {plans.map((plan) => (
              <PlanColumn
                key={plan.slug}
                refObject={refs[plan.slug]}
                plan={plan}
              />
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
