import { difficulties, STATS_CONFIG, type ContestRating, type LeetCodeData } from "@/data/stats";
import { activityRoute, count, fetchActivityJSON, record } from "@/lib/server/activity";

export const dynamic = "force-dynamic";
const { username } = STATS_CONFIG.leetcode;

function questionCount(entries: unknown, difficulty: string) {
  if (!Array.isArray(entries)) return undefined;
  return record(entries.find(entry => record(entry)?.difficulty === difficulty))?.count;
}

function availableCount(value: unknown, solved: number) {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0 && value >= solved ? value : null;
}

function difficultyCounts(solved: (key: string) => unknown, available: (key: string) => unknown) {
  function entry(key: (typeof difficulties)[number]) {
    const amount = count(solved(key));
    return { solved: amount, available: availableCount(available(key), amount) };
  }
  return { Easy: entry("Easy"), Medium: entry("Medium"), Hard: entry("Hard") };
}

function contestRating(response: Record<string, unknown> | undefined): ContestRating {
  const raw = record(response?.data)?.userContestRanking;
  const rating = record(raw)?.rating;
  if (typeof rating === "number" && Number.isFinite(rating) && rating >= 0) return { status: "rated", value: rating };
  const errors = response?.errors;
  const failed = Array.isArray(errors) && errors.some(error => {
    const path = record(error)?.path;
    return !Array.isArray(path) || path[0] === "userContestRanking";
  });
  return { status: raw === null && !failed ? "unrated" : "unavailable" };
}

export const GET = activityRoute("username", username, async () => {
  try {
    const response = record(await fetchActivityJSON("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json", Referer: "https://leetcode.com" },
      body: JSON.stringify({
        query: "query ($username: String!) { allQuestionsCount { difficulty count } matchedUser(username: $username) { submitStatsGlobal { acSubmissionNum { difficulty count } } } userContestRanking(username: $username) { rating } }",
        variables: { username },
      }),
    }));
    const raw = record(response?.data);
    const solved = record(record(raw?.matchedUser)?.submitStatsGlobal)?.acSubmissionNum;
    const data: LeetCodeData = {
      totalSolved: count(questionCount(solved, "All")),
      difficulty: difficultyCounts(key => questionCount(solved, key), key => questionCount(raw?.allQuestionsCount, key)),
      contestRating: contestRating(response),
    };
    return { data, source: "platform", empty: data.totalSolved === 0 };
  } catch {
    const proxy = record(await fetchActivityJSON("https://alfa-leetcode-api.onrender.com/userProfile/" + encodeURIComponent(username)));
    const data: LeetCodeData = {
      totalSolved: count(proxy?.totalSolved),
      difficulty: difficultyCounts(key => proxy?.[key.toLowerCase() + "Solved"], key => proxy?.["total" + key]),
      contestRating: { status: "unavailable" },
    };
    return { data, source: "proxy", empty: data.totalSolved === 0 };
  }
});
