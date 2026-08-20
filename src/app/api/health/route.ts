import { getDatabaseUrl, pingDatabase } from "@/lib/db";
import { captureException } from "@/lib/observability";

export const dynamic = "force-dynamic";

export async function GET() {
  const configured = Boolean(getDatabaseUrl());
  let reachable = false;
  if (configured) {
    try {
      reachable = await pingDatabase();
    } catch (error) {
      captureException(error);
      reachable = false;
    }
  }

  return Response.json({
    ok: true,
    service: "vaers-reporting-capability",
    owner: "CODEAMANI LABS LLC",
    demo: true,
    affiliation: "not-cdc-not-fda-not-official-vaers",
    submissionStatus: "received",
    database: {
      configured,
      reachable,
    },
    sentry: Boolean(process.env.SENTRY_DSN?.trim()),
    resend: Boolean(process.env.RESEND_API_KEY?.trim()),
  });
}
