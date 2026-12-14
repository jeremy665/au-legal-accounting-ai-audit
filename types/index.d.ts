export type AuLegalPracticeId =
  | 'law_firm'
  | 'accounting_bas'
  | 'afsl_wealth'
  | 'litigation_practice'
  | 'multi_disciplinary';

export type AuLegalStackId =
  | 'leap_imanage'
  | 'xero_bgl_fyi'
  | 'xplan_afsl'
  | 'litigation_ediscovery'
  | 'm365_myob';

export type AuLegalWorkflowId =
  | 'tax_bas_prep'
  | 'contract_precedent'
  | 'litigation_privilege'
  | 'client_filenotes_soa'
  | 'tfn_ato_triage';

export type AuLegalDataClassId =
  | 'tfn_ato'
  | 'privileged_advice'
  | 'afsl_fact_find'
  | 'deidentified_templates';

export type AuLegalVendorId =
  | 'consumer_chat'
  | 'commercial_zdr_offshore'
  | 'au_region_isolated';

export type AuLegalSeverity = 'safe' | 'high' | 'block';

export interface AuLegalControlState {
  profConfCheck?: boolean;
  tfnRedaction?: boolean;
  matterWall?: boolean;
  engagementDisclosure?: boolean;
  partnerSignoff?: boolean;
}

export interface AuLegalPractice {
  id: AuLegalPracticeId;
  label: string;
  dutyNote: string;
}

export interface AuLegalStack {
  id: AuLegalStackId;
  label: string;
  postureNote: string;
  integrationGuard: string;
}

export interface AuLegalWorkflow {
  id: AuLegalWorkflowId;
  label: string;
  privilegeRisk: 'high_conf' | 'privileged' | 'red_line_privilege' | 'tfn_strict';
  triggersAdm: boolean;
  safeBoundary: string;
}

export interface AuLegalDataClass {
  id: AuLegalDataClassId;
  label: string;
  sensitivity: 'highest' | 'high' | 'low';
}

export interface AuLegalVendor {
  id: AuLegalVendorId;
  label: string;
  isRedLineForClientData: boolean;
  isOffshore: boolean;
}

export interface AuLegalControlCheck {
  id: keyof Required<AuLegalControlState>;
  label: string;
}

export interface AuLegalPreset {
  id: string;
  label: string;
  practice: AuLegalPracticeId;
  stack: AuLegalStackId;
  workflow: AuLegalWorkflowId;
  dataClass: AuLegalDataClassId;
  vendor: AuLegalVendorId;
  controls: Required<AuLegalControlState>;
}

export interface AuLegalStudySegment {
  segment: string;
  checked: number;
  readable: number;
  privacyActPct: number;
  app8Pct: number;
  namedCountriesPct: number;
  aiOrAdmPct: number;
  admPct: number;
  app17Pct: number;
  profConfPct: number;
  zeroTrainPct: number;
  auHostingPct: number;
  note: string;
}

export interface AuLegalVerifiedLeader {
  name: string;
  segment: string;
  updated: string;
  note: string;
}

export interface AuLegalStudySummary {
  checkedDate: string;
  source: string;
  urlsChecked: number;
  readablePolicies: number;
  excludedPolicies: number;
  totals: {
    citesPrivacyAct: number;
    citesPrivacyActPct: number;
    citesApp8Overseas: number;
    citesApp8OverseasPct: number;
    namesOverseasCountries: number;
    namesOverseasCountriesPct: number;
    mentionsAiOrAdm: number;
    mentionsAiOrAdmPct: number;
    mentionsAiOrMl: number;
    mentionsAiOrMlPct: number;
    mentionsAdm: number;
    mentionsAdmPct: number;
    citesApp17_19: number;
    citesApp17_19Pct: number;
    citesProfConfidentiality: number;
    citesProfConfidentialityPct: number;
    commitsZeroTraining: number;
    commitsZeroTrainingPct: number;
    hasPrivilegeOrZeroTrain: number;
    hasPrivilegeOrZeroTrainPct: number;
    commitsAuOnshoreHosting: number;
    commitsAuOnshoreHostingPct: number;
  };
  segments: AuLegalStudySegment[];
  verifiedLeaders: AuLegalVerifiedLeader[];
}

export interface AuLegalAssessmentInput {
  practice?: AuLegalPracticeId;
  stack?: AuLegalStackId;
  workflow?: AuLegalWorkflowId;
  dataClass?: AuLegalDataClassId;
  vendor?: AuLegalVendorId;
  controls?: AuLegalControlState;
}

export interface AuLegalAssessmentResult {
  verdict: string;
  severity: AuLegalSeverity;
  summary: string;
  practice: AuLegalPractice;
  stack: AuLegalStack;
  workflow: AuLegalWorkflow;
  dataClass: AuLegalDataClass;
  vendor: AuLegalVendor;
  controls: Required<AuLegalControlState>;
  passedControls: number;
  maxControls: number;
  missingControls: string[];
  criticalGaps: string[];
  statutoryTriggers: string[];
  redactionRules: string[];
  isRedLineBlock: boolean;
  engagementClauseTxt: string;
  controlRegisterCsv: string;
  studyDatasetJson: string;
}

export interface RedactAuLegalTaxPiiOptions {
  requireTfnChecksum?: boolean;
}

export interface RedactAuLegalTaxPiiResult {
  redacted: string;
  counts: {
    tfn: number;
    bsb: number;
    total: number;
  };
}

export const AU_LEGAL_PRACTICES: Record<AuLegalPracticeId, AuLegalPractice>;
export const AU_LEGAL_STACKS: Record<AuLegalStackId, AuLegalStack>;
export const AU_LEGAL_WORKFLOWS: Record<AuLegalWorkflowId, AuLegalWorkflow>;
export const AU_LEGAL_DATA_CLASSES: Record<AuLegalDataClassId, AuLegalDataClass>;
export const AU_LEGAL_VENDORS: Record<AuLegalVendorId, AuLegalVendor>;
export const AU_LEGAL_CONTROL_CHECKS: AuLegalControlCheck[];
export const AU_LEGAL_PRESETS: AuLegalPreset[];
export const AU_LEGAL_STUDY_DEC_2026: AuLegalStudySummary;

export function getPresetById(id: string): AuLegalPreset | null;
export function isValidAuTfnChecksum(input: string): boolean;
export function redactAuLegalTaxPii(text: string, options?: RedactAuLegalTaxPiiOptions): RedactAuLegalTaxPiiResult;
export function evaluateAuLegalAccountingConfidentiality(input?: AuLegalAssessmentInput): AuLegalAssessmentResult;
export function generateEngagementClauseTxt(input?: AuLegalAssessmentInput): string;
export function buildLegalControlRegisterCsv(input?: AuLegalAssessmentInput): string;
