export type Course = {
  subject: string;
  values: number[];
  concern?: boolean;
  advice: string;
};
export const mean = (values: number[]) =>
  values.reduce((a, b) => a + b, 0) / values.length;

// Adapted from the original portal's weighted risk score and n8n attendance check.
export function analyze(grades: Course[], attendance: number) {
  let riskScore = 0;
  const riskReasons: string[] = [];
  const add = (points: number, reason: string) => {
    riskScore += points;
    riskReasons.push(reason + " (+" + points + ")");
  };
  for (const item of grades) {
    const { values, subject } = item;
    if (!values.length) continue;
    const avg = mean(values);
    const lowGrades = values.filter((v) => v < 70);
    const veryLowGrades = values.filter((v) => v <= 60);
    const last = values[values.length - 1];
    const trend = last - values[0];
    const recentAvg = mean(values.slice(-2));
    if (lowGrades.length >= 2 && avg < 75)
      add(3, subject + ": repeated scores below 70 with an average below 75");
    if (veryLowGrades.length === 1 && trend > 10)
      add(1, subject + ": recovery after a score of 60 or less");
    if (values.length >= 2 && last - values[values.length - 2] <= -15)
      add(
        2,
        subject + ": dropped from " + values[values.length - 2] + " to " + last,
      );
    if (recentAvg < 70) add(2, subject + ": recent average below 70");
    if (avg < 60) add(3, subject + ": overall average below 60");
    if (item.concern) add(1, subject + ": teacher requested follow-up");
  }
  if (attendance < 90) add(2, "Attendance below 90%");
  const riskLevel =
    riskScore >= 7 ? "High" : riskScore >= 3 ? "Moderate" : "Low";
  return { riskScore, riskReasons, riskLevel };
}
