import { useState } from "react";
import { courses, weeks } from "./data";
import { mean } from "./analysis";
export const Performance = () => {
  const [subject, setSubject] = useState(-1);
  const [point, setPoint] = useState<number | null>(null);
  const values =
    courses[subject]?.values ??
    weeks.map((_, i) => mean(courses.map((c) => c.values[i])));
  const x = (i: number) => i * 80 + 12;
  const y = (v: number) => 10 + (100 - v) * 4.5;
  const path = values
    .map((v, i) =>
      i
        ? "C" +
          (x(i) - 44) +
          " " +
          y(values[i - 1]) +
          " " +
          (x(i) - 36) +
          " " +
          y(v) +
          " " +
          x(i) +
          " " +
          y(v)
        : "M12 " + y(v),
    )
    .join(" ");
  return (
    <section className="panel chart">
      <div className="between">
        <h2>Academic performance</h2>
        <select
          aria-label="Chart subject"
          value={subject}
          onChange={(e) => {
            setSubject(+e.target.value);
            setPoint(null);
          }}
        >
          <option value="-1">All subjects</option>
          {courses.map((c, i) => (
            <option key={i} value={i}>
              {c.subject}
            </option>
          ))}
        </select>
      </div>
      <div className="legend">
        <i />
        Weekly score <i />
        Target (85%)
      </div>
      <div className="plot" onMouseLeave={() => setPoint(null)}>
        {[100, 90, 80, 70, 60].map((v) => (
          <div key={v} className="gridline" style={{ top: y(v) / 2 + "%" }}>
            <span>{v}%</span>
          </div>
        ))}
        <svg
          viewBox="0 0 584 200"
          preserveAspectRatio="none"
          width="100%"
          height="100%"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="area" x2="0" y2="1">
              <stop stopColor="#3b82f6" stopOpacity=".27" />
              <stop offset="1" stopColor="#3b82f6" stopOpacity=".01" />
            </linearGradient>
          </defs>
          <path d={path + "L572 190H12Z"} fill="url(#area)" />
          <path
            d="M0 77.5H584"
            stroke="#f59e0b"
            strokeDasharray="6 5"
            strokeWidth="1.7"
          />
          <path
            d={path}
            stroke="#1a56c4"
            fill="none"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {weeks.map((w, i) => (
          <div
            key={w}
            className="tick"
            style={{ left: (x(i) / 584) * 100 + "%" }}
          >
            <button
              aria-label={w + " score " + values[i].toFixed(1) + "%"}
              onMouseEnter={() => setPoint(i)}
              onFocus={() => setPoint(i)}
              onClick={() => setPoint(i)}
              onBlur={() => setPoint(null)}
              style={{ top: y(values[i]) / 2 + "%" }}
            >
              {point === i && <strong>{values[i].toFixed(1)}%</strong>}
            </button>
            <span>{w}</span>
          </div>
        ))}
      </div>
    </section>
  );
};
