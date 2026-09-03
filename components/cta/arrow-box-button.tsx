"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { PixelArrow } from "@/components/media/pixel-arrow";

/**
 * Botón estilo "Hire Team": píldora con una caja cuadrada a la izquierda que
 * contiene una flecha pixelada; al pasar el cursor la flecha recorre esa caja
 * de izquierda a derecha en bucle. Sin relleno de botón (a diferencia de las
 * variantes `fill`/`fillOutline`); se usa en la primera sección.
 */
export function ArrowBoxButton({
  href,
  onClick,
  children,
  tone = "light",
  target,
  rel,
  className,
}: {
  href: string;
  onClick?: () => void;
  children: React.ReactNode;
  /** light = píldora blanca + caja oscura · dark = píldora oscura + caja blanca */
  tone?: "light" | "dark";
  target?: string;
  rel?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      target={target}
      rel={rel}
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-sm font-medium shadow-sm transition-all duration-200 hover:-translate-y-px hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        tone === "light"
          ? "border bg-background text-foreground"
          : "bg-primary text-primary-foreground",
        className,
      )}
    >
      <span
        className={cn(
          "flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-lg",
          tone === "light"
            ? "bg-primary text-primary-foreground"
            : "bg-background text-foreground",
        )}
      >
        <PixelArrow className="h-2.5 w-2.5 group-hover:animate-arrow-slide motion-reduce:animate-none" />
      </span>
      <span>{children}</span>
    </a>
  );
}
