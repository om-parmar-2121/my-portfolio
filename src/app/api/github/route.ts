import { STATS_CONFIG } from "@/data/stats";
import { activityRoute, count, fetchActivityJSON, record } from "@/lib/server/activity";

export const dynamic = "force-dynamic";
const { username } = STATS_CONFIG.github;

function day(value: unknown, countKey: string) {
  const item = record(value);
  if (!item || typeof item.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(item.date) || !Number.isFinite(Date.parse(item.date))) {
    throw new Error("Invalid calendar day.");
  }
  const amount = count(item[countKey]);
  const level = amount === 0 ? 0 : amount <= 2 ? 1 : amount <= 5 ? 2 : amount <= 9 ? 3 : 4;
  return { date: item.date, count: amount, level };
}

export const GET = activityRoute("username", username, async () => {
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    try {
      const response = record(await fetchActivityJSON("https://api.github.com/graphql", {
        method: "POST",
        headers: { Authorization: "Bearer " + token, "Content-Type": "application/json", "User-Agent": "Portfolio-App" },
        body: JSON.stringify({
          query: "query ($username: String!) { user(login: $username) { contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } } } } }",
          variables: { username },
        }),
      }));
      const calendar = record(record(record(record(response?.data)?.user)?.contributionsCollection)?.contributionCalendar);
      if (!Array.isArray(calendar?.weeks)) throw new Error("Missing contribution calendar.");
      const totalContributions = count(calendar.totalContributions);
      const days = calendar.weeks.flatMap((week: unknown) => {
        const entries = record(week)?.contributionDays;
        if (!Array.isArray(entries)) throw new Error("Invalid calendar week.");
        return entries.map((entry: unknown) => day(entry, "contributionCount"));
      });
      if (!days.length && totalContributions) throw new Error("Incomplete calendar.");
      return { data: { totalContributions, days }, source: "platform", empty: totalContributions === 0 };
    } catch {
      // A failed or invalid primary response can fall back to the public calendar.
    }
  }

  const response = record(await fetchActivityJSON("https://github-contributions-api.jogruber.de/v4/" + encodeURIComponent(username) + "?y=last"));
  if (!Array.isArray(response?.contributions)) throw new Error("Missing public calendar.");
  const days = response.contributions.map((entry: unknown) => day(entry, "count"));
  const totalContributions = days.reduce((total, entry) => total + entry.count, 0);
  return { data: { totalContributions, days }, source: "proxy", empty: totalContributions === 0 };
});
