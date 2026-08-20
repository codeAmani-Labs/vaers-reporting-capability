import { randomUUID } from "node:crypto";
import { after } from "next/server";
import { getDatabaseUrl, insertSubmission } from "@/lib/db";
import { maybeSendReceipt } from "@/lib/notify";
import { captureException } from "@/lib/observability";
import { parseSubmissionPayload, validateAll } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "Send a JSON body with the synthetic report fields." },
      { status: 400 },
    );
  }

  const payload = parseSubmissionPayload(body);
  if (!payload) {
    return Response.json(
      { ok: false, error: "The report payload is missing required sections." },
      { status: 400 },
    );
  }

  const errors = validateAll(payload);
  if (Object.keys(errors).length > 0) {
    return Response.json(
      { ok: false, error: "Validation failed.", errors },
      { status: 422 },
    );
  }

  const confirmationCode = `DEMO-${randomUUID().slice(0, 8).toUpperCase()}`;
  let persisted = false;

  if (getDatabaseUrl()) {
    try {
      await insertSubmission({ confirmationCode, payload });
      persisted = true;
    } catch (error) {
      captureException(error);
      return Response.json(
        {
          ok: false,
          error:
            "The demo database is configured but the insert failed. Apply sql/schema.sql on Neon and retry.",
        },
        { status: 503 },
      );
    }
  }

  after(async () => {
    try {
      await maybeSendReceipt({ payload, confirmationCode, persisted });
    } catch (error) {
      captureException(error);
    }
  });

  return Response.json({
    ok: true,
    demo: true,
    confirmationCode,
    status: "received",
    persisted,
    message: persisted
      ? "Synthetic report stored with status received."
      : "Validated locally. DATABASE_URL is not configured, so nothing was persisted.",
  });
}
