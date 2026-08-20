export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-is-this",
    question: "What is this website?",
    answer:
      "This is a public capability demonstration by CODEAMANI LABS LLC. It shows a modernized adverse-event reporting experience with guided branching, validation, tooltips, and a reactive FAQ. It is not the official VAERS system and is not a CDC or FDA product.",
  },
  {
    id: "official",
    question: "Can I use this to file a real VAERS report?",
    answer:
      "No. Do not enter real patient information here. Official vaccine adverse event reporting remains on the government VAERS channels. This site accepts synthetic demo data only so reviewers can walk the workflow.",
  },
  {
    id: "branches",
    question: "Why are there different paths for the public and healthcare providers?",
    answer:
      "The demonstration follows the solicitation’s guided-reporting requirement. Members of the public report a suspected adverse event. Healthcare providers can report an adverse event or a vaccine administration error with no adverse event — a branch called out in the performance work statement.",
  },
  {
    id: "vaccine-error",
    question: "What is a vaccine error report with no adverse event?",
    answer:
      "In this demo, a clinician can document a process error (wrong dose, wrong product, expired vial, and similar) even when the patient did not experience an adverse reaction. The form hides symptom fields and asks how the error was discovered instead.",
  },
  {
    id: "data",
    question: "What happens to the information I type?",
    answer:
      "Only synthetic fields are accepted. If Neon is connected, the demo stores the payload with status “received” and does not advance it through any production case-management workflow. If the database is not configured, the form still validates and returns a local confirmation that was not persisted.",
  },
  {
    id: "emergency",
    question: "What should I do in a medical emergency?",
    answer:
      "This site cannot provide medical advice or emergency care. If someone is in immediate danger, use local emergency services. This demonstration is for workflow review only.",
  },
  {
    id: "ai",
    question: "Does AI read or train on these reports?",
    answer:
      "No. See the AI Use page. AI may assist engineering of this demo. Humans review the product. Prompts must not include PHI. Submitted demo reports are not used to train models.",
  },
  {
    id: "azure",
    question: "Is this running on CDC Azure?",
    answer:
      "No. This commercial-stack preview uses Next.js on Vercel, Neon Postgres, optional Sentry and Resend, and one Cloudflare Worker. A contract delivery would be designed for CDC Microsoft Azure. This demo does not claim Azure ATO, FISMA, or HIPAA certification.",
  },
];
