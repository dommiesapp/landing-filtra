import type { Metadata } from "next";

import { A, Email, H2, LegalPage, Ol, P, Strong } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Cómo Filtra (Dommies S.A.C.) trata los datos personales de los agentes inmobiliarios y de las personas que les escriben por WhatsApp.",
  alternates: { canonical: "/privacidad" },
};

export default function PrivacidadPage() {
  return (
    <LegalPage current="/privacidad" title="Política de privacidad">
      <H2>1. Quiénes somos y nuestro rol</H2>
      <P>
        Filtra es el nombre comercial con el que Dommies S.A.C. ofrece este servicio, con RUC 20615933482, con sede en
        Lima, Perú (&quot;Filtra&quot;, &quot;nosotros&quot;). Filtra ayuda a agentes inmobiliarios a responder consultas
        por WhatsApp con un asistente de inteligencia artificial, ordenar sus contactos y dar seguimiento.
      </P>
      <P>
        Tenemos dos roles. Respecto de los datos de los agentes que contratan Filtra, somos responsables del tratamiento.
        Respecto de los datos de las personas que escriben a un agente por WhatsApp (los &quot;contactos&quot;), el agente
        es el responsable y Filtra los trata por cuenta de él y siguiendo sus instrucciones.
      </P>
      <P>
        <Strong>Normas que aplicamos.</Strong> Tratamos los datos personales conforme a la Ley N° 29733, Ley de Protección
        de Datos Personales, y a su Reglamento, aprobado por el Decreto Supremo N° 016-2024-JUS, vigente desde marzo de
        2025, que reemplazó al reglamento de 2013. En cuanto al uso de inteligencia artificial, aplicamos la Ley N° 31814,
        Ley que promueve el uso de la inteligencia artificial en favor del desarrollo económico y social del país, y su
        Reglamento, aprobado por el Decreto Supremo N° 115-2025-PCM, que contempla principios como la transparencia y la
        supervisión humana. La autoridad en materia de datos personales es la Autoridad Nacional de Protección de Datos
        Personales, del Ministerio de Justicia y Derechos Humanos.
      </P>

      <H2>2. Qué datos tratamos</H2>
      <Ol>
        <li>
          <Strong>Agentes:</Strong> nombre, correo, teléfono, datos de su empresa, el catálogo de inmuebles que cargan,
          datos de facturación y los datos de conexión de su número de WhatsApp. Al conectar su número por el flujo
          oficial de Meta, recibimos identificadores de su cuenta de WhatsApp Business y credenciales técnicas de acceso,
          que guardamos de forma cifrada.
        </li>
        <li>
          <Strong>Contactos:</Strong> número de teléfono, nombre de perfil de WhatsApp, el contenido de sus mensajes
          (texto, audios, imágenes y documentos que envíen), lo que cuenten sobre su búsqueda (operación, presupuesto,
          zona, tipo de inmueble, plazo e ingresos aproximados) y los datos para coordinar visitas. Cuando se solicitan,
          y con su consentimiento, también el DNI y documentos que sustenten sus ingresos, para validar una visita o una
          evaluación de solvencia.
        </li>
        <li>
          <Strong>Datos técnicos:</Strong> dirección IP, tipo de dispositivo y navegador, y registros de uso de la
          plataforma.
        </li>
      </Ol>
      <P>No pedimos contraseñas ni datos de tarjetas por WhatsApp.</P>

      <H2>3. Para qué los usamos</H2>
      <Ol>
        <li>Responder consultas por WhatsApp con la información real de los inmuebles del agente.</li>
        <li>Entender lo que busca el contacto y proponerle inmuebles del catálogo del agente que se ajusten a él.</li>
        <li>Agendar visitas y enviar ubicación e indicaciones.</li>
        <li>Informar los requisitos de alquiler o de compra de cada inmueble.</li>
        <li>
          Guardar los criterios de búsqueda para volver a contactar al contacto cuando entre un inmueble que calce,
          respetando siempre su decisión de no recibir más mensajes.
        </li>
        <li>Entregar al agente resúmenes e información sobre sus conversaciones.</li>
        <li>Operar, asegurar y mejorar el servicio, facturar y cumplir la ley.</li>
      </Ol>
      <P>
        <Strong>Uso de inteligencia artificial.</Strong> Las conversaciones las atiende un asistente de inteligencia
        artificial en nombre del agente. El agente puede leerlas y tomar el control de cualquier conversación en cualquier
        momento. El asistente no aprueba ni rechaza créditos, contratos ni solvencias: esas decisiones las toman personas.
        Por eso no tomamos decisiones con efectos jurídicos sobre ti basadas únicamente en tratamiento automatizado. Al
        inicio de cada conversación te informamos que hablas con un asistente de inteligencia artificial.
      </P>

      <H2>4. Base legal y consentimiento</H2>
      <P>
        Tratamos los datos de los agentes para ejecutar el contrato de servicio. Tratamos los datos de los contactos por
        cuenta del agente y, para el DNI, los documentos de ingresos y los mensajes de seguimiento, sobre la base del
        consentimiento del contacto. El contacto puede retirar su consentimiento en cualquier momento, por ejemplo
        escribiendo que no desea recibir más mensajes, y lo respetamos de inmediato. También tratamos datos para la
        seguridad de la plataforma y para cumplir obligaciones legales.
      </P>

      <H2>5. Con quién compartimos los datos</H2>
      <Ol>
        <li>
          <Strong>Con el agente inmobiliario</Strong> responsable de la conversación.
        </li>
        <li>
          <Strong>Con Meta y WhatsApp,</Strong> para enviar y recibir los mensajes. Meta trata los datos según sus
          propias políticas.
        </li>
        <li>
          <Strong>Con proveedores</Strong> de infraestructura, almacenamiento, procesamiento de mensajes y modelos de
          inteligencia artificial (Vercel, Anthropic, Google Cloud y otros proveedores de infraestructura, almacenamiento
          y de inteligencia artificial), bajo obligaciones de confidencialidad y seguridad.
        </li>
        <li>
          <Strong>Con autoridades,</Strong> cuando la ley lo exija, y en una eventual reorganización de la empresa.
        </li>
      </Ol>

      <H2>6. Transferencias internacionales</H2>
      <P>
        Algunos proveedores pueden procesar datos fuera del Perú. En esos casos exigimos medidas contractuales y técnicas
        para proteger los datos, conforme a la ley aplicable.
      </P>

      <H2>7. Cuánto tiempo los conservamos</H2>
      <P>
        Conservamos las conversaciones y los datos de los contactos por 24 meses, contados desde la última interacción o
        desde el cierre de la cuenta del agente. El DNI y los documentos de ingresos se conservan solo mientras sean
        necesarios para la validación y luego se eliminan o anonimizan. Los datos de facturación se conservan por el plazo
        que exigen las normas tributarias. Si una eliminación inmediata no es posible, aislamos los datos hasta poder
        eliminarlos.
      </P>

      <H2>8. Seguridad</H2>
      <P>
        Aplicamos medidas técnicas y organizativas razonables, como cifrado en tránsito, almacenamiento cifrado de
        credenciales, control de acceso por roles y registros de actividad. Ningún sistema es completamente seguro, por lo
        que no podemos garantizar una protección absoluta.
      </P>

      <H2>9. Tus derechos</H2>
      <P>
        Según la Ley N° 29733 y su Reglamento (Decreto Supremo N° 016-2024-JUS), tienes derecho a ser informado sobre el
        tratamiento de tus datos y a pedir acceso, rectificación, cancelación u oposición, así como a no ser objeto de
        decisiones con efectos jurídicos basadas únicamente en tratamiento automatizado, además de los otros derechos que
        reconozca la ley. Escríbenos a <Email />. Si eres contacto de un agente, también podemos remitir tu solicitud al
        agente que es responsable de tus datos. Si no estás conforme con la respuesta, puedes reclamar ante la Autoridad
        Nacional de Protección de Datos Personales.
      </P>
      <P>
        Para pedir la eliminación de tus datos, sigue las instrucciones de nuestra{" "}
        <A href="/eliminacion">página de eliminación de datos</A>.
      </P>

      <H2>10. Menores de edad</H2>
      <P>
        Filtra no está dirigido a menores de 18 años y no recopilamos a sabiendas sus datos. Si crees que un menor nos
        envió datos, escríbenos y los eliminaremos.
      </P>

      <H2>11. Cambios a esta política</H2>
      <P>
        Podemos actualizar esta política. Cuando haya cambios importantes los avisaremos en nuestro sitio o por correo, y
        actualizaremos la fecha de última actualización.
      </P>

      <H2>12. Contacto</H2>
      <P>
        Dommies S.A.C., RUC 20615933482, Lima, Perú. Correo: <Email />.
      </P>
    </LegalPage>
  );
}
