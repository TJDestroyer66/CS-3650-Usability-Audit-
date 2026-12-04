# StudyFlow Phase 3 — Accessibility Audit Checklist

**Target:** WCAG 2.1 Level AA  
**Automated evaluation:** WAVE browser extension in Microsoft Edge  
**Evaluation scope:** Dashboard and the other primary StudyFlow navigation views (All Tasks, Upcoming, Overdue, Completed, and My Progress), as reported by the project author.

## Automated evaluation record

- **Tool:** WAVE Evaluation Tool browser extension
- **Browser:** Microsoft Edge
- **Date:** December 4, 2026
- **Pages/views:** Dashboard and primary navigation views listed above
- **Dashboard result after remediation:** 0 errors, 0 contrast errors, 41 alerts, AIM score 9.4/10
- **Other views:** User reports no WAVE errors on the other primary views. Individual per-view result screenshots/counts were not supplied for this report.
- **Alerts reviewed:** One same-page-link alert; the link was activated and navigated to the Dashboard as intended. Forty very-small-text alerts remained; these are WAVE alerts requiring human review, not automatically confirmed WCAG failures.
- **Screen recording:** Author reports successfully recording the StudyFlow walkthrough; the recording should be attached separately to the course submission if requested.
- **Browser zoom:** Author reports that browser zoom worked and the interface remained usable. Exact zoom percentage was not provided; formal 200% text-resize compliance is therefore not claimed.

## Findings

| ID | Finding | Result | Evidence / action |
|---|---|---|---|
| A-01 | WAVE automated errors | 0 on the dashboard after remediation | WAVE Details panel screenshot supplied by project author |
| A-02 | WAVE contrast errors | Reduced from 8 to 0 on the dashboard | Contrast-related CSS colors were darkened; WAVE rerun showed 0 contrast errors |
| A-03 | Broken same-page link alert | Alert remains; link manually activated and returned to Dashboard | Author reports the link works. Confirm the target/anchor relationship in source if possible |
| A-04 | Very small text alerts | 40 alerts remain | Review text at normal viewing size and at 200% zoom; do not classify alerts as failures without checking the affected text |
| A-05 | Other primary navigation views | Author reports no WAVE errors | Per-view screenshots/counts were not included; document this as author-reported rather than independently verified here |

## Manual WCAG checks

The following are **not documented as completed** by the evidence supplied for this package. The author reports a successful browser-zoom check and a successful screen recording, but the exact zoom percentage was not provided. Complete any remaining checks before making a full WCAG 2.1 AA conformance claim.

| WCAG area / check | Status | Evidence needed |
|---|---|---|
| Keyboard-only operation of both core workflows | Not tested / not documented | Record tab order, activation, visible focus, and completion of both workflows |
| No keyboard trap and logical focus order | Not tested / not documented | Record keyboard walkthrough |
| Screen-reader names, roles, values, and status announcements | Not tested / not documented | Record assistive technology and observed output |
| Browser zoom / text resize | Author-reported successful zoom check; exact percentage not provided | If claiming WCAG 2.1 SC 1.4.4, retain evidence at 200% showing no loss of content/function |
| 320 CSS px reflow | Not tested / not documented | Screenshot or notes showing no unnecessary horizontal scrolling |
| Form labels and validation/error association | Not tested / not documented | Test invalid and valid form submission |
| Non-text contrast for controls and meaningful graphics | Not tested / not documented | Manual review of applicable controls/indicators |
| Text spacing and reduced motion | Not tested / not documented | Apply WCAG text-spacing overrides and reduced-motion setting where applicable |

## Interpretation and limitations

WAVE is an automated evaluation aid; zero automated errors does not establish complete WCAG 2.1 AA conformance. WAVE alerts require human review. The Dashboard AIM score is a WAVE summary score, not a WCAG conformance percentage. The reported 40 very-small-text alerts and one same-page-link alert are disclosed rather than hidden. The same-page link was manually activated and reportedly returned to the Dashboard as intended.

Do not describe the entire prototype as “WCAG 2.1 AA compliant” based only on these automated results. A defensible statement is: **“WAVE detected zero errors and zero contrast errors on the evaluated Dashboard after remediation. The author reports no WAVE errors on the other primary views. One same-page-link alert was manually activated and worked as intended; 40 very-small-text alerts remain for human review. Additional manual WCAG checks are documented as not tested/not evidenced.”**
