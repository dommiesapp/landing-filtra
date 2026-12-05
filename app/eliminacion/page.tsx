import type { Metadata } from "next";

import { Email, H2, LegalPage, Ol, P } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Eliminación de datos",
  description: "Cómo pedir la eliminación de los datos personales tratados a través de Filtra (Dommies S.A.C.).",
  alternates: { canonical: "/eliminacion" },
};

export default function EliminacionPage() {
  return (
    <LegalPage current="/eliminacion" title="Eliminación de datos">
      <P>
        Esta página explica cómo pedir la eliminación de datos personales tratados a través de Filtra, nombre comercial de
        Dommies S.A.C.
      </P>

      <H2>Cómo enviar tu solicitud</H2>
      <P>
        Escribe a <Email subject="Solicitud de eliminación de datos" /> con el asunto &quot;Solicitud de eliminación de
        datos&quot;. Indica, si es posible:
      </P>
      <Ol>
        <li>Tu nombre.</li>
        <li>El número de teléfono de WhatsApp o el correo asociado a los datos.</li>
        <li>
          Si eres agente que usa Filtra o contacto de un agente, y el nombre del agente o de su empresa.
        </li>
        <li>Qué datos quieres eliminar.</li>
      </Ol>
      <P>
        No envíes contraseñas, códigos de verificación ni tokens de acceso. Si necesitamos más información para verificar
        tu identidad, te indicaremos cómo enviarla de forma segura.
      </P>

      <H2>Qué pasa después</H2>
      <P>
        Verificaremos tu identidad. Si eres contacto de un agente, coordinaremos tu solicitud con el agente, porque él es el
        responsable de tus datos. Una vez verificada, eliminaremos o anonimizaremos los datos que correspondan y te
        responderemos dentro de 20 días hábiles. Podemos conservar los datos que la ley o un contrato nos obliguen a
        mantener, o que sean necesarios para prevenir fraude y resolver reclamos. Las copias de respaldo se eliminan en sus
        ciclos normales.
      </P>

      <H2>Alcance</H2>
      <P>
        La eliminación en Filtra no borra datos que Meta, el agente u otro tercero conserve por su cuenta, ni cancela por
        sí sola un contrato o plan. Te confirmaremos cuando la solicitud esté atendida o te explicaremos cualquier
        limitación.
      </P>
    </LegalPage>
  );
}
