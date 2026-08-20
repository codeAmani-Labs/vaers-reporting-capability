import { EMPTY_PAYLOAD, type SubmissionPayload } from "./types";

export const PUBLIC_SAMPLE: SubmissionPayload = {
  ...EMPTY_PAYLOAD,
  reporterType: "public",
  reportKind: "adverse_event",
  reporter: {
    firstName: "Jordan",
    lastName: "Sample",
    email: "jordan.sample@example.com",
    phone: "555-010-0146",
    organization: "",
  },
  patient: {
    firstName: "Riley",
    lastName: "Demo",
    dateOfBirth: "1988-04-12",
    sex: "unknown",
    state: "GA",
  },
  vaccine: {
    name: "Example Influenza Vaccine",
    manufacturer: "Sample Biologics",
    lotNumber: "SYN-2026-041",
    doseNumber: "1",
    vaccinationDate: "2026-03-02",
    facility: "Fictional Community Clinic",
  },
  adverseEvent: {
    onsetDate: "2026-03-03",
    description:
      "Synthetic scenario: low-grade fever and a sore arm the day after vaccination. No emergency care. Used only to demonstrate validation and review.",
    outcome: "recovering",
  },
  vaccineError: EMPTY_PAYLOAD.vaccineError,
};

export const PROVIDER_ERROR_SAMPLE: SubmissionPayload = {
  ...EMPTY_PAYLOAD,
  reporterType: "healthcare_provider",
  reportKind: "vaccine_error_no_ae",
  reporter: {
    firstName: "Morgan",
    lastName: "Clinician",
    email: "morgan.clinician@example.com",
    phone: "555-010-0288",
    organization: "Example County Health Department",
  },
  patient: {
    firstName: "Casey",
    lastName: "Placeholder",
    dateOfBirth: "2016-09-21",
    sex: "female",
    state: "AL",
  },
  vaccine: {
    name: "Example MMR Vaccine",
    manufacturer: "Sample Immunotherapeutics",
    lotNumber: "SYN-ERR-019",
    doseNumber: "2",
    vaccinationDate: "2026-02-18",
    facility: "Demo Pediatric Suite",
  },
  adverseEvent: EMPTY_PAYLOAD.adverseEvent,
  vaccineError: {
    errorType: "wrong_dose",
    discoveredDate: "2026-02-18",
    description:
      "Synthetic PWS branch: a healthcare provider documents a half-dose administration error. The patient had no adverse event. This path exists to show branching, not a real clinic incident.",
    patientNotified: "yes",
  },
};
