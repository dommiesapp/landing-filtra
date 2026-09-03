"use client";

import * as Sentry from "@sentry/nextjs";
import NextError from "next/error";
import { useEffect } from "react";

/**
 * Boundary de último recurso: errores en el root layout / render de React que
 * Next.js atrapa antes que Sentry, así que hay que reportarlos a mano.
 */
export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="es-PE">
      <body>
        <NextError statusCode={0} />
      </body>
    </html>
  );
}
