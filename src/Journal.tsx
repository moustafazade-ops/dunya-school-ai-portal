import { useState } from "react";
import { courses, weeks, attendance } from "./data";
type Letter = { to: string; subject: string; body: string };
export function Journal({
  page,
  letters,
  save,
}: {
  page: string;
  letters: Letter[];
  save: (letters: Letter[]) => void;
}) {
  const [week, setWeek] = useState(weeks.length - 1);
  const [day, setDay] = useState(1);
  const [recipient, setRecipient] = useState("Class adviser");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [date, setDate] = useState("");
  const [until, setUntil] = useState("");
  const notes = [
    [
      "2026-10-26",
      "Bring your physics diagrams to our next check-in. We can look at the forces together.",
    ],
    [
      "2026-10-19",
      "Please bring your reading journal for our Friday discussion.",
    ],
  ];
  const menus = [
    "Lentil soup, rice and apple",
    "Roast chicken, bulgur and cucumber salad",
    "Vegetable stew, flatbread and pear",
    "Baked fish, potatoes and greens",
    "Tomato soup, pasta and fruit",
  ];
  switch (page) {
    case "weekly":
      return (
        <section className="panel">
          <div className="between">
            <h2>Week of {weeks[week]}</h2>
            <select
              aria-label="Select week"
              value={week}
              onChange={(e) => setWeek(+e.target.value)}
            >
              {weeks.map((w, i) => (
                <option key={w} value={i}>
                  {w}
                </option>
              ))}
            </select>
          </div>
          <table>
            <thead>
              <tr>
                <th>Subject</th>
                <th>Score</th>
                <th>Change</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => {
                const change = c.values[week] - c.values[week - 1];
                return (
                  <tr key={c.subject}>
                    <th>{c.subject}</th>
                    <td>{c.values[week]}%</td>
                    <td>{week ? (change > 0 ? "+" : "") + change : "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p>Attendance {attendance[week]}%</p>
        </section>
      );
    case "classnotes":
      return (
        <section className="panel">
          <div className="dates">
            <label>
              From
              <input
                type="date"
                max={until}
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </label>
            <label>
              To
              <input
                type="date"
                min={date}
                value={until}
                onChange={(e) => setUntil(e.target.value)}
              />
            </label>
            <button
              onClick={() => {
                setDate("");
                setUntil("");
              }}
            >
              Clear
            </button>
          </div>
          {notes
            .filter(([d]) => d >= date && (!until || d <= until))
            .map(([d, n]) => (
              <article key={d}>
                <b>{d} · Class adviser</b>
                <p>{n}</p>
              </article>
            ))}
          {!notes.some(([d]) => d >= date && (!until || d <= until)) && (
            <p>No notes for these dates.</p>
          )}
        </section>
      );
    case "success":
      return (
        <section className="panel">
          <h2>Personal bests this week</h2>
          {courses
            .filter((c) => c.values.at(-1) === Math.max(...c.values))
            .map((c) => (
              <article key={c.subject} className="between">
                <b>{c.subject}</b>
                <strong>{c.values.at(-1)}%</strong>
              </article>
            ))}
          <a href="#grades">See all grades</a>
        </section>
      );
    case "summer":
      return (
        <section className="panel">
          <h2>Summer reading</h2>
          <p>
            Choose a novel and keep a reading journal. For each chapter, record
            one choice the main character makes and its consequences.
          </p>
          <p>Bring the journal to your first English lesson in September.</p>
        </section>
      );
    case "menu":
      return (
        <section className="panel">
          <div className="between">
            <h2>October 26–30</h2>
            <select
              aria-label="Lunch day"
              value={day}
              onChange={(e) => setDay(+e.target.value)}
            >
              {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map(
                (d, i) => (
                  <option key={d} value={i}>
                    {d}
                  </option>
                ),
              )}
            </select>
          </div>
          <p>{menus[day]}</p>
        </section>
      );
    case "tuition":
      return (
        <section className="panel">
          <h2>Term 1</h2>
          <p>No invoices in this demo. Payments are disabled.</p>
          <a href="#write">Write to the school office</a>
        </section>
      );
    case "letters":
      return (
        <section className="panel">
          <a href="#write">Write a letter</a>
          {!letters.length && <p>No draft letters in this session.</p>}
          {letters.map((l, i) => (
            <article key={i}>
              <h2>{l.subject}</h2>
              <small>Draft for {l.to}</small>
              <p>{l.body}</p>
              <button onClick={() => save(letters.filter((_, j) => i !== j))}>
                Delete draft
              </button>
            </article>
          ))}
        </section>
      );
    case "write":
      return (
        <form
          className="panel compose"
          onSubmit={(e) => {
            e.preventDefault();
            save([{ to: recipient, subject, body }, ...letters]);
            location.hash = "letters";
          }}
        >
          <label>
            To
            <select
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
            >
              {[
                "Class adviser",
                "School office",
                ...courses.map((c) => c.teacher),
              ].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <label>
            Subject
            <input
              required
              maxLength={100}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </label>
          <label>
            Letter
            <textarea
              required
              maxLength={2000}
              rows={6}
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </label>
          <p>Demo drafts stay in this tab until you reload. Nothing is sent.</p>
          <button
            className="primary"
            disabled={!body.trim() || !subject.trim()}
          >
            Save draft
          </button>
        </form>
      );
    default:
      return null;
  }
}

export function StudyAssistant() {
  const [course, setCourse] = useState(1);
  const [history, setHistory] = useState<string[]>([]);
  const [question, setQuestion] = useState("Trend");
  return (
    <section className="panel">
      <h2>Study assistant · Simulation</h2>
      <div className="dates">
        <select
          aria-label="Study subject"
          value={course}
          onChange={(e) => setCourse(+e.target.value)}
        >
          {courses.map((c, i) => (
            <option key={c.subject} value={i}>
              {c.subject}
            </option>
          ))}
        </select>
        <select
          aria-label="Question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        >
          <option value="Trend">How did I do?</option>
          <option value="Practice">What can I practice?</option>
        </select>
        <button
          onClick={() => {
            const c = courses[course];
            setHistory(
              [
                c.subject +
                  " · " +
                  (question === "Trend"
                    ? "Your score changed from " +
                      c.values.at(-2) +
                      " to " +
                      c.values.at(-1) +
                      ". " +
                      c.note
                    : c.advice),
                ...history,
              ].slice(0, 8),
            );
          }}
        >
          Ask
        </button>
      </div>
      {history.map((message, i) => (
        <p key={i}>{message}</p>
      ))}
      {!!history.length && (
        <button onClick={() => setHistory([])}>Clear history</button>
      )}
    </section>
  );
}
