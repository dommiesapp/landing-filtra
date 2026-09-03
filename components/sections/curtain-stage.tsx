"use client";

import * as React from "react";

/**
 * Efecto "cortina": el footer queda fijo al fondo del viewport, detrás de todo,
 * y el contenido de la página se desliza hacia arriba por encima al hacer
 * scroll, revelándolo poco a poco (el footer no se mueve, sube la landing).
 *
 * Solo se activa en pantallas grandes y si el usuario no pidió menos
 * movimiento; en el resto, el footer va en flujo normal.
 */
export function CurtainStage({
  children,
  footer,
}: {
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  const footerRef = React.useRef<HTMLDivElement>(null);
  const [curtain, setCurtain] = React.useState(false);
  const [footerHeight, setFooterHeight] = React.useState(0);

  React.useEffect(() => {
    const bp = window.matchMedia("(min-width: 1024px)");
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCurtain(bp.matches && !rm.matches);
    sync();
    bp.addEventListener("change", sync);
    rm.addEventListener("change", sync);
    return () => {
      bp.removeEventListener("change", sync);
      rm.removeEventListener("change", sync);
    };
  }, []);

  React.useEffect(() => {
    const el = footerRef.current;
    if (!curtain || !el) return;
    const measure = () => setFooterHeight(el.offsetHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [curtain]);

  if (!curtain) {
    return (
      <>
        {children}
        {footer}
      </>
    );
  }

  return (
    <>
      <div
        className="relative z-10 min-h-screen bg-background"
        style={{ marginBottom: footerHeight }}
      >
        {children}
      </div>
      <div ref={footerRef} className="fixed inset-x-0 bottom-0 z-0">
        {footer}
      </div>
    </>
  );
}
