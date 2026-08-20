import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Synthetic report received",
};

type SuccessPageProps = {
  searchParams: Promise<{
    code?: string;
    persisted?: string;
    branch?: string;
  }>;
};

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const params = await searchParams;
  const code = params.code || "DEMO-UNKNOWN";
  const persisted = params.persisted === "1";
  const errorBranch = params.branch === "vaccine_error_no_ae";

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
        Status: received
      </p>
      <h1 className="serif mt-2 text-4xl">Synthetic report accepted for demo review</h1>
      <p className="mt-4 text-lg leading-7 text-muted">
        Confirmation <span className="font-semibold text-ink">{code}</span>.
        {errorBranch
          ? " This walkthrough used the healthcare-provider vaccine-error branch with no adverse event."
          : " This walkthrough used the adverse-event branch."}
      </p>
      <div className="mt-6 rounded-xl border border-line bg-card p-5 text-sm leading-6 text-muted">
        {persisted ? (
          <p>
            A row was inserted in Neon with status <strong>received</strong>{" "}
            only. There is no investigator assignment and no CDC transmission
            in this demonstration.
          </p>
        ) : (
          <p>
            The payload passed validation, but <code>DATABASE_URL</code> is
            not configured in this environment, so nothing was persisted. Connect
            Neon and apply <code>sql/schema.sql</code> to store demo
            submissions.
          </p>
        )}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/report"
          className="rounded-md bg-teal px-4 py-2 text-sm font-semibold text-white"
        >
          File another synthetic report
        </Link>
        <Link
          href="/"
          className="rounded-md border border-line px-4 py-2 text-sm font-semibold"
        >
          Return home
        </Link>
      </div>
    </div>
  );
}
