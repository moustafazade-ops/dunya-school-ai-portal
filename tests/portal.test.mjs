import test from "node:test";
import assert from "node:assert/strict";
import { analyze, mean } from "../src/analysis.ts";
import { courses, attendance, weeks } from "../src/data.ts";
import { handler } from "../netlify/functions/analyze.mjs";

const score = (values, concern = false) =>
  analyze([{ subject: "Example", values, concern }], 100);
test("The dashboard and the report share a consistent fictional scenario", () => {
  assert.ok(courses.every((c) => c.values.length === weeks.length));
  assert.equal(mean(courses.flatMap((c) => c.values)).toFixed(1), "87.7");
  assert.equal(mean(attendance), 97);
  const report = analyze(courses, mean(attendance));
  assert.equal(report.riskScore, 3);
  assert.equal(report.riskLevel, "Moderate");
  assert.equal(report.riskReasons.length, 2);
  assert.ok(report.riskReasons.every((reason) => reason.startsWith("Physics")));
});
test("A drop of exactly 15 points triggers a review", () => {
  assert.equal(score([90, 76]).riskScore, 0);
  assert.equal(score([90, 75]).riskScore, 2);
  assert.equal(score([90, 75], true).riskLevel, "Moderate");
});
test("Recovery and persistent difficulties produce different levels", () => {
  assert.equal(score([58, 90]).riskLevel, "Low");
  assert.equal(score([50, 50]).riskLevel, "High");
  assert.equal(score([]).riskScore, 0);
});
test("Attendance threshold excludes 90%", () => {
  assert.equal(analyze([], 90).riskScore, 0);
  assert.equal(analyze([], 89).riskScore, 2);
});
test("Live analysis defaults to disabled and ignores user input", async (t) => {
  delete process.env.ENABLE_AI;
  const post = { httpMethod: "POST", body: "untrusted input" };
  assert.equal((await handler(post)).statusCode, 404);
  process.env.ENABLE_AI = "true";
  process.env.OPENAI_KEY = "test-only";
  assert.equal((await handler({ httpMethod: "GET" })).statusCode, 404);
  let sent;
  t.mock.method(globalThis, "fetch", async (_, options) => {
    sent = options.body;
    return Response.json({
      output: [
        { content: [{ type: "output_text", text: "Example suggestion" }] },
      ],
    });
  });
  const response = await handler(post);
  assert.equal(JSON.parse(response.body).answer, "Example suggestion");
  assert.ok(!sent.includes(post.body));
  assert.ok(!sent.includes("test-only"));
});
test("Upstream exceptions do not leak error details", async (t) => {
  process.env.ENABLE_AI = "true";
  process.env.OPENAI_KEY = "test-only";
  t.mock.method(globalThis, "fetch", async () => {
    throw Error("private details");
  });
  const response = await handler({ httpMethod: "POST" });
  assert.equal(response.statusCode, 502);
  assert.equal(response.body, "Analysis unavailable");
});
