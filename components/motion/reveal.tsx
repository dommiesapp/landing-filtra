"use client";

import * as React from "react";
import { motion } from "motion/react";

/**
 * Fade-up sutil al entrar al viewport. Respeta prefers-reduced-motion
 * (Motion desactiva la animación automáticamente vía useReducedMotion en el
 * navegador; aquí además el estado final es siempre visible).
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: keyof typeof motion;
}) {
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: delay / 1000, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
