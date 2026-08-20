import {
  ERROR_TYPES,
  OUTCOME_OPTIONS,
  REPORT_KINDS,
  REPORTER_TYPES,
  SEX_OPTIONS,
  type FieldErrors,
  type SubmissionPayload,
} from "./types";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\d{3}-\d{3}-\d{4}$/;
const SYNTHETIC_NAME = /^[A-Za-z][A-Za-z .'-]{1,59}$/;
const LOT = /^[A-Za-z0-9-]{2,20}$/;

export type WizardStep =
  | "pathway"
  | "reporter"
  | "patient"
  | "vaccine"
  | "details"
  | "review";

export const STEP_ORDER: WizardStep[] = [
  "pathway",
  "reporter",
  "patient",
  "vaccine",
  "details",
  "review",
];

function parseDate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function todayUtc(): Date {
  const now = new Date();
  return new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
  );
}

function yearsBetween(earlier: Date, later: Date): number {
  return (later.getTime() - earlier.getTime()) / (365.25 * 24 * 60 * 60 * 1000);
}

function required(value: string, label: string): string | undefined {
  if (!value.trim()) return `${label} is required to continue.`;
  return undefined;
}

export function validatePathway(data: SubmissionPayload): FieldErrors {
  const errors: FieldErrors = {};
  if (!REPORTER_TYPES.includes(data.reporterType)) {
    errors.reporterType = "Choose who is completing this synthetic report.";
  }
  if (data.reporterType === "healthcare_provider") {
    if (!REPORT_KINDS.includes(data.reportKind)) {
      errors.reportKind = "Choose whether this is an adverse event or a vaccine error with no adverse event.";
    }
  }
  return errors;
}

export function validateReporter(data: SubmissionPayload): FieldErrors {
  const errors: FieldErrors = {};
  const first = required(data.reporter.firstName, "Reporter first name");
  const last = required(data.reporter.lastName, "Reporter last name");
  if (first) errors["reporter.firstName"] = first;
  else if (!SYNTHETIC_NAME.test(data.reporter.firstName.trim())) {
    errors["reporter.firstName"] =
      "Use a short synthetic given name (letters only). Do not enter a real person.";
  }
  if (last) errors["reporter.lastName"] = last;
  else if (!SYNTHETIC_NAME.test(data.reporter.lastName.trim())) {
    errors["reporter.lastName"] =
      "Use a short synthetic family name (letters only). Do not enter a real person.";
  }

  const email = required(data.reporter.email, "Email");
  if (email) errors["reporter.email"] = email;
  else if (!EMAIL.test(data.reporter.email.trim())) {
    errors["reporter.email"] = "Enter an email that looks complete, such as jordan.sample@example.com.";
  }

  if (data.reporter.phone.trim() && !PHONE.test(data.reporter.phone.trim())) {
    errors["reporter.phone"] = "If provided, use the 000-000-0000 pattern with a fictional number.";
  }

  if (data.reporterType === "healthcare_provider") {
    const org = required(data.reporter.organization, "Organization");
    if (org) errors["reporter.organization"] = org;
  }
  return errors;
}

export function validatePatient(data: SubmissionPayload): FieldErrors {
  const errors: FieldErrors = {};
  const first = required(data.patient.firstName, "Patient first name");
  const last = required(data.patient.lastName, "Patient last name");
  if (first) errors["patient.firstName"] = first;
  else if (!SYNTHETIC_NAME.test(data.patient.firstName.trim())) {
    errors["patient.firstName"] =
      "Use a clearly fictional given name. Real patient names are not allowed in this demo.";
  }
  if (last) errors["patient.lastName"] = last;
  else if (!SYNTHETIC_NAME.test(data.patient.lastName.trim())) {
    errors["patient.lastName"] =
      "Use a clearly fictional family name such as Sample or Demo.";
  }

  const dobRaw = required(data.patient.dateOfBirth, "Date of birth");
  if (dobRaw) errors["patient.dateOfBirth"] = dobRaw;
  else {
    const dob = parseDate(data.patient.dateOfBirth);
    const today = todayUtc();
    if (!dob) {
      errors["patient.dateOfBirth"] = "Use a complete YYYY-MM-DD date.";
    } else if (dob > today) {
      errors["patient.dateOfBirth"] = "Date of birth cannot be in the future.";
    } else if (yearsBetween(dob, today) > 120) {
      errors["patient.dateOfBirth"] = "Date of birth is outside a realistic human lifespan. Check the year.";
    }
  }

  if (!SEX_OPTIONS.includes(data.patient.sex as (typeof SEX_OPTIONS)[number])) {
    errors["patient.sex"] = "Select a sex value, or Unknown if it is not known.";
  }

  const state = required(data.patient.state, "State or territory");
  if (state) errors["patient.state"] = state;
  else if (!/^[A-Z]{2}$/.test(data.patient.state)) {
    errors["patient.state"] = "Use a two-letter USPS code such as GA or PR.";
  }
  return errors;
}

export function validateVaccine(data: SubmissionPayload): FieldErrors {
  const errors: FieldErrors = {};
  const name = required(data.vaccine.name, "Vaccine name");
  if (name) errors["vaccine.name"] = name;

  const vaxDateRaw = required(data.vaccine.vaccinationDate, "Vaccination date");
  if (vaxDateRaw) errors["vaccine.vaccinationDate"] = vaxDateRaw;
  else {
    const vaxDate = parseDate(data.vaccine.vaccinationDate);
    const today = todayUtc();
    if (!vaxDate) {
      errors["vaccine.vaccinationDate"] = "Use a complete YYYY-MM-DD vaccination date.";
    } else if (vaxDate > today) {
      errors["vaccine.vaccinationDate"] = "Vaccination date cannot be in the future.";
    } else if (yearsBetween(vaxDate, today) > 30) {
      errors["vaccine.vaccinationDate"] =
        "This date is more than 30 years ago. Confirm the year before continuing.";
    }

    const dob = parseDate(data.patient.dateOfBirth);
    if (vaxDate && dob && vaxDate < dob) {
      errors["vaccine.vaccinationDate"] =
        "Vaccination date is before the recorded date of birth. One of these dates needs a correction.";
    }
  }

  if (data.vaccine.lotNumber.trim() && !LOT.test(data.vaccine.lotNumber.trim())) {
    errors["vaccine.lotNumber"] =
      "Lot numbers in this demo may only include letters, numbers, and hyphens.";
  }

  if (data.vaccine.doseNumber.trim()) {
    const dose = Number(data.vaccine.doseNumber);
    if (!Number.isInteger(dose) || dose < 1 || dose > 12) {
      errors["vaccine.doseNumber"] = "Dose number should be a whole number between 1 and 12, or left blank.";
    }
  }
  return errors;
}

export function validateDetails(data: SubmissionPayload): FieldErrors {
  const errors: FieldErrors = {};
  const vaxDate = parseDate(data.vaccine.vaccinationDate);
  const today = todayUtc();

  if (data.reportKind === "vaccine_error_no_ae") {
    if (!ERROR_TYPES.includes(data.vaccineError.errorType as (typeof ERROR_TYPES)[number])) {
      errors["vaccineError.errorType"] = "Select the type of vaccine administration or handling error.";
    }
    const discoveredRaw = required(data.vaccineError.discoveredDate, "Date the error was discovered");
    if (discoveredRaw) errors["vaccineError.discoveredDate"] = discoveredRaw;
    else {
      const discovered = parseDate(data.vaccineError.discoveredDate);
      if (!discovered) {
        errors["vaccineError.discoveredDate"] = "Use a complete YYYY-MM-DD date.";
      } else if (discovered > today) {
        errors["vaccineError.discoveredDate"] = "Discovery date cannot be in the future.";
      } else if (vaxDate && discovered < vaxDate) {
        errors["vaccineError.discoveredDate"] =
          "The error cannot be discovered before the vaccination date in this workflow.";
      }
    }
    const desc = required(data.vaccineError.description, "Error description");
    if (desc) errors["vaccineError.description"] = desc;
    else if (data.vaccineError.description.trim().length < 20) {
      errors["vaccineError.description"] =
        "Add at least a short paragraph (20+ characters) describing the synthetic error.";
    }
    if (!["yes", "no"].includes(data.vaccineError.patientNotified)) {
      errors["vaccineError.patientNotified"] = "Say whether the patient was notified in this synthetic scenario.";
    }
    return errors;
  }

  const onsetRaw = required(data.adverseEvent.onsetDate, "Onset date");
  if (onsetRaw) errors["adverseEvent.onsetDate"] = onsetRaw;
  else {
    const onset = parseDate(data.adverseEvent.onsetDate);
    if (!onset) {
      errors["adverseEvent.onsetDate"] = "Use a complete YYYY-MM-DD onset date.";
    } else if (onset > today) {
      errors["adverseEvent.onsetDate"] = "Onset date cannot be in the future.";
    } else if (vaxDate && onset < vaxDate) {
      errors["adverseEvent.onsetDate"] =
        "Onset is before vaccination. If this is intended, double-check both dates; most reports start on or after the dose.";
    }
  }

  const desc = required(data.adverseEvent.description, "Event description");
  if (desc) errors["adverseEvent.description"] = desc;
  else if (data.adverseEvent.description.trim().length < 20) {
    errors["adverseEvent.description"] =
      "Describe the synthetic event in at least 20 characters so reviewers can follow the story.";
  }

  if (!OUTCOME_OPTIONS.includes(data.adverseEvent.outcome as (typeof OUTCOME_OPTIONS)[number])) {
    errors["adverseEvent.outcome"] = "Select the current outcome for this synthetic event.";
  }
  return errors;
}

export function validateStep(step: WizardStep, data: SubmissionPayload): FieldErrors {
  switch (step) {
    case "pathway":
      return validatePathway(data);
    case "reporter":
      return validateReporter(data);
    case "patient":
      return validatePatient(data);
    case "vaccine":
      return validateVaccine(data);
    case "details":
      return validateDetails(data);
    case "review":
      return validateAll(data);
    default:
      return {};
  }
}

export function validateAll(data: SubmissionPayload): FieldErrors {
  return {
    ...validatePathway(data),
    ...validateReporter(data),
    ...validatePatient(data),
    ...validateVaccine(data),
    ...validateDetails(data),
  };
}

export function firstErrorKey(errors: FieldErrors): string | undefined {
  return Object.keys(errors)[0];
}

export function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function parseSubmissionPayload(input: unknown): SubmissionPayload | null {
  if (!isObject(input)) return null;
  const reporter = isObject(input.reporter) ? input.reporter : null;
  const patient = isObject(input.patient) ? input.patient : null;
  const vaccine = isObject(input.vaccine) ? input.vaccine : null;
  const adverseEvent = isObject(input.adverseEvent) ? input.adverseEvent : null;
  const vaccineError = isObject(input.vaccineError) ? input.vaccineError : null;
  if (!reporter || !patient || !vaccine || !adverseEvent || !vaccineError) {
    return null;
  }

  return {
    reporterType: String(input.reporterType) as SubmissionPayload["reporterType"],
    reportKind:
      input.reporterType === "public"
        ? "adverse_event"
        : (String(input.reportKind) as SubmissionPayload["reportKind"]),
    reporter: {
      firstName: String(reporter.firstName ?? ""),
      lastName: String(reporter.lastName ?? ""),
      email: String(reporter.email ?? ""),
      phone: String(reporter.phone ?? ""),
      organization: String(reporter.organization ?? ""),
    },
    patient: {
      firstName: String(patient.firstName ?? ""),
      lastName: String(patient.lastName ?? ""),
      dateOfBirth: String(patient.dateOfBirth ?? ""),
      sex: String(patient.sex ?? "") as SubmissionPayload["patient"]["sex"],
      state: String(patient.state ?? ""),
    },
    vaccine: {
      name: String(vaccine.name ?? ""),
      manufacturer: String(vaccine.manufacturer ?? ""),
      lotNumber: String(vaccine.lotNumber ?? ""),
      doseNumber: String(vaccine.doseNumber ?? ""),
      vaccinationDate: String(vaccine.vaccinationDate ?? ""),
      facility: String(vaccine.facility ?? ""),
    },
    adverseEvent: {
      onsetDate: String(adverseEvent.onsetDate ?? ""),
      description: String(adverseEvent.description ?? ""),
      outcome: String(adverseEvent.outcome ?? "") as SubmissionPayload["adverseEvent"]["outcome"],
    },
    vaccineError: {
      errorType: String(vaccineError.errorType ?? "") as SubmissionPayload["vaccineError"]["errorType"],
      discoveredDate: String(vaccineError.discoveredDate ?? ""),
      description: String(vaccineError.description ?? ""),
      patientNotified: String(vaccineError.patientNotified ?? "") as SubmissionPayload["vaccineError"]["patientNotified"],
    },
  };
}
