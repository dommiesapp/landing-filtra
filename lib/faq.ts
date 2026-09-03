import { site } from "@/config/site";

/** Preguntas frecuentes: las usa el accordion de la home y el JSON-LD FAQPage */
export const faqItems = [
  {
    question: "¿Los clientes se dan cuenta de que hablan con una IA?",
    answer:
      "Filtra conversa con tu tono y con información real de tus inmuebles, de modo que la experiencia es la de escribirle a tu equipo. Cuando el lead califica o pide hablar con una persona, pasa contigo de inmediato.",
  },
  {
    question: "¿Filtra consigue leads nuevos?",
    answer:
      "No. Filtra aprovecha mejor las consultas que ya recibes: las responde al instante, las califica y mantiene activas las que valen la pena.",
  },
  {
    question: "¿Funciona con mi número actual de WhatsApp?",
    answer:
      "Sí. Trabajamos sobre la API oficial de WhatsApp Business (Meta), la instalación toma 1 hora y tú sigues viendo todas las conversaciones desde tu celular, como siempre.",
  },
  {
    question: "¿Cómo conoce la información de mis inmuebles?",
    answer:
      "En la instalación cargamos cada propiedad con su precio, requisitos y zona. Puedes actualizarlos cuando quieras desde tu CRM.",
  },
  {
    question: "¿Cómo verifica que alguien realmente puede pagar?",
    answer:
      "Cruza el presupuesto declarado contra el precio real del inmueble (incluida garantía o inicial), pregunta por el tipo de sustento (planilla, recibos por honorarios, negocio propio), mide la urgencia y valida la zona. Con eso arma un puntaje con razones. La decisión final siempre es del corredor.",
  },
  {
    question: "¿Puedo revisar las conversaciones?",
    answer:
      "Sí. En tu CRM ves el historial completo, el puntaje y el próximo paso de cada lead, incluidos los descartados.",
  },
  {
    question: "¿Y si descarta a un cliente que sí era bueno?",
    answer:
      "Nada se elimina. Los leads descartados quedan guardados con su conversación completa y el motivo del descarte, y puedes retomarlos con un toque. Además, con tu feedback 👍/👎 sobre cada veredicto, Filtra ajusta el criterio a tu cartera.",
  },
  {
    question: "¿Cuánto cuesta y hay permanencia?",
    answer: `El Plan Agente cuesta S/ ${site.agentePrice}/mes y el Plan Cartera S/ ${site.carteraPrice}/mes; equipos y carteras más grandes van con un plan a medida. Pago mensual, sin permanencia: cancelas cuando quieras, y arrancas con ${site.trialDays} días de prueba gratis. Pagas por Yape, Plin o transferencia.`,
  },
  {
    question: "¿De dónde pueden venir los leads?",
    answer:
      "De donde ya te escriben hoy: Urbania, Adondevivir, Facebook Marketplace, Instagram, referidos o tu web propia. Si el lead llega a tu WhatsApp, Filtra lo atiende y lo califica.",
  },
] as const;
