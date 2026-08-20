import { Resend } from "resend";
import type { SubmissionPayload } from "./types";

export async function maybeSendReceipt(input: {
  payload: SubmissionPayload;
  confirmationCode: string;
  persisted: boolean;
}): Promise<"sent" | "skipped" | "failed"> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return "skipped";

  try {
    const resend = new Resend(apiKey);
    const appUrl = process.env.NEXT_PUBLIC_APP_URL?.trim() || "http://localhost:3000";
    await resend.emails.send({
      from: "CODEAMANI Labs Demo <onboarding@resend.dev>",
      to: input.payload.reporter.email,
      subject: `Demo confirmation ${input.confirmationCode}`,
      text: [
        "This is a synthetic capability-demo receipt from CODEAMANI LABS LLC.",
        "It is not an official VAERS acknowledgement.",
        `Confirmation: ${input.confirmationCode}`,
        `Persisted: ${input.persisted ? "yes (status received)" : "no (DATABASE_URL not configured)"}`,
        `Origin: ${appUrl}`,
        "Do not include real patient information in this system.",
      ].join("\n"),
    });
    return "sent";
  } catch (error) {
    console.error("Resend send failed", error);
    return "failed";
  }
}
