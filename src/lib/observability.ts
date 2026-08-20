export async function initSentry(): Promise<void> {
  // Optional: when SENTRY_DSN is set on an authenticated Vercel project,
  // the owner can add @sentry/nextjs. This first cut does not bundle it
  // because anonymous CLI prebuilds fail on Sentry/OpenTelemetry file maps.
  if (process.env.SENTRY_DSN?.trim()) {
    console.info("SENTRY_DSN is set; install @sentry/nextjs on the linked Vercel project to enable reporting.");
  }
}

export function captureException(error: unknown): void {
  console.error(error);
}
