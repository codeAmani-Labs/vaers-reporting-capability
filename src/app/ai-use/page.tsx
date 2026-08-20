import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Use Compliance",
  description:
    "AI Use Compliance disclosure for the CODEAMANI LABS LLC VAERS-style capability demonstration.",
};

const ITEMS = [
  {
    title: "AI may assist engineering",
    body: "Generative AI may be used to draft, review, or refactor code and copy for this demonstration. That assistance is an engineering aid, not an autonomous adjudicator of reports.",
  },
  {
    title: "Humans review",
    body: "A human owner reviews product behavior, accessibility, and any change that would be shown to a government evaluator. AI output is not accepted as a substitute for that review.",
  },
  {
    title: "No PHI in prompts",
    body: "Prompts must not include protected health information, real patient identifiers, real VAERS rows, or Social Security numbers. This demo is built on synthetic fields only.",
  },
  {
    title: "No training on submitted reports",
    body: "Demo submissions are not used to train foundation models. If Neon is connected, rows are stored with status received for workflow proof — not for model development.",
  },
  {
    title: "Synthetic demo data only",
    body: "Sample names such as Jordan Sample and Casey Placeholder are invented. Do not enter information about a real person. This page is not a CDC AI policy statement.",
  },
];

export default function AiUsePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
        Public disclosure
      </p>
      <h1 className="serif mt-2 text-4xl">AI Use Compliance</h1>
      <p className="mt-4 text-lg leading-7 text-muted">
        This page states how artificial intelligence is treated in the
        CODEAMANI LABS LLC capability demonstration. It does not claim that a
        production VAERS system on CDC Azure would use the same tools.
      </p>
      <ol className="mt-8 space-y-5">
        {ITEMS.map((item, index) => (
          <li key={item.title} className="rounded-xl border border-line bg-card p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-teal">
              {index + 1}
            </p>
            <h2 className="serif mt-1 text-2xl">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{item.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
