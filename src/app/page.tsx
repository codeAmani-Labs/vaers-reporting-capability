import Link from "next/link";
import { InfoPopup } from "@/components/InfoPopup";

export default function HomePage() {
  return (
    <div>
      <section className="border-b border-line bg-[linear-gradient(180deg,#fffdf8_0%,#f4efe4_100%)]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.2fr_0.8fr] md:py-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">
              Solicitation 75D301-26-Q-00146 · Tab 2-2 prototype
            </p>
            <h1 className="serif mt-3 text-4xl leading-tight text-ink md:text-5xl">
              A clearer path from “something happened” to a complete report.
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-7 text-muted">
              This public demonstration shows how CODEAMANI LABS LLC would
              approach a modernized VAERS-style experience: redesigned landing
              and navigation, guided branching, inline validation, tooltips,
              informational popups, and a keyboard-accessible FAQ.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/report"
                className="rounded-md bg-teal px-5 py-3 text-sm font-semibold text-white hover:bg-teal-ink"
              >
                Start a synthetic report
              </Link>
              <Link
                href="/about"
                className="rounded-md border border-line bg-white px-5 py-3 text-sm font-semibold text-ink"
              >
                Demo stack vs CDC Azure
              </Link>
            </div>
          </div>
          <aside className="rounded-2xl border border-line bg-card p-5 shadow-sm">
            <h2 className="serif text-2xl">What this is not</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted">
              <li>Not official VAERS and not affiliated with CDC or FDA</li>
              <li>Not a production system and not past performance</li>
              <li>Not an Azure ATO, FISMA, or HIPAA certification claim</li>
              <li>Not a place for real patient names, SSNs, or PHI</li>
            </ul>
            <div className="mt-4">
              <InfoPopup
                title="Why a commercial-stack prototype"
                triggerLabel="Why isn’t this on CDC Azure?"
              >
                <p>
                  The real contract deploys inside CDC Microsoft Azure. This
                  repository proves UX and workflow on Labs’ commercial stack
                  (Vercel, Neon, Sentry, Resend, one Cloudflare Worker) so
                  reviewers have an accessible electronic prototype link.
                </p>
                <p>
                  Connecting hosting is an owner step. This first cut is
                  intentionally thin and must not be promoted to production.
                </p>
              </InfoPopup>
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="serif text-3xl">Choose a pathway</h2>
        <p className="mt-2 max-w-3xl text-muted">
          Branching starts on the first step. Healthcare providers can submit
          the PWS vaccine-error report even when no adverse event occurred.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-line bg-card p-6">
            <h3 className="serif text-2xl">Public / consumer</h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              A member of the public describes who was vaccinated, which
              example product was given, and what synthetic symptoms followed.
            </p>
            <Link
              href="/report"
              className="mt-4 inline-block text-sm font-semibold text-teal underline underline-offset-2"
            >
              Open the public path
            </Link>
          </article>
          <article className="rounded-2xl border border-line bg-card p-6">
            <h3 className="serif text-2xl">Healthcare provider</h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              Clinician reporting of an adverse event, or a vaccine
              administration error with no adverse event. Symptom fields hide
              on the error branch.
            </p>
            <Link
              href="/report"
              className="mt-4 inline-block text-sm font-semibold text-teal underline underline-offset-2"
            >
              Open the provider path
            </Link>
          </article>
        </div>
      </section>

      <section className="border-y border-line bg-card">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 md:grid-cols-3">
          {[
            [
              "Intelligent validation",
              "Required-field coaching, email and lot checks, and date sanity (future dates, birth before dose, onset before vaccination).",
            ],
            [
              "Customer-centric help",
              "Tooltips sit next to labels. Informational popups explain why a question exists without leaving the page.",
            ],
            [
              "Reactive FAQ",
              "The FAQ control is in the site header on every page. Escape closes it and focus returns to the opener.",
            ],
          ].map(([title, body]) => (
            <article key={title}>
              <h2 className="serif text-2xl">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
