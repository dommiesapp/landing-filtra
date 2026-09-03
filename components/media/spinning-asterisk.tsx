import { cn } from "@/lib/utils";

/**
 * Asterisco de 12 puntas que gira lentamente. Decorativo (aria-hidden).
 * Con prefers-reduced-motion se detiene.
 */
export function SpinningAsterisk({
  className,
  reverse = false,
}: {
  className?: string;
  reverse?: boolean;
}) {
  const spokes = Array.from({ length: 12 });
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={cn(
        "animate-spin [animation-duration:9s] motion-reduce:animate-none",
        reverse && "[animation-direction:reverse]",
        className,
      )}
    >
      {spokes.map((_, i) => (
        <rect
          key={i}
          x="46"
          y="6"
          width="8"
          height="34"
          rx="4"
          fill="currentColor"
          transform={`rotate(${(i * 360) / spokes.length} 50 50)`}
        />
      ))}
    </svg>
  );
}
