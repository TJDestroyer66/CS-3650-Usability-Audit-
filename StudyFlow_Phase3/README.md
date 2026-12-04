# StudyFlow Phase 3 — Submission Package

This folder contains the Phase 3 prototype, accessibility audit evidence, usability study materials/results, and verification report.

## Package contents

- `phase3_prototype/` — runnable HTML/CSS/JavaScript prototype.
- `accessibility_audit/audit_checklist.md` — WCAG-oriented audit checklist, findings, and manual-test status.
- `accessibility_audit/audit_results.md` — WAVE results before and after contrast remediation.
- `usability_testing/test_protocol.md` — Phase 3 moderated usability protocol.
- `usability_testing/participant_observation_notes.md` — reconstructed, anonymized observation summaries for P01–P03 based on supplied task results.
- `usability_testing/participant_data_template.csv` — populated anonymized task-level data for P01–P03. Task-specific times are blank because only combined session times were provided.
- `usability_testing/sus_responses_template.csv` — raw SUS responses and calculated scores for P01–P03.
- `usability_testing/sus_survey.html` — SUS questionnaire.
- `usability_testing/results_analysis.md` — descriptive summary of Phase 3 results.
- `Phase3_Verification_Report.md` — complete draft verification report with results, limitations, and post-mortem reflections.

## Project links

- **GitHub repository:** https://github.com/TJDestroyer66/Phase1-Usability-Audit-
- **Phase 3 hosted prototype:** Not yet deployed. The existing GitHub Pages link points to the earlier prototype; publish this Phase 3 `phase3_prototype/` build before listing a hosted URL.

## Run the prototype

Open `phase3_prototype/index.html` in Edge, Chrome, or Firefox. Task data is stored in the browser's `localStorage`. Use **Reset demo data** before each usability session.

## Key Phase 3 results

- Participants: 3
- Both tasks completed by all 3 participants
- Mean combined time for both tasks: 3:30
- Mean combined errors: 1.0 per participant
- Mean SUS: 86.67/100
- Mean SEQ: Create Task 5.93/7; Find and Complete 6.03/7
- Dashboard WAVE contrast errors: 8 initially, 0 after CSS remediation
- Dashboard WAVE errors after remediation: 0
- Dashboard WAVE alerts: 41 (1 same-page-link alert manually activated and reported working; 40 very-small-text alerts remain disclosed)
- Manual keyboard check: author reports navigating the primary navigation with the keyboard and opening the main views successfully; supplied screenshots show visible focus on the selected navigation item.
- Other manual checks (screen reader, 200% resize, 320 CSS px reflow, text spacing, and reduced motion) remain undocumented.

## Before submitting

1. Confirm the report's author, course, instructor, and submission date fields if your instructor expects them; none were supplied in the source package.
2. The GitHub repository URL is listed above. Create or update the GitHub Pages deployment for the new Phase 3 prototype, then replace the deployment note above with its verified public URL.
3. If the assignment requires a PDF, export `Phase3_Verification_Report.md` to PDF after any final edits.
4. Complete any remaining manual accessibility checks required by your rubric. The keyboard-navigation walkthrough is now documented, but the report does not claim full WCAG 2.1 AA conformance because other checks remain undocumented.
5. Keep participant data anonymized. Do not publish names, signed consent forms, or recordings.

## Important interpretation

The Phase 1 work evaluated an Amazon checkout flow, while Phase 3 evaluated StudyFlow. The report explicitly treats these as different systems and does not claim a direct same-product before/after comparison. Phase 2 StudyFlow A/B results are included as intermediate evidence.

## Additional accessibility evidence update

The author reports that the StudyFlow walkthrough was successfully screen-recorded and that browser zoom was tested successfully, with the interface continuing to work. The screen recording itself is not embedded in this ZIP; submit the video separately if your instructor requires it. The exact zoom percentage was not provided, so this package does not claim a verified WCAG 2.1 200% text-resize test. See `accessibility_audit/audit_results.md` and `accessibility_audit/audit_checklist.md`.
