#!/usr/bin/env node
import {
  AU_LEGAL_PRACTICES,
  AU_LEGAL_STACKS,
  AU_LEGAL_WORKFLOWS,
  AU_LEGAL_DATA_CLASSES,
  AU_LEGAL_VENDORS,
  AU_LEGAL_PRESETS,
  AU_LEGAL_STUDY_DEC_2026,
  evaluateAuLegalAccountingConfidentiality,
  getPresetById,
  isValidAuTfnChecksum,
  redactAuLegalTaxPii,
} from '../src/index.js';

const args = process.argv.slice(2);

function getFlag(name, fallback = undefined) {
  const idx = args.indexOf(`--${name}`);
  if (idx === -1) return fallback;
  const next = args[idx + 1];
  if (!next || next.startsWith('--')) return true;
  return next;
}

const hasFlag = (name) => args.includes(`--${name}`);

if (hasFlag('help') || hasFlag('h') || args.length === 0) {
  console.log(`au-legal-accounting-ai-audit v1.0.0
Zero-dependency Australian Law, Accounting & AFSL AI Confidentiality, APES 110 s 114,
TPB Code Item 6, Legal Professional Privilege (Evidence Act s 118), ASCR Rule 9, and
Privacy Act APP 8 / APP 1.7-1.9 / TFN Rule 2015 boundary checker, ATO TFN Modulo-11
validator & redactor, engagement letter clause builder, 7-control CSV register exporter,
and 14 December 2026 58-policy Australian study.
Interactive browser version: https://theaiconsultancy.com.au/legal-accounting-ai-confidentiality-benchmark-australia/

Usage:
  au-legal-accounting-ai-audit --preset sydney_law_leap
  au-legal-accounting-ai-audit --practice accounting_bas --stack xero_bgl_fyi --workflow tax_bas_prep --data tfn_ato --vendor commercial_zdr_offshore
  au-legal-accounting-ai-audit --preset accounting_xero_bgl --clause > engagement-ai-clause.txt
  au-legal-accounting-ai-audit --preset sydney_law_leap --csv > apes110-privilege-controls.csv
  au-legal-accounting-ai-audit --redact "Client TFN 123 456 782, BSB 062-000, ABN 51 824 753 556"
  au-legal-accounting-ai-audit --check-tfn "123 456 782"
  au-legal-accounting-ai-audit --study [--json]

Options:
  --preset <id>            Load a preset: ${AU_LEGAL_PRESETS.map((p) => p.id).join(' | ')}
  --practice <id>          ${Object.keys(AU_LEGAL_PRACTICES).join(' | ')}
  --stack <id>             ${Object.keys(AU_LEGAL_STACKS).join(' | ')}
  --workflow <id>          ${Object.keys(AU_LEGAL_WORKFLOWS).join(' | ')}
  --data <id>              ${Object.keys(AU_LEGAL_DATA_CLASSES).join(' | ')}
  --vendor <id>            ${Object.keys(AU_LEGAL_VENDORS).join(' | ')}
  --prof-conf              Mark APES 110 s 114 / ASCR Rule 9 review as confirmed
  --tfn-redaction          Mark automated pre-inference TFN/identifier redaction as confirmed
  --matter-wall            Mark matter-level ACL & ethical-wall enforcement as confirmed
  --engagement-disclosure  Mark written client engagement letter AI/APP 8 clause as confirmed
  --partner-signoff        Mark named partner/solicitor/Tax-BAS Agent sign-off gate as confirmed
  --all-controls           Mark all 5 confidentiality & privilege controls as confirmed
  --clause                 Print the draft Australian Client Engagement Letter AI disclosure clause
  --csv                    Export the 7-control APES 110 & Privilege register (LA-01 to LA-07) as CSV
  --redact <text>          Redact 8/9-digit Australian TFNs and labelled BSBs from text
  --strict-tfn             With --redact, only mask 8/9-digit numbers passing ATO Modulo-11 checksum
  --check-tfn <tfn>        Validate an 8-digit or 9-digit Australian TFN checksum (exit 0 valid / 1 invalid)
  --study                  Print the 14 Dec 2026 58-policy Australian Law & Accounting benchmark
  --json                   Output structured JSON for CI or governance pipelines
  --version                Print package version
  --help                   Show this help text
`);
  process.exit(0);
}

if (hasFlag('version') || hasFlag('v')) {
  console.log('1.0.0');
  process.exit(0);
}

const asJson = hasFlag('json');

if (hasFlag('check-tfn')) {
  const input = typeof getFlag('check-tfn') === 'string' ? getFlag('check-tfn') : '';
  const valid = isValidAuTfnChecksum(input);
  if (asJson) {
    console.log(JSON.stringify({ input, valid }, null, 2));
  } else {
    console.log(valid ? `VALID ATO TFN checksum: ${input}` : `INVALID ATO TFN checksum: ${input}`);
  }
  process.exit(valid ? 0 : 1);
}

if (hasFlag('redact')) {
  const input = typeof getFlag('redact') === 'string' ? getFlag('redact') : '';
  const out = redactAuLegalTaxPii(input, { requireTfnChecksum: hasFlag('strict-tfn') });
  if (asJson) {
    console.log(JSON.stringify(out, null, 2));
  } else {
    console.log(out.redacted);
  }
  process.exit(0);
}

if (hasFlag('study')) {
  if (asJson) {
    console.log(JSON.stringify(AU_LEGAL_STUDY_DEC_2026, null, 2));
  } else {
    const s = AU_LEGAL_STUDY_DEC_2026;
    const t = s.totals;
    console.log(`Australian Law & Accounting Firm AI Confidentiality, APES 110 & Privilege Benchmark (${s.checkedDate})`);
    console.log(`URLs Checked:                       ${s.urlsChecked} (${s.readablePolicies} readable policies, ${s.excludedPolicies} excluded)`);
    console.log(`Cites Privacy Act / APPs:           ${t.citesPrivacyAct}/${s.readablePolicies} (${t.citesPrivacyActPct}%)`);
    console.log(`Cites APP 8 Overseas Disclosure:    ${t.citesApp8Overseas}/${s.readablePolicies} (${t.citesApp8OverseasPct}%) | Names Countries: ${t.namesOverseasCountries}/${s.readablePolicies} (${t.namesOverseasCountriesPct}%)`);
    console.log(`Mentions AI or ADM:                 ${t.mentionsAiOrAdm}/${s.readablePolicies} (${t.mentionsAiOrAdmPct}%) | ADM Clause: ${t.mentionsAdm}/${s.readablePolicies} (${t.mentionsAdmPct}%)`);
    console.log(`Explicit APP 1.7-1.9 Citation:      ${t.citesApp17_19}/${s.readablePolicies} (${t.citesApp17_19Pct}%)`);
    console.log(`Cites Privilege / APES 110 / TPB:   ${t.citesProfConfidentiality}/${s.readablePolicies} (${t.citesProfConfidentialityPct}%)`);
    console.log(`Explicit Zero-AI-Training Ban:      ${t.commitsZeroTraining}/${s.readablePolicies} (${t.commitsZeroTrainingPct}%)`);
    console.log(`Commits to AU Onshore Hosting:      ${t.commitsAuOnshoreHosting}/${s.readablePolicies} (${t.commitsAuOnshoreHostingPct}%)`);
    console.log('');
    console.log('Segment Breakdown:');
    for (const seg of s.segments) {
      console.log(`  - ${seg.segment} (n=${seg.readable}): AI/ADM ${seg.aiOrAdmPct}% | ADM ${seg.admPct}% | ProfConf ${seg.profConfPct}% | Zero-Train ${seg.zeroTrainPct}% | AU Hosting ${seg.auHostingPct}%`);
    }
    console.log('');
    console.log('Verified Zero-Training / AU-Hosting Leaders:');
    for (const v of s.verifiedLeaders) {
      console.log(`  - ${v.name} [${v.segment}, ${v.updated}]: ${v.note}`);
    }
    console.log('');
    console.log(`Full interactive study: ${s.source}`);
  }
  process.exit(0);
}

const presetId = typeof getFlag('preset') === 'string' ? getFlag('preset') : null;
const preset = presetId ? getPresetById(presetId) : null;
const baseControls = preset ? { ...preset.controls } : {};
const allControls = hasFlag('all-controls');

const controls = {
  profConfCheck: allControls || hasFlag('prof-conf') || Boolean(baseControls.profConfCheck),
  tfnRedaction: allControls || hasFlag('tfn-redaction') || Boolean(baseControls.tfnRedaction),
  matterWall: allControls || hasFlag('matter-wall') || Boolean(baseControls.matterWall),
  engagementDisclosure: allControls || hasFlag('engagement-disclosure') || Boolean(baseControls.engagementDisclosure),
  partnerSignoff: allControls || hasFlag('partner-signoff') || Boolean(baseControls.partnerSignoff),
};

const result = evaluateAuLegalAccountingConfidentiality({
  practice: hasFlag('practice') ? String(getFlag('practice')) : (preset?.practice ?? 'law_firm'),
  stack: hasFlag('stack') ? String(getFlag('stack')) : (preset?.stack ?? 'leap_imanage'),
  workflow: hasFlag('workflow') ? String(getFlag('workflow')) : (preset?.workflow ?? 'contract_precedent'),
  dataClass: hasFlag('data') ? String(getFlag('data')) : (preset?.dataClass ?? 'privileged_advice'),
  vendor: hasFlag('vendor') ? String(getFlag('vendor')) : (preset?.vendor ?? 'au_region_isolated'),
  controls,
});

if (hasFlag('clause')) {
  console.log(result.engagementClauseTxt);
  process.exit(0);
}

if (hasFlag('csv')) {
  process.stdout.write(result.controlRegisterCsv);
  process.exit(0);
}

if (asJson) {
  console.log(JSON.stringify(result, null, 2));
} else {
  console.log(`Verdict:          ${result.verdict} (severity: ${result.severity})`);
  console.log(`Practice:         ${result.practice.label}`);
  console.log(`Core Stack:       ${result.stack.label}`);
  console.log(`Workflow:         ${result.workflow.label}`);
  console.log(`Data Class:       ${result.dataClass.label}`);
  console.log(`AI Vendor:        ${result.vendor.label}`);
  console.log(`Controls Passed:  ${result.passedControls}/${result.maxControls}`);
  console.log('');
  console.log(`Summary: ${result.summary}`);
  if (result.criticalGaps.length > 0) {
    console.log('');
    console.log('Critical Gaps:');
    result.criticalGaps.forEach((g, idx) => console.log(`  ${idx + 1}. ${g}`));
  }
  console.log('');
  console.log('Triggered Statutory & Professional Obligations:');
  result.statutoryTriggers.forEach((t, idx) => console.log(`  ${idx + 1}. ${t}`));
  console.log('');
  console.log('Redaction & Architecture Rules:');
  result.redactionRules.forEach((r, idx) => console.log(`  ${idx + 1}. ${r}`));
}

process.exit(result.severity === 'block' ? 2 : 0);
