import type { Metadata } from "next";
import { ReportWizard } from "@/components/ReportWizard";

export const metadata: Metadata = {
  title: "Guided synthetic report",
  description:
    "Guided VAERS-style reporting workflow with public and healthcare-provider branches. Synthetic data only.",
};

export default function ReportPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
        Guided workflow
      </p>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
        Complete the steps with fictional people and products. The form will
        not accept this as official VAERS intake.
      </p>
      <div className="mt-6">
        <ReportWizard />
      </div>
    </div>
  );
}
