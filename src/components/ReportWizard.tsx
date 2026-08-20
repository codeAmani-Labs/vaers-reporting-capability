"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { InfoPopup } from "@/components/InfoPopup";
import { ChoiceCard, SelectField, TextAreaField, TextField } from "@/components/Field";
import { PROVIDER_ERROR_SAMPLE, PUBLIC_SAMPLE } from "@/lib/synthetic";
import { EMPTY_PAYLOAD, type FieldErrors, type SubmissionPayload } from "@/lib/types";
import {
  STEP_ORDER,
  firstErrorKey,
  validateStep,
  type WizardStep,
} from "@/lib/validation";

const STEP_COPY: Record<WizardStep, { title: string; lede: string }> = {
  pathway: {
    title: "Who is reporting?",
    lede: "The workflow branches here. Public reporters describe a suspected event. Healthcare providers can also file a vaccine error with no adverse event.",
  },
  reporter: {
    title: "Reporter contact",
    lede: "Use fictional names and an example.com email. These fields train the form, not a case file.",
  },
  patient: {
    title: "Patient (synthetic)",
    lede: "Enter placeholder demographics only. Real names, medical record numbers, and Social Security numbers are not allowed.",
  },
  vaccine: {
    title: "Vaccine details",
    lede: "Dates are checked against birth date and today so reviewers can see inline coaching.",
  },
  details: {
    title: "What happened?",
    lede: "This step changes with the selected branch: symptoms for an adverse event, or process details for a no-AE vaccine error.",
  },
  review: {
    title: "Review and submit",
    lede: "Nothing here is official VAERS intake. A successful submit stores status “received” only, or validates locally if Neon is not connected.",
  },
};

function setPath(data: SubmissionPayload, path: string, value: string): SubmissionPayload {
  const clone = structuredClone(data);
  const segments = path.split(".");
  let cursor: Record<string, unknown> = clone as unknown as Record<string, unknown>;
  for (let i = 0; i < segments.length - 1; i += 1) {
    cursor = cursor[segments[i]] as Record<string, unknown>;
  }
  cursor[segments[segments.length - 1]] = value;
  return clone;
}

export function ReportWizard() {
  const router = useRouter();
  const [step, setStep] = useState<WizardStep>("pathway");
  const [data, setData] = useState<SubmissionPayload>(EMPTY_PAYLOAD);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const stepIndex = STEP_ORDER.indexOf(step);
  const isErrorBranch =
    data.reporterType === "healthcare_provider" &&
    data.reportKind === "vaccine_error_no_ae";

  const progressLabel = useMemo(
    () => `Step ${stepIndex + 1} of ${STEP_ORDER.length}`,
    [stepIndex],
  );

  function update(path: string, value: string) {
    setData((current) => setPath(current, path, value));
    setErrors((current) => {
      if (!current[path]) return current;
      const next = { ...current };
      delete next[path];
      return next;
    });
  }

  function goTo(next: WizardStep) {
    const nextErrors = validateStep(step, data);
    if (Object.keys(nextErrors).length > 0 && STEP_ORDER.indexOf(next) > stepIndex) {
      setErrors(nextErrors);
      const key = firstErrorKey(nextErrors);
      if (key) document.getElementById(key)?.focus();
      return;
    }
    setErrors({});
    setSubmitError("");
    setStep(next);
  }

  async function submit() {
    const nextErrors = validateStep("review", data);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitError("Please correct the highlighted fields before submitting.");
      return;
    }
    setSubmitting(true);
    setSubmitError("");
    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await response.json()) as {
        ok?: boolean;
        confirmationCode?: string;
        persisted?: boolean;
        error?: string;
      };
      if (!response.ok || !result.ok || !result.confirmationCode) {
        setSubmitError(result.error || "Submit failed. The form was not stored.");
        return;
      }
      const params = new URLSearchParams({
        code: result.confirmationCode,
        persisted: result.persisted ? "1" : "0",
        branch: data.reportKind,
      });
      router.push(`/report/success?${params.toString()}`);
    } catch {
      setSubmitError("The demo API was unreachable. Try again from this page.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-2xl border border-line bg-card p-5 shadow-sm sm:p-8">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">
          {progressLabel}
        </p>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-sand">
          <div
            className="h-full bg-teal"
            style={{ width: `${((stepIndex + 1) / STEP_ORDER.length) * 100}%` }}
          />
        </div>
        <ol className="mt-3 hidden gap-2 text-xs text-muted sm:flex">
          {STEP_ORDER.map((item, index) => (
            <li
              key={item}
              className={index === stepIndex ? "font-semibold text-teal-ink" : undefined}
            >
              {index + 1}. {STEP_COPY[item].title}
            </li>
          ))}
        </ol>
      </div>

      <h1 className="serif text-3xl text-ink">{STEP_COPY[step].title}</h1>
      <p className="mt-2 max-w-3xl text-muted">{STEP_COPY[step].lede}</p>

      {step === "pathway" ? (
        <div className="mt-6 space-y-4">
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">Reporter pathway</legend>
            <div className="grid gap-3 md:grid-cols-2">
              <ChoiceCard
                name="reporterType"
                value="public"
                checked={data.reporterType === "public"}
                title="Public / consumer"
                description="A member of the public reporting a suspected adverse event after vaccination."
                onChange={() =>
                  setData((current) => ({
                    ...current,
                    reporterType: "public",
                    reportKind: "adverse_event",
                  }))
                }
              />
              <ChoiceCard
                name="reporterType"
                value="healthcare_provider"
                checked={data.reporterType === "healthcare_provider"}
                title="Healthcare provider"
                description="A clinician or immunization staff member. Unlocks the vaccine-error branch."
                onChange={() =>
                  setData((current) => ({
                    ...current,
                    reporterType: "healthcare_provider",
                  }))
                }
              />
            </div>
            {errors.reporterType ? (
              <p className="mt-2 text-sm text-danger" role="alert">
                {errors.reporterType}
              </p>
            ) : null}
          </fieldset>

          {data.reporterType === "healthcare_provider" ? (
            <fieldset>
              <legend className="mb-2 text-sm font-semibold">
                Healthcare report type
              </legend>
              <div className="grid gap-3 md:grid-cols-2">
                <ChoiceCard
                  name="reportKind"
                  value="adverse_event"
                  checked={data.reportKind === "adverse_event"}
                  title="Adverse event"
                  description="A suspected reaction occurred after vaccination."
                  onChange={() =>
                    setData((current) => ({
                      ...current,
                      reportKind: "adverse_event",
                    }))
                  }
                />
                <ChoiceCard
                  name="reportKind"
                  value="vaccine_error_no_ae"
                  checked={data.reportKind === "vaccine_error_no_ae"}
                  title="Vaccine error, no adverse event"
                  description="PWS branch: document an administration or handling error when the patient had no adverse event."
                  onChange={() =>
                    setData((current) => ({
                      ...current,
                      reportKind: "vaccine_error_no_ae",
                    }))
                  }
                />
              </div>
              {errors.reportKind ? (
                <p className="mt-2 text-sm text-danger" role="alert">
                  {errors.reportKind}
                </p>
              ) : null}
            </fieldset>
          ) : null}

          <div className="flex flex-col gap-3 rounded-xl bg-sand/70 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted">
              Reviewers can load a clearly labeled synthetic sample instead of typing.
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold"
                onClick={() => {
                  setData(PUBLIC_SAMPLE);
                  setErrors({});
                }}
              >
                Load public sample
              </button>
              <button
                type="button"
                className="rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold"
                onClick={() => {
                  setData(PROVIDER_ERROR_SAMPLE);
                  setErrors({});
                }}
              >
                Load provider error sample
              </button>
            </div>
          </div>
          <InfoPopup
            title="Why the form branches"
            triggerLabel="Why does reporter type change the questions?"
          >
            <p>
              Tab 2-2 of RFQ 75D301-26-Q-00146 asks for a guided workflow with
              branching for public versus healthcare-provider submitters.
            </p>
            <p>
              The healthcare-provider vaccine error path with no adverse event
              is included because the performance work statement calls that
              scenario out. Symptom fields are hidden so the reporter is not
              forced through an irrelevant adverse-event narrative.
            </p>
          </InfoPopup>
        </div>
      ) : null}

      {step === "reporter" ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <TextField
            id="reporter.firstName"
            label="First name"
            required
            help="Use a fictional given name such as Jordan or Morgan."
            value={data.reporter.firstName}
            error={errors["reporter.firstName"]}
            onChange={(value) => update("reporter.firstName", value)}
            autoComplete="off"
          />
          <TextField
            id="reporter.lastName"
            label="Last name"
            required
            help="Use a fictional family name such as Sample or Clinician."
            value={data.reporter.lastName}
            error={errors["reporter.lastName"]}
            onChange={(value) => update("reporter.lastName", value)}
            autoComplete="off"
          />
          <TextField
            id="reporter.email"
            label="Email"
            type="email"
            required
            help="Example.com addresses keep this demo free of real inboxes unless Resend is configured."
            value={data.reporter.email}
            error={errors["reporter.email"]}
            onChange={(value) => update("reporter.email", value)}
            autoComplete="off"
          />
          <TextField
            id="reporter.phone"
            label="Phone (optional)"
            type="tel"
            help="If used, stay on 000-000-0000 with a 555 exchange."
            value={data.reporter.phone}
            error={errors["reporter.phone"]}
            onChange={(value) => update("reporter.phone", value)}
            placeholder="555-010-0000"
          />
          {data.reporterType === "healthcare_provider" ? (
            <TextField
              id="reporter.organization"
              label="Organization"
              required
              help="Name a fictional clinic or health department."
              value={data.reporter.organization}
              error={errors["reporter.organization"]}
              onChange={(value) => update("reporter.organization", value)}
            />
          ) : null}
        </div>
      ) : null}

      {step === "patient" ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <TextField
            id="patient.firstName"
            label="Patient first name"
            required
            help="Required for the demo workflow, but must be fictional."
            value={data.patient.firstName}
            error={errors["patient.firstName"]}
            onChange={(value) => update("patient.firstName", value)}
            autoComplete="off"
          />
          <TextField
            id="patient.lastName"
            label="Patient last name"
            required
            help="Do not use a real patient’s name."
            value={data.patient.lastName}
            error={errors["patient.lastName"]}
            onChange={(value) => update("patient.lastName", value)}
            autoComplete="off"
          />
          <TextField
            id="patient.dateOfBirth"
            label="Date of birth"
            type="date"
            required
            help="Cannot be in the future or imply an age over 120."
            value={data.patient.dateOfBirth}
            error={errors["patient.dateOfBirth"]}
            onChange={(value) => update("patient.dateOfBirth", value)}
          />
          <SelectField
            id="patient.sex"
            label="Sex"
            required
            help="Unknown is a valid choice when the scenario does not specify."
            value={data.patient.sex}
            error={errors["patient.sex"]}
            onChange={(value) => update("patient.sex", value)}
          >
            <option value="">Select</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="unknown">Unknown</option>
          </SelectField>
          <SelectField
            id="patient.state"
            label="State or territory"
            required
            help="Two-letter code only. This keeps the first cut thin."
            value={data.patient.state}
            error={errors["patient.state"]}
            onChange={(value) => update("patient.state", value)}
          >
            <option value="">Select</option>
            {["AL", "GA", "MD", "NY", "PR", "TX", "WA"].map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </SelectField>
        </div>
      ) : null}

      {step === "vaccine" ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <TextField
            id="vaccine.name"
            label="Vaccine name"
            required
            help="Use an example product name, not a real lot from inventory."
            value={data.vaccine.name}
            error={errors["vaccine.name"]}
            onChange={(value) => update("vaccine.name", value)}
          />
          <TextField
            id="vaccine.manufacturer"
            label="Manufacturer (optional)"
            help="Optional in this thin cut. Fictional manufacturers are fine."
            value={data.vaccine.manufacturer}
            error={errors["vaccine.manufacturer"]}
            onChange={(value) => update("vaccine.manufacturer", value)}
          />
          <TextField
            id="vaccine.lotNumber"
            label="Lot number (optional)"
            help="Letters, numbers, and hyphens only. Prefer a SYN- prefix."
            value={data.vaccine.lotNumber}
            error={errors["vaccine.lotNumber"]}
            onChange={(value) => update("vaccine.lotNumber", value)}
          />
          <TextField
            id="vaccine.doseNumber"
            label="Dose number (optional)"
            help="Whole number from 1 to 12 if the series position matters."
            value={data.vaccine.doseNumber}
            error={errors["vaccine.doseNumber"]}
            onChange={(value) => update("vaccine.doseNumber", value)}
            inputMode="numeric"
          />
          <TextField
            id="vaccine.vaccinationDate"
            label="Vaccination date"
            type="date"
            required
            help="Must be on or after date of birth and not in the future."
            value={data.vaccine.vaccinationDate}
            error={errors["vaccine.vaccinationDate"]}
            onChange={(value) => update("vaccine.vaccinationDate", value)}
          />
          <TextField
            id="vaccine.facility"
            label="Facility (optional)"
            help="Name a fictional clinic if the pathway is a provider report."
            value={data.vaccine.facility}
            error={errors["vaccine.facility"]}
            onChange={(value) => update("vaccine.facility", value)}
          />
        </div>
      ) : null}

      {step === "details" && !isErrorBranch ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <TextField
            id="adverseEvent.onsetDate"
            label="Onset date"
            type="date"
            required
            help="Usually on or after the vaccination date. The form will coach if the order looks reversed."
            value={data.adverseEvent.onsetDate}
            error={errors["adverseEvent.onsetDate"]}
            onChange={(value) => update("adverseEvent.onsetDate", value)}
          />
          <SelectField
            id="adverseEvent.outcome"
            label="Outcome"
            required
            help="A short outcome list keeps the first cut reviewable."
            value={data.adverseEvent.outcome}
            error={errors["adverseEvent.outcome"]}
            onChange={(value) => update("adverseEvent.outcome", value)}
          >
            <option value="">Select</option>
            <option value="recovered">Recovered</option>
            <option value="recovering">Recovering</option>
            <option value="not_recovered">Not recovered</option>
            <option value="unknown">Unknown</option>
          </SelectField>
          <TextAreaField
            id="adverseEvent.description"
            label="What happened"
            required
            help="Write a synthetic narrative. Do not paste clinical notes about a real person."
            value={data.adverseEvent.description}
            error={errors["adverseEvent.description"]}
            onChange={(value) => update("adverseEvent.description", value)}
          />
        </div>
      ) : null}

      {step === "details" && isErrorBranch ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2 rounded-lg bg-sand/80 p-3 text-sm text-muted">
            Vaccine error / no adverse event selected. Symptom fields are hidden
            on purpose.
          </div>
          <SelectField
            id="vaccineError.errorType"
            label="Error type"
            required
            help="Choose the process failure in this fictional scenario."
            value={data.vaccineError.errorType}
            error={errors["vaccineError.errorType"]}
            onChange={(value) => update("vaccineError.errorType", value)}
          >
            <option value="">Select</option>
            <option value="wrong_vaccine">Wrong vaccine</option>
            <option value="wrong_dose">Wrong dose</option>
            <option value="wrong_site">Wrong site or route</option>
            <option value="wrong_schedule">Wrong schedule</option>
            <option value="expired_product">Expired product</option>
            <option value="storage_handling">Storage or handling</option>
            <option value="other">Other</option>
          </SelectField>
          <TextField
            id="vaccineError.discoveredDate"
            label="Date discovered"
            type="date"
            required
            help="Cannot be before the vaccination date or in the future."
            value={data.vaccineError.discoveredDate}
            error={errors["vaccineError.discoveredDate"]}
            onChange={(value) => update("vaccineError.discoveredDate", value)}
          />
          <SelectField
            id="vaccineError.patientNotified"
            label="Was the patient notified?"
            required
            help="The PWS branch still asks about communication even when no adverse event occurred."
            value={data.vaccineError.patientNotified}
            error={errors["vaccineError.patientNotified"]}
            onChange={(value) => update("vaccineError.patientNotified", value)}
          >
            <option value="">Select</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </SelectField>
          <TextAreaField
            id="vaccineError.description"
            label="Describe the error"
            required
            help="Explain the fictional process miss. Keep people and identifiers invented."
            value={data.vaccineError.description}
            error={errors["vaccineError.description"]}
            onChange={(value) => update("vaccineError.description", value)}
          />
        </div>
      ) : null}

      {step === "review" ? (
        <div className="mt-6 space-y-4">
          <dl className="grid gap-3 rounded-xl border border-line bg-paper/70 p-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-semibold">Pathway</dt>
              <dd className="text-muted">
                {data.reporterType === "public"
                  ? "Public / consumer"
                  : "Healthcare provider"}
                {" · "}
                {isErrorBranch
                  ? "Vaccine error, no adverse event"
                  : "Adverse event"}
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Reporter</dt>
              <dd className="text-muted">
                {data.reporter.firstName} {data.reporter.lastName} ·{" "}
                {data.reporter.email}
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Patient</dt>
              <dd className="text-muted">
                {data.patient.firstName} {data.patient.lastName} ·{" "}
                {data.patient.state}
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Vaccine</dt>
              <dd className="text-muted">
                {data.vaccine.name} on {data.vaccine.vaccinationDate}
              </dd>
            </div>
          </dl>
          <InfoPopup
            title="What “received” means here"
            triggerLabel="What happens after I submit this demo report?"
          >
            <p>
              The demo API validates the payload, optionally inserts one Neon
              row with status received, and optionally emails a synthetic
              receipt through Resend if an API key is present.
            </p>
            <p>
              There is no investigator queue, no CDC hand-off, and no claim
              that this is production VAERS processing.
            </p>
          </InfoPopup>
          {submitError ? (
            <p className="rounded-md bg-danger-bg px-3 py-2 text-sm text-danger" role="alert">
              {submitError}
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          className="rounded-md border border-line px-4 py-2 text-sm font-semibold disabled:opacity-50"
          disabled={stepIndex === 0 || submitting}
          onClick={() => setStep(STEP_ORDER[stepIndex - 1])}
        >
          Back
        </button>
        {step === "review" ? (
          <button
            type="button"
            className="rounded-md bg-teal px-4 py-2 text-sm font-semibold text-white hover:bg-teal-ink disabled:opacity-60"
            disabled={submitting}
            onClick={submit}
          >
            {submitting ? "Submitting…" : "Submit synthetic report"}
          </button>
        ) : (
          <button
            type="button"
            className="rounded-md bg-teal px-4 py-2 text-sm font-semibold text-white hover:bg-teal-ink"
            onClick={() => goTo(STEP_ORDER[stepIndex + 1])}
          >
            Continue
          </button>
        )}
      </div>
    </div>
  );
}
