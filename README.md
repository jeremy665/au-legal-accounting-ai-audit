# au-legal-accounting-ai-audit

Zero-dependency MIT CLI and Node.js ES module for deterministic **Australian Law, Accounting & AFSL AI Confidentiality, APES 110 s 114, TPB Code Item 6, Legal Professional Privilege (Evidence Act 1995 Cth s 118-119), ASCR Rule 9, and Privacy Act 1988 (APP 8 / APP 1.7-1.9 / TFN Rule 2015)** boundary screening, pre-inference ATO TFN Modulo-11 validation and redaction, client engagement letter AI disclosure clause drafting, 7-control CSV registers, and the **14 December 2026 58-policy Australian legal and accounting benchmark study**.

Built to accompany the interactive browser benchmark and full 58-policy Australian study at [theaiconsultancy.com.au/legal-accounting-ai-confidentiality-benchmark-australia/](https://theaiconsultancy.com.au/legal-accounting-ai-confidentiality-benchmark-australia/).

## Why this exists

Australian law firms, chartered accounting and BAS practices, and AFSL wealth advisory licensees carry strict statutory and professional confidentiality duties well beyond general commercial Privacy Act rules: **APES 110 Code of Ethics s 114**, **Tax Practitioners Board (TPB) Code of Professional Conduct Item 6**, the **Privacy (Tax File Number) Rule 2015**, **Australian Solicitors' Conduct Rules (ASCR Rule 9)**, **Legal Professional Privilege** under s 118-119 of the *Evidence Act 1995 (Cth)*, and **ASIC Corporations Act 2001 s 912A**.

In our **14 December 2026 body-only static-HTML scan of 75 Australian national law firms, mid-tier/NewLaw firms, accounting/tax/advisory firms, and legal/accounting practice software platforms** (58 readable public policies, four days after Privacy Act APP 1.7 to 1.9 commenced on 10 December 2026):

- **83% (48 / 58)** cited the *Privacy Act 1988* or APPs and **84% (49 / 58)** cited APP 8 overseas disclosure (**57%** named destination countries).
- **66% (38 / 58)** mentioned AI or automated decision-making (**47% ADM**), led by national law firms (**91%**) and accounting networks (**59%**), yet **0 / 58 (0%)** cited **APP 1.7 or APP 1.8** by clause number.
- Only **22% (13 / 58)** publicly cited legal professional privilege, APES 110, or TPB confidentiality duties in their privacy policy.
- Only **9% (5 / 58)** published an explicit **zero-AI-training** commitment (HWL Ebsworth, LegalVision, BlueRock, Standard Ledger, Ignition).
- Only **5% (3 / 58)** committed publicly to **Australian onshore data hosting** (HWL Ebsworth, LegalVision, Class / HUB24).
- Inside the practice software tier (15 readable platforms), two major platforms (**iManage** and **BGL SmartDocs**) explicitly noted in their public notices that documents may be processed to train internal ML/AI models, underlining why partners must audit signed enterprise DPA opt-outs rather than assuming zero-training defaults.

## Quick start (npx / CLI)

```bash
# 1. Audit a Sydney mid-tier law firm LEAP/iManage workflow on an AU-region isolated tenant
npx au-legal-accounting-ai-audit --preset sydney_law_leap

# 2. Audit a Chartered Accounting & BAS Xero/BGL/FYI workflow and export a draft engagement letter AI clause
npx au-legal-accounting-ai-audit --preset accounting_xero_bgl --clause > engagement-ai-clause.txt

# 3. Export the 7-control APES 110 & Privilege register CSV (LA-01 through LA-07)
npx au-legal-accounting-ai-audit --preset sydney_law_leap --csv > apes110-privilege-controls.csv

# 4. Run a red-line test (returns exit code 2 on privilege waiver or consumer chat block)
npx au-legal-accounting-ai-audit --preset litigation_privilege_redline --json
npx au-legal-accounting-ai-audit --preset consumer_chatgpt_redline --json

# 5. Deterministically mask Australian TFNs & BSBs (without touching 11-digit ABNs or mobile numbers)
npx au-legal-accounting-ai-audit --redact "Client TFN 123 456 782, BSB 062-000, ABN 51 824 753 556"

# 6. Validate an 8-digit or 9-digit Australian TFN checksum (official ATO Modulo-11)
npx au-legal-accounting-ai-audit --check-tfn "123 456 782"

# 7. Print the 14 December 2026 58-policy Australian legal & accounting benchmark (supports --json)
npx au-legal-accounting-ai-audit --study
```

## ES Module API

```js
import {
  evaluateAuLegalAccountingConfidentiality,
  redactAuLegalTaxPii,
  isValidAuTfnChecksum,
  getPresetById,
  AU_LEGAL_STUDY_DEC_2026,
} from 'au-legal-accounting-ai-audit';

const report = evaluateAuLegalAccountingConfidentiality({
  practice: 'accounting_bas',
  stack: 'xero_bgl_fyi',
  workflow: 'tax_bas_prep',
  dataClass: 'tfn_ato',
  vendor: 'commercial_zdr_offshore',
  controls: {
    profConfCheck: true,
    tfnRedaction: false,
    matterWall: true,
    engagementDisclosure: false,
    partnerSignoff: true,
  },
});

console.log(report.severity);          // 'high' ('safe' | 'high' | 'block')
console.log(report.verdict);           // 'HIGH RISK - FIX CONTROLS FIRST'
console.log(report.statutoryTriggers); // APES 110 s 114, TPB Code Item 6, TFN Rule 2015, APP 8, APP 1.7-1.9
console.log(report.redactionRules);    // TFN masking, tokenisation, deterministic GST/BAS math rules

const clean = redactAuLegalTaxPii('Client TFN 123 456 782, BSB 062-000, ABN 51 824 753 556');
console.log(clean.redacted);           // 'Client TFN [TFN_REDACTED], BSB [BSB_REDACTED], ABN 51 824 753 556'
console.log(isValidAuTfnChecksum('123 456 782')); // true
```

## December 2026 Australian legal & accounting benchmark (58 readable policies)

| Australian Legal / Accounting Segment | Readable | Privacy Act | APP 8 (Named) | AI or ADM (ADM) | APP 1.7 Cite | Priv/APES/TPB | Zero-Training | AU Onshore |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **National & Top-Tier AU Law Firms** | 11 | 91% | 91% (64%) | 91% (64%) | 0% | 45% | 9% | 9% |
| **Mid-Tier & NewLaw AU Firms** | 10 | 100% | 100% (70%) | 50% (30%) | 0% | 20% | 10% | 10% |
| **AU Accounting, Tax & Advisory Firms** | 22 | 91% | 91% (64%) | 59% (45%) | 0% | 18% | 9% | 0% |
| **AU Legal & Accounting Software** | 15 | 53% | 60% (33%) | 67% (47%) | 0% | 13% | 7% | 7% |
| **Combined Sample (14 Dec 2026, 75 checked)** | **58** | **83%** | **84% (57%)** | **66% (47%)** | **0%** | **22%** | **9%** | **5%** |

*Observational static-HTML snapshot (14 December 2026); never alleges statutory or ethical non-compliance. Operational governance and engineering helper only, not formal legal, ethical, or AFSL advice.*

## Statutory and professional references

- **APES 110 Code of Ethics for Professional Accountants**, s 114 (Confidentiality)
- *Tax Agent Services Act 2009 (Cth)*, **TPB Code of Professional Conduct Item 6**
- *Privacy (Tax File Number) Rule 2015 (Cth)*
- *Evidence Act 1995 (Cth)*, **s 118-119** (Legal Professional Privilege) & **Australian Solicitors' Conduct Rules (ASCR Rule 9)**
- *Privacy Act 1988 (Cth)*: **APP 8** (cross-border disclosure), **APP 11.3** (security), and **APP 1.7 to 1.9** (Automated Decision-Making disclosures, commenced 10 December 2026)
- *Corporations Act 2001 (Cth)*, **s 912A** & Best Interests Duty (AFSL licensees)

## Links and resources

- Interactive Browser Benchmark & 14 Dec 2026 58-Policy AU Legal & Accounting Study: [theaiconsultancy.com.au/legal-accounting-ai-confidentiality-benchmark-australia/](https://theaiconsultancy.com.au/legal-accounting-ai-confidentiality-benchmark-australia/)
- Australian Accounting, Financial Advisory & Law Firm AI Workflow Guide: [theaiconsultancy.com.au/ai-for-accounting-and-legal-australia/](https://theaiconsultancy.com.au/ai-for-accounting-and-legal-australia/)
- Australian AI Governance & Privacy Act Architecture Guide: [theaiconsultancy.com.au/ai-governance-australia/](https://theaiconsultancy.com.au/ai-governance-australia/)
- Documentation & Live Browser Checker (GitHub Pages): [jeremy665.github.io/au-legal-accounting-ai-audit/](https://jeremy665.github.io/au-legal-accounting-ai-audit/)
- Sibling MIT Packages: [au-health-ndis-ai-privacy](https://jeremy665.github.io/au-health-ndis-ai-privacy/) | [au-app-adm-checker](https://jeremy665.github.io/au-app-adm-checker/) | [au-ai-agency-tco](https://jeremy665.github.io/au-ai-agency-tco/) | [au-gst-invoice-validator](https://jeremy665.github.io/au-gst-invoice-validator/) | [AU SMB AI Benchmark 2026](https://jeremy665.github.io/au-smb-ai-automation-benchmark-2026/)
- Published by: [The AI Consultancy Australia](https://theaiconsultancy.com.au/)

## License

MIT

<!-- tac-sprint8-p2-sync-2026-12-17 -->
## 17 December 2026 Australian AI Governance & Tooling Release

- **[AI Laws & Regulation in Australia (Dec 2026 Mapper)](https://theaiconsultancy.com.au/ai-laws-australia/)**: Free browser-local statutory applicability mapper covering the National AI Plan, Essential AI Practices, Privacy Act ss 6D-6E, APP 1.7-1.9, APP 8, ACL s 18 / ASIC Act s 12DA, Fair Work consultation, APRA CPS 230 and TGA 10 Nov 2026 CDSS guidance.
- **[Day-7 APP 1.7-1.9 One-Week Tracker (Dataset #8)](https://theaiconsultancy.com.au/app-1-7-adm-compliance-checker-australia/#week-1-tracker)**: Reproducible 17 December 2026 check of 37 screened major Australian privacy policies (84% ADM wording vs 3% explicit APP 1.7 citation) with open [CSV](https://theaiconsultancy.com.au/datasets/au-app17-week1-tracker-2026-12-17.csv) & [JSON](https://theaiconsultancy.com.au/datasets/au-app17-week1-tracker-2026-12-17.json).
- **[Microsoft 365 Copilot Pricing Australia Calculator](https://theaiconsultancy.com.au/microsoft-copilot-pricing-australia/)**: Native AUD seat cost, ATO half-cent upward 10% GST rounding, SharePoint oversharing and Bing web-search DPA guide.
- **[Open Datasets Catalog (8 Datasets, 16 CSV/JSON Files)](https://theaiconsultancy.com.au/datasets/)** & **[Zero-Auth AU Compliance MCP Server](https://theaiconsultancy.com.au/mcp-server/)**.
