import * as Sentry from "@sentry/nextjs";

let initialized = false;

export function initSentry(): void {
  const dsn = process.env.SENTRY_DSN?.trim();
  if (!dsn || initialized) return;
  Sentry.init({
    dsn,
    tracesSampleRate: 0,
    enabled: true,
  });
  initialized = true;
}

export function captureException(error: unknown): void {
  initSentry();
  if (process.env.SENTRY_DSN?.trim()) {
    Sentry.captureException(error);
  }
  console.error(error);
}
