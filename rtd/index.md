# au-legal-accounting-ai-audit (MIT CLI & ES Module)

Zero-dependency Node.js 18+ CLI and ES module for deterministic **Australian Law, Accounting & AFSL AI Confidentiality, APES 110 s 114, TPB Code Item 6, Legal Professional Privilege (Evidence Act 1995 Cth s 118-119), ASCR Rule 9, and Privacy Act 1988 (APP 8 / APP 1.7-1.9 / TFN Rule 2015)** boundary auditing, pre-inference ATO TFN Modulo-11 validation & redaction, engagement letter AI clause drafting, and 7-control CSV governance registers.

- Interactive Browser Checker & 14 Dec 2026 58-Policy AU Study: [theaiconsultancy.com.au/legal-accounting-ai-confidentiality-benchmark-australia/](https://theaiconsultancy.com.au/legal-accounting-ai-confidentiality-benchmark-australia/)
- Australian Accounting, Financial Advisory & Law Firm AI Guide: [theaiconsultancy.com.au/ai-for-accounting-and-legal-australia/](https://theaiconsultancy.com.au/ai-for-accounting-and-legal-australia/)
- Australian AI Governance & Privacy Act Architecture: [theaiconsultancy.com.au/ai-governance-australia/](https://theaiconsultancy.com.au/ai-governance-australia/)
- Published by: [The AI Consultancy Australia](https://theaiconsultancy.com.au/)
- npm Package: [npmjs.com/package/au-legal-accounting-ai-audit](https://www.npmjs.com/package/au-legal-accounting-ai-audit)
- Live Browser Quick Checker (GitHub Pages): [jeremy665.github.io/au-legal-accounting-ai-audit/](https://jeremy665.github.io/au-legal-accounting-ai-audit/)

## 14 December 2026 Empirical Benchmark (58 Readable Policies)

Across 58 unique readable Australian national law firm, mid-tier/NewLaw firm, accounting/tax/advisory firm, and legal/accounting software privacy policies (75 checked, four days after APP 1.7 to 1.9 commenced on 10 December 2026):

- **83% (48 / 58)** cite the *Privacy Act 1988* / APPs and **84% (49 / 58)** cite APP 8 overseas disclosure (**57%** name countries).
- **66% (38 / 58)** mention AI or ADM (**47% ADM**), yet **0% (0 / 58)** cite **APP 1.7 or APP 1.8** by clause number.
- Only **22% (13 / 58)** cite legal professional privilege, APES 110, or TPB confidentiality duties publicly.
- Only **9% (5 / 58)** state an explicit zero-AI-training commitment (HWL Ebsworth, LegalVision, BlueRock, Standard Ledger, Ignition).
- Only **5% (3 / 58)** commit publicly to Australian onshore data hosting (HWL Ebsworth, LegalVision, Class / HUB24).

## CLI Usage

```bash
npx au-legal-accounting-ai-audit --preset sydney_law_leap
npx au-legal-accounting-ai-audit --preset accounting_xero_bgl --clause > engagement-ai-clause.txt
npx au-legal-accounting-ai-audit --preset sydney_law_leap --csv > apes110-privilege-controls.csv
npx au-legal-accounting-ai-audit --redact "Client TFN 123 456 782, BSB 062-000, ABN 51 824 753 556"
npx au-legal-accounting-ai-audit --check-tfn "123 456 782"
npx au-legal-accounting-ai-audit --study --json
```
