import { ImageResponse } from "next/og";

export const alt =
  "Filtra — Califica tus leads inmobiliarios por WhatsApp | Perú";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** OG image generada en build (satori). Paleta neutra del stack. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          backgroundColor: "#ffffff",
          color: "#0a0a0a",
          fontFamily: "sans-serif",
        }}
      >
        <span style={{ fontSize: 56, fontWeight: 700 }}>filtra</span>
        <span style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1, maxWidth: 900 }}>
          Deja de perder horas con curiosos. Atiende solo a quien sí puede
          pagar.
        </span>
        <span style={{ fontSize: 30, color: "#737373" }}>
          Califica tus leads inmobiliarios por WhatsApp · Perú
        </span>
      </div>
    ),
    size,
  );
}
