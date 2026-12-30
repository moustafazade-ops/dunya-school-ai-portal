import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  ChartNoAxesColumn,
  BookOpen,
  MessagesSquare,
  Sparkles,
  GraduationCap,
  CalendarDays,
  Menu,
  X,
  ChevronRight,
  ArrowRight,
  ClipboardCheck,
  CalendarCheck,
  ShieldCheck,
  Calculator,
  Atom,
  BookOpenText,
  Leaf,
  Landmark,
  CodeXml,
  FlaskConical,
  RotateCcw,
  Check,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";
import { attendance, courses, homework, weeks } from "./data";
import { analyze, mean } from "./analysis";
import { Performance } from "./Performance";
import Campus from "./Campus";
const navMain = [
  { key: "home", label: "Dashboard", icon: LayoutDashboard },
  { key: "grades", label: "Grades", icon: ChartNoAxesColumn },
  { key: "homework", label: "Homework", icon: BookOpen },
  { key: "teachernotes", label: "Teacher feedback", icon: MessagesSquare },
  { key: "ai", label: "AI insights", icon: Sparkles },
] as const;
type PageKey = (typeof navMain)[number]["key"];
const subjectIcons = [Calculator, Atom, BookOpenText, Leaf, Landmark, CodeXml];
const report = analyze(courses, mean(attendance));
const avg = mean(courses.map((c) => mean(c.values)));
const cn = (...classes: (string | false)[]) =>
  classes.filter(Boolean).join(" ");
const getPage = () =>
  navMain.find((n) => n.key === location.hash.slice(1))?.key ?? "home";
const storageKey = "dunya-demo-v1";
function initialTasks(): number[] {
  try {
    const list = JSON.parse(localStorage.getItem(storageKey) ?? "null");
    if (Array.isArray(list))
      return homework.map((_, i) => i).filter((i) => list.includes(i));
  } catch {
    /* Storage can be disabled. */
  }
  return [4, 5];
}
function NavItem({
  item,
  active,
  count,
  close,
}: {
  item: (typeof navMain)[number];
  active: boolean;
  count: number;
  close: () => void;
}) {
  return (
    <a
      href={"#" + item.key}
      onClick={close}
      aria-current={active ? "page" : undefined}
      className={cn("nav", active && "active")}
    >
      <item.icon size={19} />
      {item.label}
      {item.key === "homework" && <small>{count}</small>}
    </a>
  );
}
function StatCard({
  icon: Icon,
  label,
  value,
  detail,
  tone,
  to,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  detail: string;
  tone: string;
  to: PageKey;
}) {
  return (
    <a className="panel stat" href={"#" + to}>
      <div className="row">
        <span className={"tile " + tone}>
          <Icon size={20} />
        </span>
        {label}
      </div>
      <b>{value}</b>
      <span>{detail}</span>
    </a>
  );
}
function SubjectIcon({ id }: { id: number }) {
  const Icon = subjectIcons[id];
  return (
    <span className={"tile t" + id}>
      <Icon size={20} />
    </span>
  );
}
function GradeBadge({ grade }: { grade: number }) {
  return (
    <span
      className={cn(
        "badge",
        grade >= 90
          ? "green"
          : grade >= 75
            ? "blue"
            : grade >= 60
              ? "amber"
              : "red",
      )}
    >
      {grade}
    </span>
  );
}
function GradesPage() {
  const [filter, setFilter] = useState("All subjects");
  const cols = weeks;
  return (
    <>
      <Performance />
      <section className="panel">
        <div className="between">
          <h2>Grade book</h2>
          <select
            aria-label="Grade book subject"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            {["All subjects", ...courses.map((c) => c.subject)].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="scroll">
          <table>
            <thead>
              <tr>
                <th>Subject</th>
                {cols.map((c) => (
                  <th key={c}>{c}</th>
                ))}
                <th>Avg.</th>
              </tr>
            </thead>
            <tbody>
              {courses
                .filter(
                  (c) => filter === "All subjects" || filter === c.subject,
                )
                .map(({ subject, values }) => (
                  <tr key={subject}>
                    <th>{subject}</th>
                    {values.map((v, j) => (
                      <td key={j}>
                        <GradeBadge grade={v} />
                      </td>
                    ))}
                    <td>
                      <b>{mean(values).toFixed(1)}</b>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="panel">
        <h2>Weekly attendance</h2>
        <div className="attendance">
          {attendance.map((a, i) => (
            <div key={i}>
              {weeks[i]}
              <b>{a}%</b>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
function TeacherNotesPage({ preview = false }) {
  return (
    <section className="panel">
      <div className="between">
        <h2>Teacher feedback</h2>
        {preview && (
          <a href="#teachernotes">
            View all <ArrowRight size={15} />
          </a>
        )}
      </div>
      {[1, 0, 2, 3, 4, 5].slice(0, preview ? 1 : 6).map((i) => {
        const c = courses[i];
        return (
          <article key={i} className="row">
            <SubjectIcon id={i} />
            <div>
              <b>
                {c.teacher} · {c.subject}
              </b>
              {c.concern && <span className="badge amber">Follow-up</span>}
              <p>{c.note}</p>
            </div>
          </article>
        );
      })}
    </section>
  );
}
function Insights({ preview = false }) {
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "live">(
    "idle",
  );
  const [answer, setAnswer] = useState("");
  async function askAI() {
    setStatus("loading");
    try {
      const response = await fetch("/.netlify/functions/analyze", {
        method: "POST",
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw Error();
      const result = await response.json();
      if (typeof result.answer !== "string" || !result.answer.trim())
        throw Error();
      setAnswer(result.answer);
      setStatus("live");
    } catch {
      setStatus("error");
    }
  }
  const focus = courses.filter((c) => c.concern || c.values.at(-1)! < 70);
  return (
    <>
      <section className="panel insight">
        <div className="between">
          <h2>
            <Sparkles size={20} /> AI insights
          </h2>
          <span className="badge green">Simulation</span>
        </div>
        {focus.map((c) => (
          <p key={c.subject}>
            <b>{c.subject} needs attention.</b> {c.advice}
          </p>
        ))}
        {preview ? (
          <a href="#ai">
            See risk analysis <ArrowRight size={15} />
          </a>
        ) : (
          <p>
            These suggestions use preset rules and fictional scores. No model
            runs in demo mode.
          </p>
        )}
      </section>
      {!preview && (
        <>
          <section className="panel">
            <h2>
              Academic risk{" "}
              <span className="badge amber">
                {report.riskLevel} · {report.riskScore} points
              </span>
            </h2>
            {report.riskReasons.map((r) => (
              <p key={r}>{r}</p>
            ))}
            <details>
              <summary>How is this calculated?</summary>
              <p>
                Low 0–2 · Moderate 3–6 · High 7+. Points accumulate for grade
                drops, low scores, teacher flags and attendance below 90%. A
                recovery after one very low score adds one review point. This is
                a prompt for discussion, not a probability.
              </p>
            </details>
          </section>
          <section className="panel">
            <h2>Live AI review</h2>
            <p>
              Optional server connection. If enabled, this sends the fictional
              grades, feedback and rule results to OpenAI for a study plan. The
              model cannot change the risk score.
            </p>
            <button
              className="primary"
              disabled={status === "loading"}
              onClick={askAI}
            >
              {status === "loading" ? "Checking…" : "Request live analysis"}
            </button>
            <div aria-live="polite">
              {status === "error" && (
                <p>
                  Live analysis unavailable. The simulated suggestions above are
                  still available.
                </p>
              )}
              {status === "live" && (
                <p>
                  <b>Live AI response · Verify with a teacher</b>
                  <br />
                  {answer}
                </p>
              )}
            </div>
          </section>
        </>
      )}
    </>
  );
}
export default function App() {
  const [page, setPage] = useState<PageKey>(getPage);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [done, setDone] = useState(initialTasks);
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState(-1);
  const pending = homework.length - done.length;
  useEffect(() => {
    function nav() {
      setPage(getPage());
      setSidebarOpen(false);
      setFilter("All");
      setExpanded(-1);
      window.scrollTo(0, 0);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") setSidebarOpen(false);
    }
    window.addEventListener("hashchange", nav);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("hashchange", nav);
      window.removeEventListener("keydown", escape);
    };
  }, []);
  function save(next: number[]) {
    setDone(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      /* Session-only mode */
    }
  }
  const home = page === "home";
  const title = navMain.find((n) => n.key === page)!.label;
  const tasks = homework
    .map((_, i) => i)
    .filter((i) =>
      home
        ? !done.includes(i)
        : filter === "All" || done.includes(i) === (filter === "Completed"),
    );
  return (
    <div className="shell">
      {sidebarOpen && (
        <button
          aria-label="Close navigation"
          className="shade"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <aside className={cn(sidebarOpen && "open")}>
        <a
          href="#home"
          className="brand row"
          onClick={() => setSidebarOpen(false)}
        >
          <span>
            <GraduationCap size={28} />
          </span>
          <div>
            Dunya School<small>Student Portal</small>
          </div>
        </a>
        <button
          className="mobile close"
          aria-label="Close menu"
          onClick={() => setSidebarOpen(false)}
        >
          <X />
        </button>
        <nav>
          <label>Workspace</label>
          {navMain.map((item) => (
            <NavItem
              key={item.key}
              item={item}
              active={page === item.key}
              count={pending}
              close={() => setSidebarOpen(false)}
            />
          ))}
        </nav>
        <div className="demo">
          <b className="row">
            <FlaskConical size={16} />
            Demo mode
          </b>
          <p>Fictional student data and simulated insights.</p>
          <button
            onClick={() => {
              save([4, 5]);
              setFilter("All");
              setExpanded(-1);
              setSidebarOpen(false);
              location.hash = "home";
            }}
          >
            <RotateCcw size={14} />
            Reset demo
          </button>
        </div>
        <div className="profile row">
          <span className="avatar">LA</span>
          <div>
            <b>Leyla Aras</b>
            <small>Grade 10 · Class A</small>
          </div>
        </div>
      </aside>
      <div className="workspace" inert={sidebarOpen || undefined}>
        <header className="between">
          <div className="row">
            <button
              className="mobile"
              aria-label="Open menu"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu />
            </button>
            <strong>{title}</strong>
          </div>
          <div className="row">
            <span className="date">
              <CalendarDays size={17} /> Tuesday, October 27, 2026
            </span>
            <span className="mode">Demo mode</span>
          </div>
        </header>
        <main>
          {home && (
            <>
              <div className="hero">
                <Campus />
                <div className="intro">
                  <label>Grade 10A &nbsp; / &nbsp; Term 1</label>
                  <h1>Welcome back, Leyla!</h1>
                  <p>
                    {pending
                      ? "You have " +
                        pending +
                        " assignment" +
                        (pending === 1 ? "" : "s") +
                        " left this week."
                      : "You’re all caught up for the week."}
                  </p>
                  <a href="#ai">
                    <Sparkles size={16} />
                    View AI insights <ArrowRight size={16} />
                  </a>
                </div>
              </div>
              <div className="stats">
                <StatCard
                  label="Average grade"
                  icon={ChartNoAxesColumn}
                  tone="green"
                  value={avg.toFixed(1) + "%"}
                  detail="Across 6 subjects"
                  to="grades"
                />
                <StatCard
                  label="Attendance"
                  icon={CalendarCheck}
                  tone="blue"
                  value={mean(attendance) + "%"}
                  detail="Last 8 weeks"
                  to="grades"
                />
                <StatCard
                  label="Homework"
                  icon={ClipboardCheck}
                  tone="purple"
                  value={pending + " pending"}
                  detail={done.length + " of 6 completed"}
                  to="homework"
                />
                <StatCard
                  label="Academic risk"
                  icon={ShieldCheck}
                  tone="amber"
                  value={report.riskLevel}
                  detail="Rule-based assessment"
                  to="ai"
                />
              </div>
            </>
          )}
          {(home || page === "homework") && (
            <div className={home ? "columns" : ""}>
              {home && <Performance />}
              <section className="panel tasks">
                <div className="between">
                  <h2>{home ? "Upcoming homework" : "Assignments"}</h2>
                  {home ? (
                    <a href="#homework">
                      View all <ArrowRight size={15} />
                    </a>
                  ) : (
                    <select
                      aria-label="Homework status"
                      value={filter}
                      onChange={(e) => setFilter(e.target.value)}
                    >
                      {["All", "Pending", "Completed"].map((f) => (
                        <option key={f}>{f}</option>
                      ))}
                    </select>
                  )}
                </div>
                {tasks.slice(0, home ? 4 : 6).map((i) => {
                  const t = homework[i],
                    complete = done.includes(i);
                  return (
                    <div key={i} className="task">
                      <div className="row">
                        {!home && (
                          <button
                            className={cn("check", complete && "checked")}
                            aria-label={"Complete " + t.title}
                            aria-pressed={complete}
                            onClick={() =>
                              save(
                                complete
                                  ? done.filter((n) => n !== i)
                                  : [...done, i],
                              )
                            }
                          >
                            {complete && <Check size={16} />}
                          </button>
                        )}
                        <button
                          className="taskInfo"
                          aria-expanded={expanded === i}
                          onClick={() => setExpanded(expanded === i ? -1 : i)}
                        >
                          <SubjectIcon id={t.course} />
                          <span>
                            <b>{t.title}</b>
                            <small>{courses[t.course].subject}</small>
                          </span>
                          <em
                            className={
                              complete
                                ? "green"
                                : i === 0
                                  ? "red"
                                  : i === 1
                                    ? "amber"
                                    : ""
                            }
                          >
                            {complete ? "Done" : t.due}
                          </em>
                          {expanded === i ? (
                            <ChevronDown size={16} />
                          ) : (
                            <ChevronRight size={16} />
                          )}
                        </button>
                      </div>
                      {expanded === i && (
                        <div className="details">
                          <p>{t.details}</p>
                          {home && (
                            <button
                              onClick={() => {
                                save([...done, i]);
                                setExpanded(-1);
                              }}
                            >
                              Mark complete
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
                {!tasks.length && (
                  <p>
                    {pending === 0
                      ? "All homework complete."
                      : "No assignments in this view."}
                  </p>
                )}
              </section>
            </div>
          )}
          {home && (
            <div className="columns">
              <TeacherNotesPage preview />
              <Insights preview />
            </div>
          )}
          {page === "grades" && <GradesPage />}
          {page === "teachernotes" && <TeacherNotesPage />}
          {page === "ai" && <Insights />}
        </main>
      </div>
    </div>
  );
}
