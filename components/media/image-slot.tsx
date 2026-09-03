import Image from "next/image";
import { ImageIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Slot de imagen de portada. Con `src` renderiza la imagen (next/image, cover);
 * sin `src` muestra un placeholder neutro que marca el espacio reservado.
 * Las rutas se configuran en config/images.ts (o frontmatter `cover` del blog).
 */
export function ImageSlot({
  src,
  alt,
  label = "Imagen de portada",
  className,
  sizes = "100vw",
  priority = false,
  bordered = true,
}: {
  src?: string | null;
  alt: string;
  label?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  bordered?: boolean;
}) {
  if (src) {
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-muted text-muted-foreground",
        bordered && "rounded-lg border border-dashed",
        className,
      )}
    >
      <div className="flex flex-col items-center gap-2 p-6 text-center">
        <ImageIcon className="h-6 w-6" />
        <p className="max-w-[220px] text-xs leading-relaxed">{label}</p>
      </div>
    </div>
  );
}
