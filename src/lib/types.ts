export const REPORTER_TYPES = ["public", "healthcare_provider"] as const;
export type ReporterType = (typeof REPORTER_TYPES)[number];

export const REPORT_KINDS = ["adverse_event", "vaccine_error_no_ae"] as const;
export type ReportKind = (typeof REPORT_KINDS)[number];

export const SEX_OPTIONS = ["female", "male", "unknown"] as const;
export type SexOption = (typeof SEX_OPTIONS)[number];

export const OUTCOME_OPTIONS = [
  "recovered",
  "recovering",
  "not_recovered",
  "unknown",
] as const;
export type OutcomeOption = (typeof OUTCOME_OPTIONS)[number];

export const ERROR_TYPES = [
  "wrong_vaccine",
  "wrong_dose",
  "wrong_site",
  "wrong_schedule",
  "expired_product",
  "storage_handling",
  "other",
] as const;
export type ErrorType = (typeof ERROR_TYPES)[number];

export type SubmissionPayload = {
  reporterType: ReporterType;
  reportKind: ReportKind;
  reporter: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    organization: string;
  };
  patient: {
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    sex: SexOption | "";
    state: string;
  };
  vaccine: {
    name: string;
    manufacturer: string;
    lotNumber: string;
    doseNumber: string;
    vaccinationDate: string;
    facility: string;
  };
  adverseEvent: {
    onsetDate: string;
    description: string;
    outcome: OutcomeOption | "";
  };
  vaccineError: {
    errorType: ErrorType | "";
    discoveredDate: string;
    description: string;
    patientNotified: "yes" | "no" | "";
  };
};

export const EMPTY_PAYLOAD: SubmissionPayload = {
  reporterType: "public",
  reportKind: "adverse_event",
  reporter: {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    organization: "",
  },
  patient: {
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    sex: "",
    state: "",
  },
  vaccine: {
    name: "",
    manufacturer: "",
    lotNumber: "",
    doseNumber: "",
    vaccinationDate: "",
    facility: "",
  },
  adverseEvent: {
    onsetDate: "",
    description: "",
    outcome: "",
  },
  vaccineError: {
    errorType: "",
    discoveredDate: "",
    description: "",
    patientNotified: "",
  },
};

export type FieldErrors = Record<string, string>;
