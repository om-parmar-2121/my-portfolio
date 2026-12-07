import { STATS_CONFIG, type CodeforcesData } from "@/data/stats";
import { activityRoute, count, fetchActivityJSON, record } from "@/lib/server/activity";

export const dynamic = "force-dynamic";
const { handle } = STATS_CONFIG.codeforces;
const api = "https://codeforces.com/api/";
const pageSize = 1000;
const maxPages = 4;

function problemKey(problem: Record<string, unknown> | undefined) {
  if (typeof problem?.index !== "string" || !problem.index) return null;
  if (Number.isSafeInteger(problem.contestId)) return JSON.stringify(["contest", problem.contestId, problem.index]);
  if (typeof problem.problemsetName === "string" && problem.problemsetName) {
    return JSON.stringify(["problemset", problem.problemsetName, problem.index]);
  }
  return null;
}

async function getResult(method: string) {
  const payload = record(await fetchActivityJSON(api + method));
  if (payload?.status !== "OK" || !Array.isArray(payload.result)) throw new Error("Invalid Codeforces response.");
  return payload.result as unknown[];
}

export const GET = activityRoute("handle", handle, async () => {
  const account = encodeURIComponent(handle);
  const [profile] = await getResult("user.info?handles=" + account);
  const user = record(profile);
  if (typeof user?.handle !== "string" || user.handle.toLowerCase() !== handle.toLowerCase()) throw new Error("Unexpected Codeforces profile.");

  const problems = new Map<string, number | null>();
  let complete = false;
  let unidentified = 0;
  for (let page = 0; page < maxPages; page++) {
    // Space requests to the same provider by at least two seconds.
    await new Promise(resolve => setTimeout(resolve, 2100));
    const from = 1 + page * pageSize;
    const submissions = await getResult(`user.status?handle=${account}&from=${from}&count=${pageSize}`);
    for (const submission of submissions) {
      const entry = record(submission);
      if (entry?.verdict !== "OK") continue;
      const problem = record(entry.problem);
      const key = problemKey(problem);
      if (!key) {
        unidentified++;
        continue;
      }
      const rating = problem?.rating;
      if (problems.get(key) == null) {
        problems.set(key, typeof rating === "number" && Number.isSafeInteger(rating) && rating > 0 ? rating : null);
      }
    }
    if (submissions.length < pageSize) {
      complete = true;
      break;
    }
  }

  const counts = new Map<number, number>();
  let unrated = 0;
  problems.forEach(rating => {
    if (rating === null) unrated++;
    else counts.set(rating, (counts.get(rating) ?? 0) + 1);
  });
  const data: CodeforcesData = {
    currentRating: user.rating == null ? null : count(user.rating),
    totalSolved: problems.size,
    buckets: Array.from(counts, ([rating, solved]) => ({ rating, solved })).sort((a, b) => a.rating - b.rating),
    unrated,
    complete,
    unidentified,
  };
  return { data, source: "platform", empty: complete && unidentified === 0 && problems.size === 0 };
});
