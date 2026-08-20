import { neon } from "@neondatabase/serverless";
import type { SubmissionPayload } from "./types";

export function getDatabaseUrl(): string | undefined {
  const value = process.env.DATABASE_URL?.trim();
  return value ? value : undefined;
}

export async function pingDatabase(): Promise<boolean> {
  const url = getDatabaseUrl();
  if (!url) return false;
  const sql = neon(url);
  const rows = await sql`SELECT 1 AS ok`;
  return rows.length === 1;
}

export async function insertSubmission(input: {
  confirmationCode: string;
  payload: SubmissionPayload;
}): Promise<string> {
  const url = getDatabaseUrl();
  if (!url) {
    throw new Error("DATABASE_URL is not configured");
  }
  const sql = neon(url);
  const rows = await sql`
    INSERT INTO submissions (
      confirmation_code,
      reporter_type,
      report_kind,
      payload,
      status
    )
    VALUES (
      ${input.confirmationCode},
      ${input.payload.reporterType},
      ${input.payload.reportKind},
      ${JSON.stringify(input.payload)},
      'received'
    )
    RETURNING confirmation_code
  `;
  return String(rows[0]?.confirmation_code ?? input.confirmationCode);
}
