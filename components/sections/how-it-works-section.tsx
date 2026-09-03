import Image from "next/image";

import { Section } from "@/components/ui/section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const steps = [
  {
    number: "01",
    title: "Conectamos tu WhatsApp",
    description:
      "Instalación guiada en 1 hora sobre la API oficial de WhatsApp Business. Mantienes tu número de siempre y tus clientes siguen escribiéndote al mismo lugar. Sin conocimientos técnicos: nosotros lo dejamos funcionando.",
  },
  {
    number: "02",
    title: "Cargamos tus inmuebles y tu forma de hablar",
    description:
      "Registramos cada propiedad con su precio, inicial o garantía, requisitos y zona, y ajustamos el tono de Filtra al tuyo. Así responde con información real y con tu estilo, no con frases genéricas.",
  },
  {
    number: "03",
    title: "Filtra responde en segundos, 24/7",
    description:
      "Cada consulta recibe respuesta inmediata, de día, de noche o en feriado, con los datos exactos del inmueble. El lead bueno ya no se enfría esperándote ni se va con otro corredor.",
  },
  {
    number: "04",
    title: "Califica a cada lead con tacto",
    description:
      "En la misma conversación verifica presupuesto, capacidad de sustento, urgencia y ajuste de zona. Filtra nunca inventa precios ni promete lo que no ofreces: ante la duda, te deriva.",
  },
  {
    number: "05",
    title: "Te deriva solo los leads listos",
    description:
      "Cuando alguien califica, te llega por WhatsApp con puntaje, motivo y resumen de la conversación. Tú entras solo a cerrar: llamar, agendar la visita, negociar.",
  },
  {
    number: "06",
    title: "Todo queda en tu CRM",
    description:
      "Contactos, estado, historial y próximo paso de cada lead, organizados automáticamente. Si descartó a alguien que sí calificaba, lo retomas con un clic. Cada lunes recibes tu reporte semanal.",
  },
];

/**
 * "Cómo funciona" — sección oscura: encabezado grande a la izquierda y, debajo,
 * una imagen isométrica + un acordeón de pasos (estilo referencia).
 */
export function HowItWorksSection() {
  return (
    <Section id="como-funciona" className="scroll-mt-20">
      <p className="font-mono text-xs uppercase tracking-widest text-white/40">
        Cómo funciona
      </p>
      <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
        Del '¿Sigue disponible?' a una visita agendada, sin que muevas un dedo.
      </h2>

      <div className="mt-12 grid gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-6">
        {/* Imagen isométrica */}
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] lg:aspect-auto">
          <Image
            src="/images/como_funciona.avif"
            alt=""
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-contain p-8 [filter:invert(1)]"
          />
        </div>

        {/* Pasos */}
        <Accordion
          type="single"
          collapsible
          defaultValue="item-0"
          className="flex flex-col gap-3"
        >
          {steps.map((step, i) => (
            <AccordionItem
              key={step.number}
              value={`item-${i}`}
              className="rounded-2xl border border-white/15 px-5 transition-colors data-[state=open]:bg-white/[0.06] sm:px-6"
            >
              <AccordionTrigger className="py-5 text-white">
                <span className="flex items-center gap-4 text-left">
                  <span className="font-mono text-xs text-white/40">
                    // {step.number}
                  </span>
                  <span className="text-base font-semibold">{step.title}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-white/60">
                {step.description}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}
