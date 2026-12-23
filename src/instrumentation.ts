import * as Sentry from "@sentry/nextjs";

import { scrubSentryEvent } from "@/lib/sentry";

export async function register(): Promise<void> {
  const dsn = process.env.SENTRY_DSN?.trim() || process.env.NEXT_PUBLIC_SENTRY_DSN?.trim();

  if (!dsn) {
    return;
  }

  const runtime = process.env.NEXT_RUNTIME;

  if (runtime === "nodejs" || runtime === "edge") {
    Sentry.init({
      dsn,
      enabled: true,
      environment: process.env.VERCEL_ENV ?? process.env.NODE_ENV,
      tracesSampleRate: process.env.NODE_ENV === "production" ? 0.1 : 0,
      beforeSend(event) {
        return scrubSentryEvent(event);
      },
    });
  }
}

export const onRequestError = Sentry.captureRequestError;
