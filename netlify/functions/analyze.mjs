// Only the bundled fictional scenario can be submitted. No client input is forwarded.
import { courses, attendance } from "../../src/data.ts";
import { analyze, mean } from "../../src/analysis.ts";
export async function handler(event) {
  const enabled = process.env.ENABLE_AI === "true" && process.env.OPENAI_KEY;
  if (event.httpMethod !== "POST" || !enabled)
    return { statusCode: 404, body: "Unavailable" };
  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + process.env.OPENAI_KEY,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(12000),
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        store: false,
        max_output_tokens: 240,
        instructions:
          "Review this fictional academic risk report. Identify the most relevant warning sign using the scores, then suggest two specific study steps in under 90 words. Plain text. Do not predict failure or diagnose.",
        input: JSON.stringify({
          report: analyze(courses, mean(attendance)),
          courses: courses.map(({ subject, values, note }) => ({
            subject,
            values,
            note,
          })),
        }),
      }),
    });
    if (!response.ok) throw Error();
    const data = await response.json();
    const answer = data.output
      ?.flatMap((o) => o.content ?? [])
      .find((c) => c.type === "output_text")?.text;
    if (!answer) throw Error();
    return { statusCode: 200, body: JSON.stringify({ answer }) };
  } catch {
    return { statusCode: 502, body: "Analysis unavailable" };
  }
}
