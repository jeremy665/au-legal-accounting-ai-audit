import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  AU_LEGAL_PRACTICES,
  AU_LEGAL_STACKS,
  AU_LEGAL_WORKFLOWS,
  AU_LEGAL_DATA_CLASSES,
  AU_LEGAL_VENDORS,
  AU_LEGAL_CONTROL_CHECKS,
  AU_LEGAL_PRESETS,
  AU_LEGAL_STUDY_DEC_2026,
  evaluateAuLegalAccountingConfidentiality,
  getPresetById,
  isValidAuTfnChecksum,
  redactAuLegalTaxPii,
  generateEngagementClauseTxt,
  buildLegalControlRegisterCsv,
} from '../src/index.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLI = path.join(ROOT, 'bin', 'cli.js');

test('evaluateAuLegalAccountingConfidentiality marks fully controlled AU-region law firm pilot as safe', () => {
  const preset = getPresetById('sydney_law_leap');
  assert.ok(preset);
  const res = evaluateAuLegalAccountingConfidentiality(preset);
  assert.equal(res.severity, 'safe');
  assert.equal(res.verdict, 'SAFE DRAFTING PILOT WITH GUARDRAILS');
  assert.equal(res.passedControls, 5);
  assert.equal(res.maxControls, 5);
  assert.equal(res.isRedLineBlock, false);
  assert.equal(res.criticalGaps.length, 0);
  assert.ok(res.engagementClauseTxt.includes('Australian Solicitors\' Conduct Rules Rule 9'));
  assert.ok(res.controlRegisterCsv.includes('LA-01'));
  assert.ok(res.controlRegisterCsv.includes('READY FOR STAGING'));
  assert.ok(!res.engagementClauseTxt.includes('\u2014'));
});

test('evaluateAuLegalAccountingConfidentiality flags high risk for Chartered Accounting and AFSL presets missing controls', () => {
  const acc = evaluateAuLegalAccountingConfidentiality(getPresetById('accounting_xero_bgl'));
  assert.equal(acc.severity, 'high');
  assert.equal(acc.verdict, 'HIGH RISK - FIX CONTROLS FIRST');
  assert.equal(acc.passedControls, 3);
  assert.ok(acc.criticalGaps.some((g) => /Tax File Numbers/i.test(g)));
  assert.ok(acc.criticalGaps.some((g) => /TPB Code Item 6/i.test(g)));
  assert.ok(acc.statutoryTriggers.some((t) => /APES 110 Code of Ethics s 114/i.test(t)));
  assert.ok(acc.statutoryTriggers.some((t) => /Privacy \(Tax File Number\) Rule 2015/i.test(t)));

  const afsl = evaluateAuLegalAccountingConfidentiality(getPresetById('afsl_wealth_xplan'));
  assert.equal(afsl.severity, 'high');
  assert.ok(afsl.statutoryTriggers.some((t) => /ASIC Corporations Act 2001/i.test(t)));
  assert.ok(afsl.redactionRules.some((r) => /Best Interests Duty/i.test(r)));
});

test('evaluateAuLegalAccountingConfidentiality enforces RED-LINE BLOCK on privilege waiver and consumer chat', () => {
  const lit = evaluateAuLegalAccountingConfidentiality(getPresetById('litigation_privilege_redline'));
  assert.equal(lit.severity, 'block');
  assert.equal(lit.verdict, 'RED-LINE BLOCK');
  assert.equal(lit.isRedLineBlock, true);
  assert.match(lit.summary, /Evidence Act s 118/i);
  assert.ok(lit.controlRegisterCsv.includes('RED-LINE BLOCK'));

  const chat = evaluateAuLegalAccountingConfidentiality(getPresetById('consumer_chatgpt_redline'));
  assert.equal(chat.severity, 'block');
  assert.equal(chat.verdict, 'RED-LINE BLOCK');
  assert.match(chat.summary, /APES 110 s 114/i);

  const both = evaluateAuLegalAccountingConfidentiality({
    practice: 'litigation_practice',
    stack: 'litigation_ediscovery',
    workflow: 'litigation_privilege',
    dataClass: 'privileged_advice',
    vendor: 'consumer_chat',
    controls: { profConfCheck: false, tfnRedaction: false, matterWall: false, engagementDisclosure: false, partnerSignoff: false },
  });
  assert.equal(both.severity, 'block');
  assert.match(both.summary, /two grounds/i);
});

test('isValidAuTfnChecksum and redactAuLegalTaxPii validate and mask TFNs without corrupting ABNs or phones', () => {
  // 9-digit valid TFN: 1*1+2*4+3*3+4*7+5*5+6*8+7*6+8*9+2*10 = 253 = 11*23
  assert.equal(isValidAuTfnChecksum('123 456 782'), true);
  assert.equal(isValidAuTfnChecksum('123-456-782'), true);
  assert.equal(isValidAuTfnChecksum('123456783'), false);
  // 8-digit valid TFN: 1*10+2*7+3*8+4*4+5*6+6*3+7*5+7*1 = 154 = 11*14
  assert.equal(isValidAuTfnChecksum('123 456 77'), true);
  assert.equal(isValidAuTfnChecksum('12345678'), false);
  assert.equal(isValidAuTfnChecksum('000000000'), false);

  const sample = 'Client TFN 123 456 782, prior TFN 123 456 77, BSB 062-000, ABN 51 824 753 556, Mobile 0412 345 678.';
  const out = redactAuLegalTaxPii(sample);
  assert.equal(out.counts.tfn, 2);
  assert.equal(out.counts.bsb, 1);
  assert.equal(out.counts.total, 3);
  assert.ok(out.redacted.includes('[TFN_REDACTED]'));
  assert.ok(out.redacted.includes('BSB [BSB_REDACTED]'));
  assert.ok(out.redacted.includes('ABN 51 824 753 556'));
  assert.ok(out.redacted.includes('Mobile 0412 345 678'));

  const strictSample = 'Valid TFN 123 456 782 and invalid number 123 456 783.';
  const strictOut = redactAuLegalTaxPii(strictSample, { requireTfnChecksum: true });
  assert.equal(strictOut.counts.tfn, 1);
  assert.ok(strictOut.redacted.includes('Valid TFN [TFN_REDACTED]'));
  assert.ok(strictOut.redacted.includes('123 456 783'));
});

test('helper exports and 58-policy Dec 2026 study totals are internally consistent', () => {
  assert.equal(Object.keys(AU_LEGAL_PRACTICES).length, 5);
  assert.equal(Object.keys(AU_LEGAL_STACKS).length, 5);
  assert.equal(Object.keys(AU_LEGAL_WORKFLOWS).length, 5);
  assert.equal(Object.keys(AU_LEGAL_DATA_CLASSES).length, 4);
  assert.equal(Object.keys(AU_LEGAL_VENDORS).length, 3);
  assert.equal(AU_LEGAL_CONTROL_CHECKS.length, 5);
  assert.equal(AU_LEGAL_PRESETS.length, 5);

  const study = AU_LEGAL_STUDY_DEC_2026;
  assert.equal(study.urlsChecked, 75);
  assert.equal(study.readablePolicies, 58);
  assert.equal(study.excludedPolicies, 17);
  assert.equal(study.totals.citesApp17_19, 0);
  assert.equal(study.totals.commitsZeroTraining, 5);
  assert.equal(study.totals.commitsAuOnshoreHosting, 3);
  assert.equal(study.verifiedLeaders.length, 6);

  const readableSum = study.segments.reduce((acc, s) => acc + s.readable, 0);
  const checkedSum = study.segments.reduce((acc, s) => acc + s.checked, 0);
  assert.equal(readableSum, study.readablePolicies);
  assert.equal(checkedSum, study.urlsChecked);

  const opts = getPresetById('accounting_xero_bgl');
  const full = evaluateAuLegalAccountingConfidentiality(opts);
  assert.equal(generateEngagementClauseTxt(opts), full.engagementClauseTxt);
  assert.equal(buildLegalControlRegisterCsv(opts), full.controlRegisterCsv);
  assert.equal(full.controlRegisterCsv.trim().split('\n').length, 8);
});

test('CLI supports --version, --study --json, --preset, --clause, --csv, --redact, --check-tfn, and exit code 2 on red-line block', () => {
  const ver = execFileSync(process.execPath, [CLI, '--version'], { encoding: 'utf8' }).trim();
  assert.equal(ver, '1.0.0');

  const studyJson = JSON.parse(execFileSync(process.execPath, [CLI, '--study', '--json'], { encoding: 'utf8' }));
  assert.equal(studyJson.readablePolicies, 58);
  assert.equal(studyJson.totals.commitsZeroTrainingPct, 9);
  assert.equal(studyJson.totals.commitsAuOnshoreHostingPct, 5);

  const safeJson = JSON.parse(execFileSync(process.execPath, [CLI, '--preset', 'sydney_law_leap', '--json'], { encoding: 'utf8' }));
  assert.equal(safeJson.severity, 'safe');
  assert.equal(safeJson.passedControls, 5);

  const clauseOut = execFileSync(process.execPath, [CLI, '--preset', 'accounting_xero_bgl', '--clause'], { encoding: 'utf8' });
  assert.ok(clauseOut.includes('AUSTRALIAN CLIENT ENGAGEMENT LETTER'));
  assert.ok(clauseOut.includes('APES 110 s 114'));

  const csvOut = execFileSync(process.execPath, [CLI, '--preset', 'sydney_law_leap', '--csv'], { encoding: 'utf8' });
  assert.equal(csvOut.trim().split('\n').length, 8);
  assert.ok(csvOut.includes('LA-03'));

  const redactJson = JSON.parse(execFileSync(process.execPath, [CLI, '--redact', 'TFN 123 456 782 BSB 062-000', '--json'], { encoding: 'utf8' }));
  assert.equal(redactJson.counts.total, 2);

  const tfnValid = spawnSync(process.execPath, [CLI, '--check-tfn', '123 456 782'], { encoding: 'utf8' });
  assert.equal(tfnValid.status, 0);
  const tfnInvalid = spawnSync(process.execPath, [CLI, '--check-tfn', '123 456 783'], { encoding: 'utf8' });
  assert.equal(tfnInvalid.status, 1);

  const redlineRun = spawnSync(process.execPath, [CLI, '--preset', 'litigation_privilege_redline', '--json'], { encoding: 'utf8' });
  assert.equal(redlineRun.status, 2);
  const redlineParsed = JSON.parse(redlineRun.stdout);
  assert.equal(redlineParsed.severity, 'block');
});
