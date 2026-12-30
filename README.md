# Dunya School AI Portal

A student dashboard that connects weekly grades, attendance, teacher feedback and homework. It helps students spot a change in performance and choose what to practice next.

> **The platform has been approved for adoption and is planned to become the primary school portal starting next academic year.**
>
> This repository contains a portfolio demonstration of the planned platform. All student and teacher profiles, grades, comments and assignments are fictional. The demo has no connection to school systems.

![Student dashboard showing an eight-week grade trend, upcoming homework and a physics follow-up](docs/dashboard.png)

## Why I built it

An average can hide a problem in one subject. In the demo, Leyla has an **87.7% average** across six subjects. Her latest physics score, however, fell from **83 to 66**. A teacher also asked her to review how she draws forces.

I wanted a student to be able to follow that evidence from the chart to a specific task. The portal brings the grade change, the teacher’s explanation and a diagram exercise into the same workflow. It also shows how the alert was calculated so the student can question it.

## Run the demo

Use **Node.js 24** and npm. No account, database, environment file or paid API is required.

~~~sh
git clone https://github.com/moustafazade-ops/dunya-school-ai-portal.git
cd dunya-school-ai-portal
npm ci
npm run dev
~~~

Open the local URL printed by Vite. The demo uses a fixed school week starting October 26, 2026, so relative deadlines stay consistent.

### A two-minute walkthrough

1. On **Dashboard**, switch the performance chart from **All subjects** to **Physics**. Hover, tap or focus a point to see its value. The dashed line marks the 85% target.
2. Open **Grades** to inspect the weekly marks, subject averages and attendance. On a phone, scroll the table horizontally.
3. In **Teacher feedback**, find the physics follow-up. Open **AI insights** to see why the alert is moderate and what to practice.
4. In **Homework**, expand **Forces and motion**, mark it complete and filter by **Pending**. Refresh to verify that the change persists. Use **Reset demo** in the sidebar to restore the initial assignments.

![Grade book with subject filters, weekly scores and attendance](docs/grades.png)

[Mobile dashboard](docs/dashboard-mobile.png) · [Risk explanation and simulated study suggestions](docs/insights.png)

## School journal

The original school seal, Azerbaijani masthead and blue palette are preserved in the English interface. [DESIGN.md](DESIGN.md) describes the visual system. Weekly grades show changes by subject. Class notes support date filters. Achievements come from the demo scores. The journal also includes summer reading, a sample lunch menu, tuition information and local letter drafts. Drafts disappear on reload or reset. Messaging and payments are disabled.

## How academic risk and AI work

**Default simulation.** A local TypeScript function calculates a review score. Study suggestions come from the fictional course data. No language model runs automatically. In the example, the physics drop adds two points and the teacher flag adds one. The overall score of three falls in the moderate band.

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

**Optional live review.** A Netlify Function can send the bundled fictional subject scores, feedback and rule results to the OpenAI Responses API. The model can suggest a study plan. It has no control over the score or student records. Generated advice may be inaccurate.

For local integration testing, copy `.env.example` to `.env`, set `ENABLE_AI=true` and supply a server-only `OPENAI_KEY`. With the Netlify CLI installed, run `netlify dev` and open the URL it prints. Choose **Request live analysis**. This can incur API charges. Plain Vite serves the simulation only. If the service is unavailable, the app keeps the simulation visible and labels the failed request.

Leave the live endpoint disabled on public previews. It has no authentication or rate limits. Never enter real student data or commit credentials.

## Engineering decisions

- **React 19, TypeScript and Vite** power the interface. Hash navigation supports browser history and direct links. CSS Grid, Lucide icons, locally bundled Manrope fonts and SVG graphics keep the interface responsive.
- **Shared data and analysis** keep the chart, grade book and risk report consistent. [The scoring function](src/analysis.ts) adapts the original portal’s weighted rules and an attendance check from an earlier n8n workflow. Explicit teacher flags replace keyword matching.
- **Local storage** holds completed assignment IDs only. If storage is unavailable, changes last for the current session. The optional [server function](netlify/functions/analyze.mjs) ignores client-supplied content and reads the same fictional dataset.

### Verify the project

~~~sh
npm test
npm run lint
npm run build
npm run preview
~~~

The Node test suite checks threshold boundaries, recovery, attendance, the example report and the server function using mocked responses. The build runs TypeScript checks and produces static files in `dist/`.

## Limits and next steps

The public MVP models one student and eight weeks of activity. It does not include sign-in, teacher editing, homework uploads or synchronization across devices. Completing homework updates the checklist only.

Before school use, the next engineering priorities are role-based access, protected record storage, audit logs, data retention controls and review of the risk rules with educators. Future work also includes accessibility testing with students and multilingual feedback.
