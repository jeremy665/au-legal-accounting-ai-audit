/**
 * Australian Law, Accounting & AFSL AI Confidentiality, APES 110 s 114, TPB Code Item 6,
 * Legal Professional Privilege (Evidence Act 1995 Cth s 118-119), ASCR Rule 9, and
 * Privacy Act 1988 (APP 8 / APP 1.7-1.9 / TFN Rule 2015) Boundary Engine,
 * pre-inference ATO TFN Modulo-11 validator & redactor, engagement letter clause builder,
 * 7-control CSV register exporter, and 14 December 2026 58-policy Australian study.
 *
 * Interactive browser benchmark & full 58-policy Australian study:
 * https://theaiconsultancy.com.au/legal-accounting-ai-confidentiality-benchmark-australia/
 *
 * Operational engineering and governance helper only; not formal legal, ethical, or AFSL advice.
 */

export const AU_LEGAL_PRACTICES = {
  law_firm: {
    id: 'law_firm',
    label: 'Commercial / Mid-Tier Australian Law Firm',
    dutyNote: 'Bound by Legal Profession Uniform Law, Australian Solicitors\' Conduct Rules (ASCR Rule 9 confidentiality), Evidence Act s 118 privilege, and Privacy Act 1988.',
  },
  accounting_bas: {
    id: 'accounting_bas',
    label: 'Chartered Accounting, Tax & BAS Practice',
    dutyNote: 'Bound by APES 110 s 114 (Confidentiality), Tax Practitioners Board (TPB) Code of Professional Conduct Item 6 (Tax Agent Services Act 2009), Privacy Act APPs, and TFN Rule 2015.',
  },
  afsl_wealth: {
    id: 'afsl_wealth',
    label: 'AFSL Financial Planning & Wealth Advisory',
    dutyNote: 'Bound by ASIC Corporations Act 2001 s 912A licensee duties, Best Interests Duty file-note substantiation, Privacy Act APPs (incl. APP 1.7-1.9 ADM), and TFN Rule 2015.',
  },
  litigation_practice: {
    id: 'litigation_practice',
    label: 'Commercial Litigation & Dispute Resolution Team',
    dutyNote: 'Highest legal professional privilege exposure (Evidence Act 1995 s 118-119): any uncontrolled third-party disclosure or cross-matter retrieval risks privilege waiver.',
  },
  multi_disciplinary: {
    id: 'multi_disciplinary',
    label: 'Multi-Disciplinary Accounting, Tax & Legal Group',
    dutyNote: 'Combined APES 110 s 114, TPB Code Item 6, ASCR Rule 9, and AFSL/Privacy Act obligations requiring strict ethical-wall separation between legal and accounting files.',
  },
};

export const AU_LEGAL_STACKS = {
  leap_imanage: {
    id: 'leap_imanage',
    label: 'LEAP / iManage / Actionstep / Smokeball',
    postureNote: 'In our Dec 2026 scan, Smokeball cites legal privilege in its privacy policy while iManage\'s global privacy notice notes processing documents to train ML models; verify AU tenant isolation and training opt-outs in signed enterprise agreements.',
    integrationGuard: 'Mirror iManage or LEAP matter-level ACLs inside your isolated AU cloud index so junior staff or AI retrieval can never cross ethical walls.',
  },
  xero_bgl_fyi: {
    id: 'xero_bgl_fyi',
    label: 'Xero / BGL Simple Fund 360 / FYI Docs / Ignition',
    postureNote: 'In our Dec 2026 scan, Ignition explicitly bans training public AI datasets and Class (HUB24) commits to AU onshore hosting for User Data, whereas BGL SmartDocs discloses using documents to train SmartDocs AI models and FYI terms place input compliance on the firm.',
    integrationGuard: 'Strip TFNs, DOBs, and client names before LLM calls, enforce deterministic GST/ledger math in code, and keep every Xero/BGL write strictly in Draft status for manager sign-off.',
  },
  xplan_afsl: {
    id: 'xplan_afsl',
    label: 'Iress Xplan / AdviserLogic / SharePoint Vault',
    postureNote: 'AFSL licensee compliance reviews require immutable file-note provenance linking every draft Statement of Advice (SoA) or fact-find summary verbatim to recorded client evidence.',
    integrationGuard: 'Run file-note transcription and SoA drafting exclusively inside your AU Azure/AWS tenant with zero training and mandatory authorised-representative review before client issue.',
  },
  litigation_ediscovery: {
    id: 'litigation_ediscovery',
    label: 'Nuix / Relativity / iManage Matter Vault',
    postureNote: 'Court discovery and privileged legal advice demand isolated single-matter workspaces with zero external model logging so opposing counsel cannot assert privilege waiver.',
    integrationGuard: 'Keep privileged discovery bundles strictly inside AU-region isolated tenants with per-matter encryption keys, immutable prompt audit logs, and zero offshore commercial API transit.',
  },
  m365_myob: {
    id: 'm365_myob',
    label: 'Microsoft 365 / MYOB / Class / Karbon',
    postureNote: 'In our Dec 2026 scan, MYOB updated its policy in Dec 2026 with an ADM section and Class commits to AU hosting for User Data, while Microsoft 365 Copilot inherits every over-shared SharePoint folder permission automatically.',
    integrationGuard: 'Lock down SharePoint matter/client folder permissions before switching on Copilot or API retrieval; route MYOB/Class drafting through an approval queue.',
  },
};

export const AU_LEGAL_WORKFLOWS = {
  tax_bas_prep: {
    id: 'tax_bas_prep',
    label: 'Tax Workpapers & BAS Prep',
    privilegeRisk: 'high_conf',
    triggersAdm: false,
    safeBoundary: 'Classify client shoebox PDFs, extract bank/invoice lines into structured workpapers, and flag Xero/BGL variances in deterministic code for registered Tax/BAS Agent review.',
  },
  contract_precedent: {
    id: 'contract_precedent',
    label: 'Contract & Precedent Review',
    privilegeRisk: 'privileged',
    triggersAdm: false,
    safeBoundary: 'Run first-pass clause departure schedules and internal precedent lookups strictly inside an AU-region isolated tenant with matter-level ACLs and verbatim section citations verified by a solicitor.',
  },
  litigation_privilege: {
    id: 'litigation_privilege',
    label: 'Litigation Discovery / Privileged Advice',
    privilegeRisk: 'red_line_privilege',
    triggersAdm: false,
    safeBoundary: 'Requires strict AU-region isolated single-tenant hosting, enforced matter-level permission wall, verified ASCR/privilege sign-off, and partner review; never send to consumer chat or unisolated offshore APIs.',
  },
  client_filenotes_soa: {
    id: 'client_filenotes_soa',
    label: 'Client Meeting File Notes & SoA Drafts',
    privilegeRisk: 'high_conf',
    triggersAdm: true,
    safeBoundary: 'Generate structured, source-cited file notes and draft SoA commentary from consented recordings/fact-finds inside an AU or ZDR tenant; adviser or partner signs off before advice issue.',
  },
  tfn_ato_triage: {
    id: 'tfn_ato_triage',
    label: 'Client TFN / ATO Portal Triage',
    privilegeRisk: 'tfn_strict',
    triggersAdm: true,
    safeBoundary: 'Strip 8-digit and 9-digit Tax File Numbers deterministically before any LLM call under the Privacy (Tax File Number) Rule 2015; route ATO notice classification to a tax-manager approval queue.',
  },
};

export const AU_LEGAL_DATA_CLASSES = {
  tfn_ato: {
    id: 'tfn_ato',
    label: 'TFNs / ATO Notices & Client Tax Records',
    sensitivity: 'highest',
  },
  privileged_advice: {
    id: 'privileged_advice',
    label: 'Privileged Legal Advice & Matter Files',
    sensitivity: 'highest',
  },
  afsl_fact_find: {
    id: 'afsl_fact_find',
    label: 'AFSL Financial Fact-Finds & SoA Records',
    sensitivity: 'high',
  },
  deidentified_templates: {
    id: 'deidentified_templates',
    label: 'De-identified Precedent Templates Only',
    sensitivity: 'low',
  },
};

export const AU_LEGAL_VENDORS = {
  consumer_chat: {
    id: 'consumer_chat',
    label: 'Consumer Chat [Red-Line]',
    isRedLineForClientData: true,
    isOffshore: true,
  },
  commercial_zdr_offshore: {
    id: 'commercial_zdr_offshore',
    label: 'Commercial ZDR Offshore API (US / EU)',
    isRedLineForClientData: false,
    isOffshore: true,
  },
  au_region_isolated: {
    id: 'au_region_isolated',
    label: 'AU-Region Isolated Tenant (Sydney / Melbourne)',
    isRedLineForClientData: false,
    isOffshore: false,
  },
};

export const AU_LEGAL_CONTROL_CHECKS = [
  { id: 'profConfCheck', label: 'APES 110 s 114 / ASCR Rule 9 confidentiality & privilege check signed off' },
  { id: 'tfnRedaction', label: 'Automated TFN, client-name & account-number redaction prior to AI inference' },
  { id: 'matterWall', label: 'Matter-level permission wall & ethical-wall ACL enforcement in AI index' },
  { id: 'engagementDisclosure', label: 'Written client engagement letter AI & offshore disclosure clause issued' },
  { id: 'partnerSignoff', label: 'Named Australian partner, solicitor, or registered Tax/BAS Agent sign-off gate' },
];

export const AU_LEGAL_PRESETS = [
  {
    id: 'sydney_law_leap',
    label: 'Mid-Tier Sydney Law Firm (LEAP/iManage)',
    practice: 'law_firm',
    stack: 'leap_imanage',
    workflow: 'contract_precedent',
    dataClass: 'privileged_advice',
    vendor: 'au_region_isolated',
    controls: { profConfCheck: true, tfnRedaction: true, matterWall: true, engagementDisclosure: true, partnerSignoff: true },
  },
  {
    id: 'accounting_xero_bgl',
    label: 'Chartered Accounting & BAS (Xero/BGL/FYI)',
    practice: 'accounting_bas',
    stack: 'xero_bgl_fyi',
    workflow: 'tax_bas_prep',
    dataClass: 'tfn_ato',
    vendor: 'commercial_zdr_offshore',
    controls: { profConfCheck: true, tfnRedaction: false, matterWall: true, engagementDisclosure: false, partnerSignoff: true },
  },
  {
    id: 'afsl_wealth_xplan',
    label: 'AFSL Wealth Advisory (Xplan)',
    practice: 'afsl_wealth',
    stack: 'xplan_afsl',
    workflow: 'client_filenotes_soa',
    dataClass: 'afsl_fact_find',
    vendor: 'commercial_zdr_offshore',
    controls: { profConfCheck: true, tfnRedaction: false, matterWall: true, engagementDisclosure: false, partnerSignoff: true },
  },
  {
    id: 'litigation_privilege_redline',
    label: 'Commercial Litigation [Privilege Red-Line]',
    practice: 'litigation_practice',
    stack: 'litigation_ediscovery',
    workflow: 'litigation_privilege',
    dataClass: 'privileged_advice',
    vendor: 'commercial_zdr_offshore',
    controls: { profConfCheck: false, tfnRedaction: false, matterWall: false, engagementDisclosure: false, partnerSignoff: false },
  },
  {
    id: 'consumer_chatgpt_redline',
    label: 'Consumer ChatGPT Paste [Red-Line Test]',
    practice: 'accounting_bas',
    stack: 'xero_bgl_fyi',
    workflow: 'tfn_ato_triage',
    dataClass: 'tfn_ato',
    vendor: 'consumer_chat',
    controls: { profConfCheck: false, tfnRedaction: false, matterWall: false, engagementDisclosure: false, partnerSignoff: false },
  },
];

export const AU_LEGAL_STUDY_DEC_2026 = {
  checkedDate: '14 December 2026',
  source: 'https://theaiconsultancy.com.au/legal-accounting-ai-confidentiality-benchmark-australia/',
  urlsChecked: 75,
  readablePolicies: 58,
  excludedPolicies: 17,
  totals: {
    citesPrivacyAct: 48,
    citesPrivacyActPct: 83,
    citesApp8Overseas: 49,
    citesApp8OverseasPct: 84,
    namesOverseasCountries: 33,
    namesOverseasCountriesPct: 57,
    mentionsAiOrAdm: 38,
    mentionsAiOrAdmPct: 66,
    mentionsAiOrMl: 32,
    mentionsAiOrMlPct: 55,
    mentionsAdm: 27,
    mentionsAdmPct: 47,
    citesApp17_19: 0,
    citesApp17_19Pct: 0,
    citesProfConfidentiality: 13,
    citesProfConfidentialityPct: 22,
    commitsZeroTraining: 5,
    commitsZeroTrainingPct: 9,
    hasPrivilegeOrZeroTrain: 15,
    hasPrivilegeOrZeroTrainPct: 26,
    commitsAuOnshoreHosting: 3,
    commitsAuOnshoreHostingPct: 5,
  },
  segments: [
    {
      segment: 'National & Top-Tier AU Law Firms',
      checked: 18,
      readable: 11,
      privacyActPct: 91,
      app8Pct: 91,
      namedCountriesPct: 64,
      aiOrAdmPct: 91,
      admPct: 64,
      app17Pct: 0,
      profConfPct: 45,
      zeroTrainPct: 9,
      auHostingPct: 9,
      note: 'Highest AI/ADM disclosure maturity (91% mention AI or ADM; 64% publish ADM clauses including Allens and Clayton Utz updated on 10 Dec 2026), yet only 1 of 11 (HWL Ebsworth) states both AU onshore AI hosting and a contractual zero-training ban publicly.',
    },
    {
      segment: 'Mid-Tier & NewLaw AU Firms',
      checked: 15,
      readable: 10,
      privacyActPct: 100,
      app8Pct: 100,
      namedCountriesPct: 70,
      aiOrAdmPct: 50,
      admPct: 30,
      app17Pct: 0,
      profConfPct: 20,
      zeroTrainPct: 10,
      auHostingPct: 10,
      note: '100% cite the Privacy Act and APP 8 overseas disclosure, yet only 30% include an ADM clause (Piper Alderman and TurksLegal confirm they do not run qualifying ADM; Sprintlaw discloses third-party LLM providers) and only 1/10 (LegalVision) commits to zero AI model training.',
    },
    {
      segment: 'AU Accounting, Tax & Advisory Firms',
      checked: 24,
      readable: 22,
      privacyActPct: 91,
      app8Pct: 91,
      namedCountriesPct: 64,
      aiOrAdmPct: 59,
      admPct: 45,
      app17Pct: 0,
      profConfPct: 18,
      zeroTrainPct: 9,
      auHostingPct: 0,
      note: 'Strong December 2026 ADM wave (Deloitte 10 Dec, KPMG, Grant Thornton, PKF, BlueRock 4 Dec, BDO, William Buck, Nexia, Bentleys, Vincents), yet only 18% (4/22) cite APES 110, TPB, or privilege duties publicly, only 9% (BlueRock, Standard Ledger) state zero training, and 0% commit to AU-only hosting.',
    },
    {
      segment: 'AU Legal & Accounting Software',
      checked: 18,
      readable: 15,
      privacyActPct: 53,
      app8Pct: 60,
      namedCountriesPct: 33,
      aiOrAdmPct: 67,
      admPct: 47,
      app17Pct: 0,
      profConfPct: 13,
      zeroTrainPct: 7,
      auHostingPct: 7,
      note: 'Sharp contrast across vendor stacks: Ignition states no public AI training and Class (HUB24) commits to AU hosting for User Data, while iManage and BGL SmartDocs explicitly note document processing to train internal ML/AI models and only 53% cite the Australian Privacy Act.',
    },
  ],
  verifiedLeaders: [
    { name: 'HWL Ebsworth', segment: 'Top-Tier AU Law', updated: 'Observed Dec 2026', note: 'Only policy in all 58 combining Legal Professional Privilege + AU onshore AI processing/storage + contractual zero-training ban' },
    { name: 'LegalVision', segment: 'Mid-Tier / NewLaw', updated: 'Observed Dec 2026', note: 'Stores personal info in Australia + ensures client information is not used to train any AI Technologies datasets' },
    { name: 'BlueRock', segment: 'AU Accounting & Advisory', updated: '4 December 2026', note: 'AI + ADM clauses + professional confidentiality & privilege boundary + will not train or fine-tune AI models without consent' },
    { name: 'Standard Ledger', segment: 'AU Accounting & Advisory', updated: 'Observed Dec 2026', note: 'Personal information not used to train public AI models + prohibits entering personal info into public or unapproved AI tools' },
    { name: 'Ignition', segment: 'Accounting Practice SaaS', updated: 'December 2026', note: 'Duty of confidentiality + personal data not used to train public AI datasets (internal fine-tuning on anonymised data only)' },
    { name: 'Class (HUB24)', segment: 'SMSF / Trust Software', updated: 'Observed Dec 2026', note: 'Explicitly commits that software services only host User Data containing personal information in Australia unless consented' },
  ],
};

function csvEscape(v) {
  const s = String(v ?? '').replace(/\r?\n/g, ' ');
  return /[",]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function getPresetById(id) {
  return AU_LEGAL_PRESETS.find((p) => p.id === id) || null;
}

/**
 * Validate an 8-digit or 9-digit Australian Tax File Number (TFN) using the official
 * ATO weighted Modulo-11 algorithm.
 * - 9-digit weights: [1, 4, 3, 7, 5, 8, 6, 9, 10]
 * - 8-digit weights: [10, 7, 8, 4, 6, 3, 5, 1]
 */
export function isValidAuTfnChecksum(input) {
  const digits = String(input ?? '').replace(/[\s-]/g, '');
  if (!/^\d{8,9}$/.test(digits)) return false;
  if (/^0+$/.test(digits)) return false;
  const weights = digits.length === 9
    ? [1, 4, 3, 7, 5, 8, 6, 9, 10]
    : [10, 7, 8, 4, 6, 3, 5, 1];
  let sum = 0;
  for (let i = 0; i < digits.length; i++) {
    sum += Number(digits[i]) * weights[i];
  }
  return sum % 11 === 0;
}

/**
 * Deterministic pre-inference PII redaction helper for Australian tax, accounting,
 * and legal documents (Privacy (Tax File Number) Rule 2015).
 * Masks 8-digit and 9-digit Australian TFNs (avoiding 10-digit phones and 11-digit ABNs)
 * and labelled BSB numbers.
 */
export function redactAuLegalTaxPii(text, options = {}) {
  const src = String(text ?? '');
  const requireTfnChecksum = Boolean(options.requireTfnChecksum);
  let tfn = 0;
  let bsb = 0;

  let redacted = src.replace(/(?<!\d[\s-])(?<!\d)\d{3}[\s-]?\d{3}[\s-]?\d{2,3}(?!\d)(?![\s-]\d)/g, (match) => {
    if (requireTfnChecksum && !isValidAuTfnChecksum(match)) {
      return match;
    }
    tfn += 1;
    return '[TFN_REDACTED]';
  });

  redacted = redacted.replace(/\b(BSB\s*:?\s*)(\d{3}[\s-]?\d{3})\b/gi, (_, prefix) => {
    bsb += 1;
    return `${prefix}[BSB_REDACTED]`;
  });

  return {
    redacted,
    counts: {
      tfn,
      bsb,
      total: tfn + bsb,
    },
  };
}

export function evaluateAuLegalAccountingConfidentiality(raw = {}) {
  const practice = AU_LEGAL_PRACTICES[raw.practice] || AU_LEGAL_PRACTICES.law_firm;
  const stack = AU_LEGAL_STACKS[raw.stack] || AU_LEGAL_STACKS.leap_imanage;
  const workflow = AU_LEGAL_WORKFLOWS[raw.workflow] || AU_LEGAL_WORKFLOWS.contract_precedent;
  const dataClass = AU_LEGAL_DATA_CLASSES[raw.dataClass] || AU_LEGAL_DATA_CLASSES.privileged_advice;
  const vendor = AU_LEGAL_VENDORS[raw.vendor] || AU_LEGAL_VENDORS.au_region_isolated;

  const controlsIn = raw.controls || {};
  const controls = {
    profConfCheck: Boolean(controlsIn.profConfCheck),
    tfnRedaction: Boolean(controlsIn.tfnRedaction),
    matterWall: Boolean(controlsIn.matterWall),
    engagementDisclosure: Boolean(controlsIn.engagementDisclosure),
    partnerSignoff: Boolean(controlsIn.partnerSignoff),
  };
  const passedControls = Object.values(controls).filter(Boolean).length;
  const maxControls = AU_LEGAL_CONTROL_CHECKS.length;
  const missingControls = AU_LEGAL_CONTROL_CHECKS.filter((c) => !controls[c.id]).map((c) => c.label);

  const isConsumerChatRedLine = vendor.isRedLineForClientData && dataClass.sensitivity !== 'low';
  const isPrivilegedScope = workflow.privilegeRisk === 'red_line_privilege' || dataClass.id === 'privileged_advice';
  const isPrivilegeWaiverRedLine = isPrivilegedScope && (
    vendor.id !== 'au_region_isolated' || !controls.matterWall || !controls.profConfCheck
  );
  const isRedLineBlock = isConsumerChatRedLine || isPrivilegeWaiverRedLine;

  const isAccountingOrTax = practice.id === 'accounting_bas' || practice.id === 'multi_disciplinary' || workflow.id === 'tax_bas_prep' || workflow.id === 'tfn_ato_triage' || dataClass.id === 'tfn_ato';
  const isLegal = practice.id === 'law_firm' || practice.id === 'litigation_practice' || practice.id === 'multi_disciplinary' || isPrivilegedScope || workflow.id === 'contract_precedent';
  const isAfsl = practice.id === 'afsl_wealth' || dataClass.id === 'afsl_fact_find' || stack.id === 'xplan_afsl' || workflow.id === 'client_filenotes_soa';
  const needsTfnMask = dataClass.id === 'tfn_ato' || workflow.id === 'tfn_ato_triage' || (dataClass.sensitivity !== 'low' && vendor.isOffshore);
  const needsEngagementDisclosure = dataClass.sensitivity !== 'low' && (vendor.isOffshore || isAccountingOrTax || isLegal || isAfsl);

  const criticalGaps = [];
  if (isConsumerChatRedLine) {
    criticalGaps.push('Pasting client TFNs, privileged legal advice, or AFSL records into consumer browser chat violates APES 110 s 114, TPB Code Item 6, ASCR Rule 9, and OAIC Oct 2024 AI guidance.');
  }
  if (isPrivilegeWaiverRedLine) {
    criticalGaps.push('Privileged legal advice or litigation discovery outside an AU-region isolated tenant with enforced matter-level permission walls and ASCR/privilege sign-off creates an acute Legal Professional Privilege waiver risk (Evidence Act s 118).');
  }
  if (!controls.partnerSignoff) {
    criticalGaps.push('Missing mandatory named partner, practising solicitor, registered Tax/BAS Agent, or AFSL adviser sign-off before client or ATO output.');
  }
  if (needsTfnMask && !controls.tfnRedaction) {
    criticalGaps.push('Missing automated pre-inference redaction of 8-digit/9-digit Tax File Numbers (Privacy TFN Rule 2015), client names, and account identifiers.');
  }
  if (!controls.matterWall && dataClass.sensitivity !== 'low') {
    criticalGaps.push('Missing matter-level or client-group ACL permission wall mirroring iManage, LEAP, FYI Docs, or Xplan ethical walls.');
  }
  if (needsEngagementDisclosure && !controls.engagementDisclosure) {
    criticalGaps.push('Missing written client engagement letter AI disclosure & APP 8 offshore notification (required under TPB Code Item 6 and APES 110 s 114 before disclosing client info to third-party processors).');
  }
  if (!controls.profConfCheck && dataClass.sensitivity !== 'low') {
    criticalGaps.push('Missing documented APES 110 s 114 / ASCR Rule 9 confidentiality review of practice-software AI terms and zero-training contracts.');
  }

  let severity = 'safe';
  let verdict = 'SAFE DRAFTING PILOT WITH GUARDRAILS';
  let summary = '';

  if (isRedLineBlock) {
    severity = 'block';
    verdict = 'RED-LINE BLOCK';
    if (isConsumerChatRedLine && isPrivilegeWaiverRedLine) {
      summary = 'Hard stop on two grounds: consumer chat must never receive confidential Australian client files, and privileged legal advice must stay strictly inside an AU-region isolated tenant with matter-level permission walls.';
    } else if (isConsumerChatRedLine) {
      summary = `Hard stop: pasting ${dataClass.label.toLowerCase()} into consumer browser chat breaches professional confidentiality duties (APES 110 s 114 / TPB Item 6 / ASCR Rule 9) and OAIC guidance. Migrate to an AU-region isolated tenant or signed commercial ZDR API first.`;
    } else {
      summary = 'Hard stop: privileged legal advice or litigation discovery requires an AU-region isolated tenant, enforced matter-level permission walls, and signed ASCR/privilege controls before any AI indexing to prevent privilege waiver under Evidence Act s 118.';
    }
  } else if (criticalGaps.length > 0 || passedControls < 4) {
    severity = 'high';
    verdict = 'HIGH RISK - FIX CONTROLS FIRST';
    summary = `${workflow.label} on ${stack.label} is a strong productivity candidate, but ${criticalGaps.length || (maxControls - passedControls)} mandatory Australian confidentiality or redaction control(s) must be locked before live client matters enter the pipeline.`;
  } else {
    severity = 'safe';
    verdict = 'SAFE DRAFTING PILOT WITH GUARDRAILS';
    summary = `${workflow.label} on ${stack.label} via ${vendor.label} confirms ${passedControls}/${maxControls} Australian confidentiality controls. Ready for a bounded 50-file de-identified staging pilot with named partner or registered-agent sign-off.`;
  }

  const statutoryTriggers = [];
  if (isAccountingOrTax) {
    statutoryTriggers.push('APES 110 Code of Ethics s 114 (Confidentiality): Professional accountants must not disclose confidential client information to third-party AI vendors without client authority and verified zero-training safeguards.');
    statutoryTriggers.push('TPB Code of Professional Conduct Item 6 (Tax Agent Services Act 2009): Registered Tax and BAS Agents must obtain explicit client permission before disclosing client information (including cloud/offshore AI processing) to third parties.');
  }
  if (dataClass.id === 'tfn_ato' || workflow.id === 'tfn_ato_triage') {
    statutoryTriggers.push('Privacy (Tax File Number) Rule 2015 (Cth): Strict prohibition on unauthorised collection, use, or offshore disclosure of Tax File Numbers; strip 8-digit and 9-digit TFNs deterministically before any LLM payload.');
  }
  if (isLegal) {
    statutoryTriggers.push('Legal Professional Privilege (Evidence Act 1995 Cth s 118-119) & ASCR Rule 9: Uncontrolled disclosure of privileged advice to non-isolated AI platforms or cross-matter indexes risks waiving privilege and breaching solicitor confidentiality.');
  }
  if (isAfsl) {
    statutoryTriggers.push('ASIC Corporations Act 2001 (Cth) s 912A & Best Interests Duty: AFSL licensees must maintain auditable advice provenance, adequate technological risk controls, and verified adviser sign-off on all SoA drafts and file notes.');
  }
  if (vendor.isOffshore) {
    statutoryTriggers.push('Privacy Act 1988 (Cth) - APP 8 Cross-Border Disclosure: Offshore AI inference requires reasonable steps, written zero-data-retention contracts, and named destination countries in your public Privacy Policy and engagement letter.');
  }
  statutoryTriggers.push('Privacy Act 1988 (Cth) - APP 1.7 to 1.9 (commenced 10 Dec 2026) & APP 11.3: Disclose computer programs substantially assisting significant client/staff decisions in your Privacy Policy and enforce technical/organisational security controls.');

  const redactionRules = [];
  if (dataClass.id === 'tfn_ato') {
    redactionRules.push('Regex-mask 8-digit & 9-digit Australian Tax File Numbers (\\b\\d{3}[\\s-]?\\d{3}[\\s-]?\\d{2,3}\\b -> [TFN_REDACTED]) and validate TFN checksum before any API call.');
    redactionRules.push('Tokenise client names, superfund member IDs, BSB/account numbers, and ATO Notice of Assessment reference numbers inside your AU database before prompt assembly.');
    redactionRules.push('Lock all GST, BAS, and depreciation math in deterministic code; models classify and extract structured fields only and write strictly to Draft workpapers.');
  } else if (dataClass.id === 'privileged_advice') {
    redactionRules.push('Keep privileged matter files strictly inside an isolated AU-region (Sydney/Melbourne) cloud tenant with zero external logging, zero training, and customer-managed encryption keys.');
    redactionRules.push('Bind every vector index chunk and prompt request to the source iManage / LEAP / Relativity Matter ID ACL so restricted or conflict-walled matters are structurally unreachable.');
    redactionRules.push('Require verbatim document/page/clause citations on every extracted point; block ungrounded statutory or case-law synthesis without lawyer verification.');
  } else if (dataClass.id === 'afsl_fact_find') {
    redactionRules.push('Strip TFNs, Centrelink CRNs, Medicare numbers, and account numbers prior to meeting-note or SoA-commentary drafting; store raw transcripts strictly inside AU storage.');
    redactionRules.push('Link every drafted file-note bullet and SoA rationale back to source fact-find timestamps so AFSL compliance audits can verify Best Interests Duty evidence.');
    redactionRules.push('Enforce named Authorised Representative approval in Xplan/AdviserLogic before any client-facing summary or advice document is issued.');
  } else {
    redactionRules.push('Maintain a strict pre-flight DLP regex guard that rejects any uploaded template accidentally containing a TFN, client ABN, client name, or privileged matter header.');
    redactionRules.push('Keep precedent outputs strictly in Draft Word/DMS format for partner review with version tracking.');
  }

  const engagementClauseTxt = [
    'AUSTRALIAN CLIENT ENGAGEMENT LETTER - AI & DATA PROCESSING DISCLOSURE CLAUSE (DEC 2026)',
    'Source: https://theaiconsultancy.com.au/legal-accounting-ai-confidentiality-benchmark-australia/',
    'Operational governance template only (not formal legal advice). Review with your Australian professional indemnity insurer, managing partner, or legal counsel before inserting into engagement letters.',
    '',
    `Practice Profile:    ${practice.label}`,
    `Core Practice Stack: ${stack.label}`,
    `Target Workflow:     ${workflow.label}`,
    `Data Sensitivity:    ${dataClass.label}`,
    `AI Vendor Posture:   ${vendor.label}`,
    `Assessment Result:   ${verdict} (${passedControls}/${maxControls} controls confirmed)`,
    '',
    '--- DRAFT ENGAGEMENT LETTER CLAUSE (ADAPT TO YOUR PRACTICE) ---',
    '',
    'X. USE OF APPROVED ARTIFICIAL INTELLIGENCE & CLOUD AUTOMATION TOOLS',
    '',
    'X.1 Approved Technology Assistance',
    'To deliver our services accurately and efficiently, we may use approved enterprise software and artificial intelligence ("AI") tools to assist our personnel with document classification, workpaper preparation, drafting, and administrative review. All substantive advice, lodgements, and legal or financial sign-offs remain reviewed and approved by a qualified Australian practitioner at our firm.',
    '',
    'X.2 Confidentiality, Privilege & Zero Model Training',
    `We handle your records in accordance with the Privacy Act 1988 (Cth) and our professional confidentiality duties (${practice.id === 'accounting_bas' ? 'APES 110 s 114 and the Tax Practitioners Board Code of Professional Conduct Item 6' : practice.id === 'afsl_wealth' ? 'Corporations Act 2001 AFSL licensee obligations and Privacy Act APPs' : 'Australian Solicitors\' Conduct Rules Rule 9 and Legal Professional Privilege protections'}). We strictly prohibit our staff from entering your confidential information into public or consumer AI chat tools. Approved enterprise AI tools are engaged only under written commercial terms prohibiting the use of your data to train or fine-tune external or public AI models.`,
    '',
    'X.3 Data Location, Redaction & Overseas Disclosure (APP 8 & TPB Code Item 6)',
    vendor.isOffshore
      ? 'Where an approved enterprise AI or cloud subprocessor operates infrastructure outside Australia (including [insert verified countries, e.g., United States / European Union / Singapore]), we strip unnecessary direct identifiers (including Tax File Numbers under the Privacy (Tax File Number) Rule 2015) prior to processing, enforce matter-level access controls, and maintain written zero-data-retention security terms.'
      : 'Approved AI workflows for your matters operate inside our isolated Australian cloud tenant (Sydney/Melbourne regions) with matter-level access controls and pre-inference redaction of unnecessary sensitive identifiers (including Tax File Numbers).',
    '',
    'X.4 Client Direction / Opt-Out',
    'By signing this Engagement Letter, you authorise our use of approved, zero-training enterprise AI tools under the safeguards set out above. You may notify us in writing at any time if you direct that specific privileged or sensitive matters be excluded from AI-assisted tools, and we will flag those matters accordingly inside our practice management system.',
    '',
    '--- ENGINEERING & GOVERNANCE PRE-CHECKS BEFORE ACTIVATING ---',
    ...redactionRules.map((r, i) => `${i + 1}. ${r}`),
    '',
    'OUTSTANDING GAPS TO RESOLVE FIRST:',
    ...(criticalGaps.length ? criticalGaps.map((g, i) => `${i + 1}. ${g}`) : ['1. All five core controls confirmed. Complete a 50-file de-identified staging audit before live client rollout.']),
  ].join('\n');

  const regHeader = ['Control ID', 'Australian Standard / Statutory Reference', 'Control Requirement', 'Current Status', 'Required Engineering / Practice Action', 'Owner'];
  const regRows = [
    ['LA-01', 'APES 110 s 114 / ASCR Rule 9', 'Confidentiality & vendor AI-training contract verification', isConsumerChatRedLine ? 'RED-LINE BLOCK' : (controls.profConfCheck ? 'CONFIRMED' : 'ACTION REQUIRED'), 'Audit every practice-software AI add-on (incl. LEAP/iManage/BGL/FYI/Xero/MYOB) for written zero-training & zero-retention terms', '[Managing Partner / Risk Lead]'],
    ['LA-02', 'Privacy (TFN) Rule 2015 & APP 11.3', 'Automated pre-inference TFN, client-name & identifier redaction', controls.tfnRedaction ? 'CONFIRMED' : 'ACTION REQUIRED', redactionRules[0], '[Lead Engineer]'],
    ['LA-03', 'Evidence Act s 118 (Privilege) & Ethical Walls', 'Matter-level permission wall & AU-region tenant isolation', isPrivilegeWaiverRedLine ? 'RED-LINE BLOCK' : (controls.matterWall ? 'CONFIRMED' : 'ACTION REQUIRED'), stack.integrationGuard, '[IT Security / Practice Manager]'],
    ['LA-04', 'TPB Code Item 6 & Privacy Act APP 8', 'Written client engagement letter AI & offshore disclosure clause', controls.engagementDisclosure ? 'CONFIRMED' : 'ACTION REQUIRED', 'Issue updated engagement letter clause naming approved AI safeguards, overseas countries (if any), and client opt-out path', '[Partner / Compliance Lead]'],
    ['LA-05', 'Privacy Act APP 1.7-1.9 (10 Dec 2026)', 'Public Privacy Policy ADM review & internal AI register', 'REVIEW QUARTERLY', 'Log every firm AI workflow and publish plain-English APP 1.8 wording wherever computer programs substantially assist significant decisions', '[Privacy Officer]'],
    ['LA-06', 'ASIC s 912A / Professional Supervision', 'Named partner, solicitor, Tax/BAS Agent, or AFSL adviser sign-off', controls.partnerSignoff ? 'CONFIRMED' : 'ACTION REQUIRED', 'Enforce Draft-only writes with verbatim source citations and immutable user-ID approval logs', '[Practice Partner / Responsible Manager]'],
    ['LA-07', 'Operational QA & Rollback', '50-file de-identified staging regression & zero-hallucination check', severity === 'safe' ? 'READY FOR STAGING' : 'HOLD', `Benchmark citation accuracy, TFN masking, and ACL isolation across 50 historical ${stack.label} files before live cutover`, '[Engineer + Manager]'],
  ];
  const controlRegisterCsv = [regHeader, ...regRows].map((r) => r.map(csvEscape).join(',')).join('\n') + '\n';

  const studyDatasetJson = JSON.stringify({
    name: 'Australian Law & Accounting Firm AI Confidentiality, APES 110 & Legal Privilege Benchmark (14 December 2026)',
    version: '1.0.0',
    checkedDate: '2026-12-14',
    source: 'https://theaiconsultancy.com.au/legal-accounting-ai-confidentiality-benchmark-australia/',
    licence: 'CC-BY-4.0 (observational static-HTML body-only scan; never alleges non-compliance)',
    study: AU_LEGAL_STUDY_DEC_2026,
  }, null, 2);

  return {
    verdict,
    severity,
    summary,
    practice,
    stack,
    workflow,
    dataClass,
    vendor,
    controls,
    passedControls,
    maxControls,
    missingControls,
    criticalGaps,
    statutoryTriggers,
    redactionRules,
    isRedLineBlock,
    engagementClauseTxt,
    controlRegisterCsv,
    studyDatasetJson,
  };
}

export function generateEngagementClauseTxt(raw = {}) {
  return evaluateAuLegalAccountingConfidentiality(raw).engagementClauseTxt;
}

export function buildLegalControlRegisterCsv(raw = {}) {
  return evaluateAuLegalAccountingConfidentiality(raw).controlRegisterCsv;
}
