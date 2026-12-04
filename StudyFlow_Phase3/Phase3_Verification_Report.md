# StudyFlow Phase 3 — Verification Report

## Executive summary

StudyFlow Phase 3 is an upgraded student task-management prototype built with HTML, CSS, and JavaScript. The prototype includes a dashboard, task creation/review flow, task details, editing/deletion/completion actions, search, filters, sorting, upcoming/overdue/completed views, and a progress view.

Three participants completed the two Phase 3 usability tasks. All six task attempts were ultimately completed: three independently and three with moderator assistance. Mean SUS was 86.67/100. Mean SEQ was 5.93/7 for creating a task and 6.03/7 for finding and completing a task. Mean combined time for both tasks was 3 minutes 30 seconds per participant, with one reported error per participant on average.

For the Dashboard, WAVE initially identified eight contrast errors. After CSS color adjustments, a new WAVE evaluation showed zero errors and zero contrast errors, with an AIM score of 9.4/10. The author reports no WAVE errors on the other primary views. One same-page-link alert was activated and reportedly navigated to the Dashboard as intended. Forty very-small-text alerts remain disclosed for human review. These automated findings do not establish full WCAG 2.1 AA conformance; additional manual checks are not documented as completed.

## 1. Scope and method

The Phase 3 evaluation focused on the complete StudyFlow student task manager and two core workflows:

1. Create and save an academic task named “Accessibility Review” for Human-Computer Interaction, with the specified description, a future due date, and High priority.
2. Find the seeded “Read chapter 6” task for Psychology and mark it complete.

The usability study used task completion, errors, assistance, post-task Single Ease Question (SEQ) ratings, and the ten-item System Usability Scale (SUS). The accessibility review used the WAVE browser extension in Microsoft Edge, supplemented by manual activation of the same-page link alert, an author-reported keyboard-navigation walkthrough, a successful browser-zoom check, and a successful screen recording of the walkthrough. The exact zoom percentage was not provided.

## 2. Design evolution: Phase 1 to Phase 3

Phase 1 evaluated an existing Amazon checkout experience using usability heuristics and a WCAG-oriented accessibility audit. Phase 3 evaluates StudyFlow, a different system with a different purpose. This is not a direct before-and-after comparison of the same interface. The Phase 1 work provides an earlier design/research baseline, while Phase 2 StudyFlow testing provides intermediate evidence about the task-creation interaction.

| Area | Phase 1 baseline | Phase 2 StudyFlow evidence | Phase 3 implementation/evidence |
|---|---|---|---|
| System/context | Amazon checkout flow was audited | StudyFlow task-entry alternatives were compared | Complete StudyFlow task manager evaluated |
| Navigation/information architecture | Checkout steps and page structure were reviewed in the Amazon audit | Phase 2 focused on form A vs. wizard B, not the full sitemap | Dashboard and navigation for All Tasks, Upcoming, Overdue, Completed, and My Progress |
| Task creation | Not a StudyFlow task-creation baseline | Wizard B averaged 70.3 sec vs. 81.7 sec for form A; B had fewer errors and higher SEQ | Details → Review → Save flow; Phase 3 participants completed the create task 3/3, with 2 independent and 1 assisted |
| Error prevention/recovery | Phase 1 heuristic/WCAG audit artifacts documented checkout issues | Mean errors: A 1.5 vs. B 0.5; task success 100% for both | Phase 3 reported 3 errors across 6 task attempts; all tasks were completed, half with assistance |
| Accessibility | Phase 1 included a WCAG 2.1 AA audit of Amazon checkout; its exact findings are in the Phase 1 audit artifact | Phase 2 was an interaction comparison, not a full StudyFlow accessibility audit | WAVE Dashboard contrast errors reduced from 8 to 0; remaining alerts and untested manual checks are disclosed |
| Research outcomes | Heuristic observations and accessibility evidence from Amazon checkout | A/B study: B was about 11.4 sec faster on average, one fewer error per task on average, and mean SEQ 5.8 vs. 4.8 | Mean SUS 86.67; mean SEQ 5.93 and 6.03; three participants |

The Phase 2 values are an intermediate StudyFlow comparison, not a direct Phase 1-versus-Phase 3 measurement. Phase 1 and Phase 3 should be compared in terms of design process and evaluation coverage, not as if they measured the same product.

## 3. Prototype overview

The prototype is implemented using plain HTML, CSS, and JavaScript. It runs locally in a modern browser and stores task data in browser `localStorage`; it does not provide cloud synchronization or a production account system.

Implemented capabilities include:
- Dashboard with task totals, completion progress, focus tasks, and upcoming deadlines.
- Navigation for Dashboard, All Tasks, Upcoming, Overdue, Completed, and My Progress.
- Task creation through a Details → Review → Save flow.
- Task details, editing, deletion, and completion/status changes.
- Search by title, course, or description.
- Filters by course and priority.
- Sorting by due date, priority, or title.
- Responsive desktop, tablet, and mobile layouts.
- Keyboard focus styling, a skip link, semantic headings and labels, dialog behavior, and live status announcements.
- Seeded “Read chapter 6” Psychology task and a Reset demo data control for consistent usability sessions.

## 4. Accessibility verification

### Automated WAVE results

| Dashboard measure | Initial | After remediation |
|---|---:|---:|
| Errors | 0 | 0 |
| Contrast errors | 8 | 0 |
| Alerts | 41 | 41 |
| Features | 15 | 15 |
| Structure | 24 | 24 |
| ARIA | 85 | 86 |
| AIM score | 7.3/10 | 9.4/10 |

The eight initial contrast findings were addressed by darkening affected foreground/accent colors in the stylesheet. After reloading the prototype and rerunning WAVE, the Dashboard showed zero contrast errors.

The 41 remaining alerts were one same-page-link alert and 40 very-small-text alerts. The same-page link was activated and the author reports that it returned to the Dashboard as intended. The 40 small-text alerts are disclosed as alerts requiring human review, not treated as automatically confirmed failures. The author reports no WAVE errors on the other primary navigation views; individual page counts were not supplied. The author also reports completing a keyboard-navigation walkthrough: keyboard focus was moved through the primary navigation, the main views were opened, and navigation worked as expected. Supplied screenshots show the main views and a visible focus outline on My Progress.

### Accessibility limitations

The keyboard-navigation evidence supports the primary navigation walkthrough, and the author reports that browser zoom worked and that a screen recording of the walkthrough was successfully captured. The exact zoom percentage was not provided, so this is not presented as a verified 200% text-resize test. The evidence does not establish a complete focus-order audit of every control, dialog, or both end-to-end workflows. Screen-reader output, 320 CSS px reflow, text-spacing overrides, reduced motion, and a complete manual review of all applicable non-text contrast checks remain undocumented. Therefore, this report does not claim full WCAG 2.1 AA conformance. The detailed audit log identifies what was evaluated and what remains unverified.

## 5. Summative usability study

### Participants and task results

Three participants (P01–P03) completed both assigned tasks.

| Participant | Create success | Create errors | Create SEQ | Find/complete success | Find/complete errors | Find/complete SEQ |
|---|---:|---:|---:|---:|---:|---:|
| P01 | 0.5 assisted | 1 | 5.9 | 0.5 assisted | 1 | 6.1 |
| P02 | 1.0 independent | 0 | 6.5 | 0.5 assisted | 1 | 5.7 |
| P03 | 1.0 independent | 0 | 5.4 | 1.0 independent | 0 | 6.3 |

Task success was coded as 1 = independent completion, 0.5 = completion with moderator assistance, and 0 = not completed. The three assisted task attempts were ultimately completed after help resolving errors.

| Summary | Create task | Find and complete |
|---|---:|---:|
| Completed | 3/3 (100%) | 3/3 (100%) |
| Independent | 2/3 | 1/3 |
| Assisted | 1/3 | 2/3 |
| Mean success score | 0.83 | 0.67 |
| Errors | 1 | 2 |
| Mean SEQ | 5.93/7 | 6.03/7 |

Across both tasks, all six attempts were completed: three independently and three with assistance. Three errors were reported in total.

### Combined session time and errors

| Participant | Combined time for both tasks | Combined errors |
|---|---:|---:|
| P01 | 4:00 | 2 |
| P02 | 3:30 | 1 |
| P03 | 3:00 | 0 |
| **Mean** | **3:30** | **1.0** |

Individual task times were not provided, so no task-level time comparison is reported.

### SUS

| Participant | SUS |
|---|---:|
| P01 | 75 |
| P02 | 85 |
| P03 | 100 |
| **Mean** | **86.67/100** |

The standard SUS scoring formula was used. SUS is a 0–100 usability scale, not a percentage.

### Interpretation

The results indicate that the three participants could complete both workflows, but moderator assistance was needed in three of the six task attempts. Finding and completing an existing task required more assistance and produced more reported errors than creating a task in this small sample. Both task SEQ averages were above the midpoint of the seven-point scale, and the average SUS score was 86.67.

These are descriptive findings from three participants. They are exploratory and should not be generalized to all students or described as statistically significant. No detailed observation notes or participant quotations were supplied, so no qualitative themes or quotations are claimed.

## 6. Findings and recommendations

### Strengths supported by the evidence
- All participants completed both assigned workflows.
- The average SUS score was 86.67/100.
- The two task SEQ means were 5.93/7 and 6.03/7.
- The Dashboard's eight WAVE contrast errors were reduced to zero after CSS remediation.
- The prototype includes multiple task organization views and search/filter/sort functionality.

### Areas for further improvement
1. Investigate why the find-and-complete workflow required assistance for two participants and generated two errors.
2. Review the 40 WAVE very-small-text alerts in context, checking legibility and text resizing rather than treating the alert count itself as a failure.
3. Extend the manual accessibility review beyond the completed primary-navigation keyboard walkthrough, especially to dialogs and task workflows, screen-reader announcements, zoom, and reflow.
4. Capture per-view WAVE screenshots/counts to make the automated audit evidence reproducible.
5. In future usability sessions, record task-specific time and detailed anonymized observation notes.

## 7. Post-mortem reflections

### Reflection 1 — What changed in your understanding of users or the problem?

The project showed that a task manager needs to support more than entering an assignment. Students also need to locate tasks, understand their status, organize work by course and priority, and recognize what is upcoming or overdue. The Phase 2 comparison suggested that a guided creation flow could reduce errors and completion time compared with a single-page form. Phase 3 testing added an important qualification: even when participants rated the overall experience positively, some still needed help, particularly when finding and completing an existing task. This reinforced the need to evaluate complete workflows rather than assuming that a successful task-entry design guarantees that the entire application is easy to use.

### Reflection 2 — What would you change about your design/research process next time?

Next time, I would plan the evaluation evidence in more detail before sessions begin. I would record time separately for each task, use a consistent error log with clear examples, and take structured notes about where participants hesitate or request help. I would also conduct keyboard-only and screen-reader checks earlier in the design process, then repeat them after visual changes. Finally, I would test each important page state with WAVE and save a screenshot or result log for each one. These changes would make it easier to connect observed problems to specific design decisions and verify whether each iteration actually improved the experience.

## 8. Limitations

- The Phase 3 usability study included only three participants.
- Individual task times were not available; only combined session times were recorded.
- Detailed observation notes, participant quotations, participant demographics, and exact session dates were not supplied.
- The prototype stores data locally and is not a production application with accounts or cloud sync.
- WAVE automated results do not replace manual WCAG evaluation.
- The keyboard walkthrough was reported by the author and is supported by screenshots of the navigation views and visible focus; a full control-by-control keyboard audit was not documented.
- The Phase 1 Amazon checkout audit and Phase 3 StudyFlow evaluation concern different systems and cannot be treated as a direct same-product before/after comparison.
- Some manual accessibility criteria remain unverified in the supplied evidence.

## 9. Conclusion

The Phase 3 prototype implements the core StudyFlow task-management workflows and was completed successfully by all three usability participants, although half of the task attempts required moderator assistance. The mean SUS score was 86.67/100. WAVE contrast remediation eliminated the eight contrast errors detected on the Dashboard, and the author reports no WAVE errors on the other primary views. Remaining alerts and manual accessibility checks are disclosed. The strongest next priorities are reducing assistance in the find-and-complete workflow and completing documented manual accessibility testing.
