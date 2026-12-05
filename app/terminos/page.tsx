import type { Metadata } from "next";

import { A, Email, H2, LegalPage, Ol, P } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description:
    "Las condiciones de uso de Filtra, el asistente de inteligencia artificial por WhatsApp para agentes inmobiliarios de Dommies S.A.C.",
  alternates: { canonical: "/terminos" },
};

export default function TerminosPage() {
  return (
    <LegalPage current="/terminos" title="Términos y condiciones">
      <H2>1. Quiénes somos y qué aceptas</H2>
      <P>
        Estos términos regulan el uso de Filtra, nombre comercial de Dommies S.A.C., con RUC 20615933482 y sede en Lima,
        Perú (&quot;Filtra&quot;, &quot;nosotros&quot;). Al crear una cuenta o usar el servicio, tú (&quot;el
        agente&quot;, por ti o en nombre de tu empresa) aceptas estos términos y nuestra{" "}
        <A href="/privacidad">política de privacidad</A>. Si no estás de acuerdo, no uses el servicio.
      </P>

      <H2>2. Qué es Filtra</H2>
      <P>
        Filtra es una herramienta para agentes inmobiliarios que incluye un asistente de inteligencia artificial para
        responder consultas por WhatsApp, un registro de contactos con sus criterios de búsqueda, agenda de visitas y
        resúmenes de conversaciones. Filtra es una herramienta de apoyo: no es una inmobiliaria, no intermedia en
        operaciones y no es parte de los contratos que tú celebres con tus clientes.
      </P>

      <H2>3. Tu cuenta</H2>
      <P>
        Debes dar datos verdaderos y mantenerlos al día, y cuidar tus credenciales. Eres responsable de lo que ocurra desde
        tu cuenta. Avísanos de inmediato si sospechas un acceso no autorizado.
      </P>

      <H2>4. Conexión de WhatsApp</H2>
      <Ol>
        <li>
          Conectas tu número mediante el flujo oficial de Meta. Debes ser titular o estar autorizado para usar ese número y
          esa cuenta.
        </li>
        <li>
          Debes cumplir los términos y políticas de WhatsApp Business y de Meta. Meta puede limitar, suspender o bloquear
          números por sus propias reglas, y no controlamos esas decisiones.
        </li>
        <li>
          Los mensajes enviados por WhatsApp pueden tener costos que cobra Meta según su tarifa vigente. Eres responsable
          de mantener un método de pago válido en tu cuenta de mensajería.
        </li>
        <li>
          Eres responsable de contar con el consentimiento de las personas a quienes se les escribe, en especial para
          mensajes de seguimiento o reactivación, y de respetar su decisión de no recibir más mensajes.
        </li>
      </Ol>

      <H2>5. Uso de la inteligencia artificial</H2>
      <Ol>
        <li>
          El asistente puede cometer errores. Tú supervisas su trabajo, puedes revisar las conversaciones y tomar el
          control de cualquiera en cualquier momento.
        </li>
        <li>
          El asistente se basa en la información que cargas sobre tus inmuebles. Eres responsable de que precios,
          condiciones, requisitos y disponibilidad sean exactos y estén actualizados.
        </li>
        <li>
          El asistente brinda información general. No aprueba ni rechaza créditos, contratos ni solvencias, no promete
          montos de subsidios ni reemplaza la asesoría legal, financiera o bancaria. Esas decisiones las tomas tú, el banco
          o la entidad competente.
        </li>
        <li>
          Puedes configurar el tono y los límites de insistencia del asistente. Eres responsable de que su uso sea honesto,
          respetuoso y cumpla la ley.
        </li>
      </Ol>

      <H2>6. Uso permitido y prohibiciones</H2>
      <P>
        No puedes usar Filtra para actividades ilegales, para engañar a las personas ofreciendo inmuebles que no existen o
        no están disponibles, para discriminar, para enviar mensajes masivos no solicitados, para acosar, para eludir
        medidas de seguridad ni para vulnerar derechos de terceros. Podemos suspender cuentas que incumplan esta cláusula.
      </P>

      <H2>7. Datos de tus contactos</H2>
      <P>
        Eres el responsable de los datos personales de las personas que te escriben, y Filtra los trata por tu cuenta, como
        se explica en la política de privacidad. Debes informar a tus contactos sobre el uso de un asistente de
        inteligencia artificial y obtener los consentimientos que la ley exija, en especial antes de pedir DNI o
        documentos de ingresos.
      </P>

      <H2>8. Planes y pagos</H2>
      <P>
        El precio, la moneda, el ciclo de facturación y lo que incluye cada plan se informan al contratar. Podemos cambiar
        los precios avisándote con 30 días de anticipación. Puedes cancelar para evitar renovaciones futuras; salvo lo que
        se indique al contratar o lo que la ley exija, los pagos ya realizados no son reembolsables.
      </P>

      <H2>9. Propiedad intelectual</H2>
      <P>
        Filtra, su marca, software y diseño son de Dommies S.A.C. o de sus licenciantes. Te damos una licencia limitada, no
        exclusiva e intransferible para usar el servicio mientras tengas cuenta activa. Los datos y contenidos que cargas
        siguen siendo tuyos, y nos autorizas a usarlos solo para prestarte el servicio.
      </P>

      <H2>10. Disponibilidad y cambios</H2>
      <P>
        Hacemos esfuerzos razonables por mantener el servicio disponible, pero puede haber interrupciones, mantenimientos o
        fallas de terceros, incluidos Meta y nuestros proveedores. Podemos mejorar, cambiar o discontinuar funciones,
        avisando cuando el cambio sea importante.
      </P>

      <H2>11. Suspensión y terminación</H2>
      <P>
        Puedes cancelar tu cuenta cuando quieras. Podemos suspender o terminar tu acceso si incumples estos términos, si
        Meta restringe tu cuenta o si la ley lo exige. Al terminar, trataremos tus datos según la política de privacidad.
      </P>

      <H2>12. Limitación de responsabilidad</H2>
      <P>
        En la medida que la ley lo permita, el servicio se ofrece &quot;tal cual&quot; y Filtra no responde por pérdidas
        indirectas ni por lucro cesante, ni por decisiones de negocio que tomes con apoyo del asistente, ni por bloqueos o
        cambios de Meta. Nuestra responsabilidad total frente a ti se limita a lo que hayas pagado por el servicio en los
        12 meses previos al reclamo. Nada de esto limita responsabilidades que la ley no permita limitar.
      </P>

      <H2>13. Cambios a estos términos</H2>
      <P>
        Podemos actualizar estos términos. Si el cambio es importante te lo avisaremos antes de que entre en vigor, y el
        uso continuado del servicio implica que lo aceptas.
      </P>

      <H2>14. Ley aplicable y contacto</H2>
      <P>
        Estos términos se rigen por las leyes del Perú, en especial la Ley N° 29733 de Protección de Datos Personales y su
        Reglamento, y la Ley N° 31814, que promueve el uso de la inteligencia artificial, y su Reglamento, y las
        controversias se someterán a los tribunales de Lima o al mecanismo que se acuerde por escrito. Para consultas
        escribe a <Email />.
      </P>
    </LegalPage>
  );
}
