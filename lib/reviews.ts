export type Review = {
  name: string;
  role: string;
  quote: string;
  /** Foto del/la agente (ruta en /public/images) */
  image: string;
};

/**
 * Reseñas temporales/ilustrativas mientras llegan las primeras reales
 * (decisión explícita del dueño del sitio). No se atribuyen a una
 * inmobiliaria real específica para no insinuar un endoso de marca que no
 * existe. Reemplaza cada entrada por una reseña real en cuanto la tengas.
 */
export const reviews: Review[] = [
  {
    name: "Daniela Aguilar",
    role: "Corredor independiente, Lima",
    quote:
      "Antes contestaba lo mismo 40 veces al día. Ahora Filtra separa al que sí puede pagar del que solo está mirando, y yo solo agendo visitas.",
    image: "/images/agente-inmobiliaria1.jpg",
  },
  {
    name: "Marco R.",
    role: "Agente inmobiliaria, Surco",
    quote:
      "Lo instalé en una tarde. En la primera semana descarté tres leads que antes me hubieran hecho perder toda una visita.",
    image: "/images/agente-inmobiliaria2.jpg",

  },
  {
    name: "Fernanda Salazar",
    role: "Corredora de propiedades, Callao",
    quote:
      "Lo que más valoro es que queda todo guardado: si un lead descartado en realidad sí calificaba, lo retomo con un toque.",
    image: "/images/agente-inmobiliaria3.jpg",

  },
];
