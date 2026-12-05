import { STATS_CONFIG } from "@/data/stats";
import { activityRoute, count, fetchActivityJSON, record } from "@/lib/server/activity";

export const dynamic = "force-dynamic";
const { username } = STATS_CONFIG.leetcode;

function getCount(value: unknown, difficulty: string) {
  if (!Array.isArray(value)) throw new Error("Missing question counts.");
  return count(record(value.find((entry: unknown) => record(entry)?.difficulty === difficulty))?.count);
}

function dataFromProxy(value: unknown) {
  const data = record(value);
  return {
    totalSolved: count(data?.totalSolved), totalQuestions: count(data?.totalQuestions),
    easySolved: count(data?.easySolved), totalEasy: count(data?.totalEasy),
    mediumSolved: count(data?.mediumSolved), totalMedium: count(data?.totalMedium),
    hardSolved: count(data?.hardSolved), totalHard: count(data?.totalHard),
  };
}

function validated(data: ReturnType<typeof dataFromProxy>) {
  if (!data.totalQuestions || !data.totalEasy || !data.totalMedium || !data.totalHard ||
      data.totalSolved > data.totalQuestions || data.easySolved > data.totalEasy ||
      data.mediumSolved > data.totalMedium || data.hardSolved > data.totalHard) {
    throw new Error("Incomplete LeetCode counts.");
  }
  return data;
}

export const GET = activityRoute("username", username, async () => {
  try {
    const response = record(await fetchActivityJSON("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json", Referer: "https://leetcode.com" },
      body: JSON.stringify({
        query: "query ($username: String!) { allQuestionsCount { difficulty count } matchedUser(username: $username) { submitStatsGlobal { acSubmissionNum { difficulty count } } } }",
        variables: { username },
      }),
    }));
    const raw = record(response?.data);
    const questions = raw?.allQuestionsCount;
    const solved = record(record(raw?.matchedUser)?.submitStatsGlobal)?.acSubmissionNum;
    const data = validated({
      totalSolved: getCount(solved, "All"), totalQuestions: getCount(questions, "All"),
      easySolved: getCount(solved, "Easy"), totalEasy: getCount(questions, "Easy"),
      mediumSolved: getCount(solved, "Medium"), totalMedium: getCount(questions, "Medium"),
      hardSolved: getCount(solved, "Hard"), totalHard: getCount(questions, "Hard"),
    });
    return { data, source: "platform", empty: data.totalSolved === 0 };
  } catch {
    const data = validated(dataFromProxy(await fetchActivityJSON("https://alfa-leetcode-api.onrender.com/userProfile/" + encodeURIComponent(username))));
    return { data, source: "proxy", empty: data.totalSolved === 0 };
  }
});
