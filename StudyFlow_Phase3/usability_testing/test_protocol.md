# StudyFlow Phase 3 — Summative Usability Test Protocol

## Purpose and scope
Evaluate the complete StudyFlow application using two workflows: (1) create and save a course task; (2) find an existing task and mark it complete. This is not a repeat of the Phase 2 single-page form versus wizard comparison.

**Participants:** 3–5 representative student users. **Session:** about 20–30 minutes. **Method:** moderated think-aloud. **Measures:** task success, time, observable errors, assistance, post-task SEQ (1–7), and SUS.

## Privacy and consent
Participation is voluntary. Explain purpose, notes/recordings, data use, and right to stop. Obtain consent and separate recording consent. Use participant codes P01–P05. Never publish names, signed consent forms, recordings, or identifying details. Follow instructor/institutional requirements.

## Moderator preparation
- [ ] Use the same deployed build for all participants.
- [ ] Reset local prototype data before each session.
- [ ] Confirm the seed task exists for Task 2.
- [ ] Keep browser, viewport, and device conditions consistent where feasible.
- [ ] Prepare timer and anonymized observation sheet.
- [ ] Confirm consent and recording preference.
- [ ] Do not coach or point out controls.

## Introduction
“Thank you for taking part. Today we're evaluating a student task-management application. We're testing the interface, not you. There are no right or wrong actions. Please think aloud as you work. You may stop or take a break at any time. I will take notes using a participant code. Any recording requires your separate permission.”

## Think-aloud instruction
“Please say what you're looking for, what you expect a control to do, and anything unclear. I may remind you to keep talking, but I won't tell you where to click.” Neutral reminder: “Please keep talking.”

## Task 1 — Create and save
“You have a new assignment for your Human-Computer Interaction course called ‘Accessibility Review’. Add it to StudyFlow. Use the description ‘Review the course website for accessibility issues.’ Set the due date to a date at least seven days from today and choose High priority. Finish when you believe the task has been saved.”

## Task 2 — Find and complete
“Find the task named ‘Read chapter 6’ for the Psychology course and mark it as completed. Finish when you believe its status has been updated.”

**Moderator setup:** Ensure the seed task exists before each session. If seed data changes, revise the scenario before testing and keep it consistent across participants.

## Administration and metrics
Read each task exactly. Start timing after the prompt; stop at visible terminal state. Limit each task to five minutes. After each task ask: “Overall, how easy or difficult was this task to complete?” SEQ: 1 Very difficult; 4 Neither; 7 Very easy.

Task success: 1 = independent completion; 0.5 = completion with moderator assistance; 0 = not completed. Error: observable incorrect action requiring correction, such as rejected input, wrong destination, dead activation, or action reversed. Do not count ordinary exploration. Record exact assistance and evidence. SUS is administered after both tasks.

## SUS scoring
Use the standard ten items in `sus_survey.html`, five-point response scale. Odd item contribution = response − 1. Even item contribution = 5 − response. Sum contributions × 2.5 for 0–100. SUS is not a percentage. Do not impute missing answers; incomplete records have no total.

## Analysis
With 3–5 participants, report descriptive results only: individual anonymized observations, completion, median/range time, error counts, SEQ, and SUS. Do not claim statistical significance. Discuss sample and environment limitations.


## Actual Phase 3 data entry note

Three participants (P01–P03) completed both workflows. Their task-level SEQ, error counts, assistance, combined session times, and SUS responses are recorded in the CSV files. Individual task times were not available and are left blank. The observed results are summarized in `results_analysis.md`. Do not invent participant quotes or observation notes; none were supplied.
