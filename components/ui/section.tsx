import * as React from "react";

import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  /** Envuelve el contenido en un Container centrado (default: true). */
  contained?: boolean;
}

/** <section> con ritmo vertical por defecto del stack. */
const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, children, contained = true, ...props }, ref) => (
    <section
      ref={ref}
      className={cn("py-16 sm:py-24", className)}
      {...props}
    >
      {contained ? <Container>{children}</Container> : children}
    </section>
  ),
);
Section.displayName = "Section";

export { Section };
