"use client";

import { faqItems } from "@/lib/faq";
import { waUrl } from "@/config/site";
import { track } from "@/lib/analytics";
import { Section } from "@/components/ui/section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowBoxButton } from "@/components/cta/arrow-box-button";

/**
 * FAQ a dos columnas: intro a la izquierda, preguntas (acordeón en píldoras
 * oscuras, icono +/×) a la derecha. Dispara faq_opened {question} al abrir.
 */
export function FaqSection() {
  return (
    <Section id="faq" className="scroll-mt-20">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Columna izquierda */}
        <div className="flex flex-col">
          <div className="flex items-center gap-3">
            <span className="h-4 w-9 shrink-0 rounded-full border border-foreground" />
            <span className="h-px flex-1 bg-border" />
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Preguntas frecuentes
            </span>
          </div>

          <p className="mt-6 max-w-sm text-sm text-muted-foreground">
            Resuelve dudas sobre la instalación, WhatsApp Business, precios y
            cómo Filtra califica a cada lead.
          </p>

          <h2 className="mt-16 max-w-md text-3xl font-bold tracking-tight sm:text-4xl lg:mt-auto lg:pt-24">
            Todo lo que necesitas saber sobre Filtra.
          </h2>

          <div className="mt-8">
            <ArrowBoxButton
              tone="dark"
              href={waUrl("ventas")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                track("cta_whatsapp_click", { source: "faq", intent: "ventas" })
              }
            >
              Solicitar demo
            </ArrowBoxButton>
          </div>
        </div>

        {/* Columna derecha — acordeón */}
        <Accordion
          type="single"
          collapsible
          className="space-y-3"
          onValueChange={(value) => {
            if (value) {
              const index = Number(value.replace("item-", ""));
              track("faq_opened", { question: faqItems[index].question });
            }
          }}
        >
          {faqItems.map((item, index) => (
            <AccordionItem
              key={item.question}
              value={`item-${index}`}
              className="overflow-hidden rounded-2xl bg-primary px-5 text-primary-foreground sm:px-6"
            >
              <AccordionTrigger className="py-5 text-base">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pr-8 text-sm leading-relaxed text-primary-foreground/70">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}
