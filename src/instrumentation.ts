export async function register() {
  const dsn = process.env.SENTRY_DSN?.trim();
  if (!dsn) return;
  const { initSentry } = await import("@/lib/observability");
  initSentry();
}
