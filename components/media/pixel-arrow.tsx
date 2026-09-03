/**
 * Flecha pixelada (doble chevron ») hecha de cuadraditos — usa currentColor.
 * Pensada para ir dentro de una caja pequeña con overflow-hidden.
 */
export function PixelArrow({ className }: { className?: string }) {
  // Coordenadas (col,fila) de cada píxel de un "»" en una grilla 7×5.
  const px = [
    [0, 0], [4, 0],
    [1, 1], [5, 1],
    [2, 2], [6, 2],
    [1, 3], [5, 3],
    [0, 4], [4, 4],
  ];
  return (
    <svg
      viewBox="0 0 7 5"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      {px.map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="1" height="1" />
      ))}
    </svg>
  );
}
