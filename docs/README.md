# StudyFlow Phase 3 Prototype

This is an upgraded version of the existing StudyFlow student task manager. It uses plain HTML, CSS, and JavaScript, so no package installation or backend is required.

## Run it
1. Extract the ZIP.
2. Open `phase3_prototype/index.html` in Chrome, Edge, or Firefox.
3. The app stores demo tasks in this browser using `localStorage`.

You can also run a local server from the `phase3_prototype` folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Included features
- Dashboard with task totals, completion progress, focus tasks, and upcoming deadlines.
- Navigation for Dashboard, All Tasks, Upcoming, Overdue, Completed, and My Progress.
- Create tasks using a Details → Review → Save flow.
- Edit, delete, and mark tasks complete or to do.
- Task details view.
- Search by title, course, or description.
- Filter by course and priority.
- Sort by due date, priority, or title.
- Responsive desktop, tablet, and mobile layouts.
- Keyboard focus styles, skip link, semantic headings and labels, dialog semantics, focus trapping, Escape-to-close, and live status announcements.
- Starter task **“Read chapter 6”** for the Phase 3 find-and-complete usability task.
- **Reset demo data** button to restore the original seed tasks between participants.

## Reset between participants
At the top of the app, select **Reset demo data** and confirm. This replaces the browser's current StudyFlow Phase 3 task data with the original starter tasks. Do this before each participant so the task list is consistent.

## Phase 3 usability task setup
- Task 1: Ask the participant to create an “Accessibility Review” task for “Human-Computer Interaction,” with the requested description, a due date at least seven days in the future, and High priority.
- Task 2: Ask the participant to find “Read chapter 6” for Psychology and mark it complete.
- Reset demo data before each participant.

## Important limitations
- This is a front-end usability-testing prototype. Data is stored locally in the browser; there is no login, cloud sync, or real account system.
- The app has not been independently audited against every WCAG 2.1 AA success criterion. Run your automated and manual accessibility audit and document the actual findings before claiming conformance.
- Test the two study workflows yourself before recruiting participants. Record actual task times, errors, completion, assistance, and participant feedback; do not use the seeded tasks as research results.
- The current demo is intentionally pre-populated with sample tasks. Reset it before every session.

## Files
- `index.html` — application structure and dialogs
- `styles.css` — responsive visual design and focus states
- `script.js` — task data, navigation, filters, CRUD actions, and local persistence


## Phase 3 accessibility update

The included `styles.css` contains the contrast-color adjustments made after the initial WAVE Dashboard scan. The post-remediation Dashboard scan reported zero contrast errors. See `../accessibility_audit/audit_results.md` for the documented results and limitations.

## Final Capstone Presentation

- **Presentation (view/comment):** [StudyFlow Presentation](https://docs.google.com/presentation/d/1uDtQ4mP8gx6MrdPUZWK8NCCaGpoL43Xq/edit?usp=sharing&ouid=108862210250553158360&rtpof=true&sd=true)
- **PDF with Speaker Notes:** [Final_Presentation_With_Notes.pdf](https://drive.google.com/file/d/1R5xtZHekXHqGRPlgKJDgPI-oFZdUaCTq/view?usp=sharing)

The presentation includes the semester-long design process, research findings, prototype development, usability evaluation, and ethical considerations.

## 1-Minute Elevator Pitch

- **Video Presentation:** [Watch the StudyFlow Elevator Pitch](https://github.com/TJDestroyer66/Phase1-Usability-Audit-/blob/main/Final%20Presentation/ElevatorPitch.mp4)

The elevator pitch summarizes the problem StudyFlow addresses, the research and design process, and the final usability and accessibility results.

## Live Prototype & Repository Verification

- **Live Phase 3 Prototype:** [StudyFlow Interactive Prototype](https://tjdestroyer66.github.io/Phase1-Usability-Audit-/)

The organized project folders contain the supporting materials and deliverables from each phase of the semester-long design process.
