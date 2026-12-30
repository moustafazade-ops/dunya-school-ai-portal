# Dunya School AI Portal

[**Open the interactive demo**](https://moustafazade-ops.github.io/dunya-school-ai-portal/) · [Mobile screenshot](docs/dashboard-mobile.png) · [Explore the scoring logic](src/analysis.ts)

I built this student portal to answer a question that a grade average alone cannot answer. **What should I work on next, and why?** The portal connects a change in performance with teacher feedback and a specific homework task.

> **The platform has been approved for adoption and is planned to become the primary school portal starting next academic year.**
>
> This public demo uses fictional records. It runs in the browser without an account or API key and has no connection to school systems.

![Student dashboard with eight weeks of grades, assignments and teacher feedback](docs/dashboard.png)

## Try the demo in two minutes

1. **Find the change.** Leyla’s average is 87.7%. In the dashboard chart, select **Physics**. Her latest score fell from 83 to 66 even though the overall average remains high.
2. **Check the evidence.** Open [AI insights](https://moustafazade-ops.github.io/dunya-school-ai-portal/#ai). The drop contributes two points and a teacher follow-up adds one. Expand **How is this calculated?** to see why the result is moderate.
3. **Choose a next step.** In the study assistant, select **What can I practice?** and press **Ask**. Compare the suggestion with the physics teacher’s note in **Teacher feedback**.
4. **Track the work.** Open [Homework](https://moustafazade-ops.github.io/dunya-school-ai-portal/#homework), expand **Forces and motion** and mark it complete. The dashboard count updates immediately. Use **Reset demo** in the menu to start over.

The demo follows a fixed school week beginning October 26, 2026. Dates and deadlines stay consistent across visits.

## Design and engineering

I kept the original Dunya School seal, Azerbaijani masthead and blue palette. The English interface includes weekly grades, attendance, class notes, achievements and homework. Students can compare a single subject with their overall performance and inspect individual scores by keyboard, touch or mouse.

![Grade book with subject filters, weekly scores and attendance](docs/grades.png)

| Component | Implementation |
| --- | --- |
| Interface | React 19, TypeScript, Vite, CSS Grid and Lucide icons. The [design specification](DESIGN.md) records the school colors and layout. |
| Academic chart | An [interactive SVG chart](src/Performance.tsx) reads the same [fictional data](src/data.ts) as the grade book. |
| Academic review | A [TypeScript scoring function](src/analysis.ts) combines weighted grade rules from the earlier portal with an attendance check adapted from an n8n prototype. |
| Persistence | The browser stores completed assignment IDs locally. Letter drafts stay in memory until reload or reset. |
| Optional AI | A [Netlify Function](netlify/functions/analyze.mjs) can request a study plan from the OpenAI Responses API. The public GitHub Pages demo uses local rules only. |

## How academic risk is calculated

[View the risk explanation and study assistant](docs/insights.png)

The public demo labels its suggestions as a simulation. A teacher flag represents an explicit request for follow-up. No model infers intent from the teacher’s wording.

| Signal | Points |
| --- | ---: |
| Latest score drops at least 15 points | 2 |
| At least two scores below 70 and a subject mean below 75 | 3 |
| Mean of the latest two scores below 70 | 2 |
| Subject mean below 60 | 3 |
| One score at or below 60 and improvement of more than 10 points from first to last | 1 |
| Explicit teacher follow-up flag | 1 |
| Overall attendance below 90% | 2 |

Subject signals accumulate. Attendance counts once. Low spans 0–2 points, moderate 3–6 and high starts at 7. The recovery point keeps an earlier difficulty visible for review. These weights are illustrative and can count related signals more than once. They have not been validated against student outcomes. A teacher should review any concern before acting.

**Optional live analysis.** For local testing with Netlify CLI, copy `.env.example` to `.env`, set `ENABLE_AI=true` and `VITE_SHOW_LIVE_REVIEW=true`, and supply a server-only `OPENAI_KEY`. Run `netlify dev` and open the address it prints. **Request live analysis** sends the bundled fictional scores, teacher feedback and rule results to OpenAI. API charges may apply. The model suggests study steps and cannot change the risk score. Check its advice with a teacher.

Keep the function disabled on public deployments until it has authentication and rate limits. Never commit credentials or enter real student records.

## Run locally

Use Node.js 24 and npm. The simulation needs no environment file.

~~~sh
git clone https://github.com/moustafazade-ops/dunya-school-ai-portal.git
cd dunya-school-ai-portal
npm ci
npm run dev
~~~

Open the local URL printed by Vite. To run the [tests](tests/portal.test.mjs), check code quality and preview the production build, use the following commands.

~~~sh
npm test
npm run lint
npm run build
npm run preview
~~~

The test suite covers scoring thresholds, recovery, attendance, the example report and the server function with mocked responses. The static site on the `gh-pages` branch uses `npm run build -- --base=/dunya-school-ai-portal/`.

## Limitations and next steps

The demo models one student over eight weeks. Homework completion updates a checklist. The demo does not send messages, process payments, accept uploads or synchronize across devices.

Before school use, the priorities are role-based access, protected record storage, audit logs, retention controls and educator review of the scoring rules. Further work includes accessibility testing with students and multilingual feedback.
