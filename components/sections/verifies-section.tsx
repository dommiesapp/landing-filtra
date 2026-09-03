import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/motion/reveal";
import { WhatsAppLink } from "@/components/cta/whatsapp-link";
import { WhatsAppIcon } from "@/components/media/whatsapp-icon";

const checks = [
  {
    title: "Presupuesto real",
    description:
      "Confirma que el lead puede pagar el precio real del inmueble, incluida la inicial o la garantía. Así, cada visita que agendas tiene posibilidad de convertirse en venta o alquiler.",
  },
  {
    title: "Capacidad de sustento",
    description:
      "Identifica si cuenta con planilla, recibos por honorarios o negocio propio que respalde el pago. Llegas a la visita sabiendo que el contrato puede firmarse.",
  },
  {
    title: "Urgencia y plazos",
    description:
      "Detecta si se muda este mes o solo está viendo opciones, y prioriza a quien tiene una fecha real de mudanza para que agendes primero con quien va a cerrar.",
  },
  {
    title: "Ajuste de zona y perfil",
    description:
      "Verifica que la zona, el tipo de inmueble y el perfil del lead calcen con lo que ofreces, y le propone la visita en el momento en que está listo para agendar.",
  },
];

export function VerifiesSection() {
  return (
    <Section>
      <Reveal>
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
          <p className="text-balance text-sm leading-relaxed text-muted-foreground sm:text-base">
            <span className="font-medium text-foreground">
              ¿Recibes menos de 50 consultas al mes?
            </span>{" "}
            Empieza gratis en nuestro grupo de WhatsApp para corredores del
            Perú: tips de calificación, plantillas y colegas que comparten
            cartera.
          </p>

          <WhatsAppLink
            source="comunidad"
            intent="comunidad"
            variant="fillOutline"
            icon={<WhatsAppIcon className="text-[#25D366]" />}
            className="rounded-full text-[#25D366]"
          >
            Unirme gratis
          </WhatsAppLink>
        </div>
      </Reveal>

      <SectionHeading
        className="mt-20 sm:mt-28"
        eyebrow="Qué verifica Filtra, la IA para agentes inmobiliarios"
        title="Las 4 verificaciones que convierten una consulta de WhatsApp en una visita con posibilidad real de cierre."
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {checks.map((check, index) => (
          <Reveal key={check.title} delay={index * 80}>
            <Card className="h-full">
              <CardContent className="p-6">
                <span className="text-sm font-semibold text-muted-foreground">
                  /0{index + 1}
                </span>

                <h3 className="mt-3 text-lg font-semibold">
                  {check.title}
                </h3>

                <p className="mt-2 text-muted-foreground">
                  {check.description}
                </p>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal delay={320}>
        <p className="mx-auto mt-10 max-w-2xl text-balance text-center text-sm leading-relaxed text-muted-foreground sm:text-base">
          Filtra es la IA para agentes inmobiliarios que convierte tus consultas
          de WhatsApp en visitas con clientes que sí pueden pagar. Tú te enfocas
          en cerrar y vender más.
        </p>
      </Reveal>
    </Section>
  );
}