import { STATS_CONFIG, type ContributionDay } from "@/data/stats";
import { activityRoute, count, fetchActivityJSON, record } from "@/lib/server/activity";

export const dynamic = "force-dynamic";
const { username } = STATS_CONFIG.github;

function day(value: unknown, countKey: string): ContributionDay {
  const item = record(value);
  if (!item || typeof item.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(item.date) || !Number.isFinite(Date.parse(item.date))) {
    throw new Error("Invalid calendar day.");
  }
  const amount = count(item[countKey]);
  const level = amount === 0 ? 0 : amount <= 2 ? 1 : amount <= 5 ? 2 : amount <= 9 ? 3 : 4;
  return { date: item.date, count: amount, level };
}

function calendarData(entries: ReturnType<typeof day>[]) {
  const days = Array.from(new Map(entries.map(entry => [entry.date, entry])).values())
    .sort((a, b) => a.date.localeCompare(b.date));
  const totalContributions = days.reduce((total, entry) => total + entry.count, 0);
  return { totalContributions, days };
}

async function publicGitHubCalendar() {
  const response = await fetch("https://github.com/users/" + encodeURIComponent(username) + "/contributions", {
    cache: "no-store",
    headers: { "Accept-Language": "en-US" },
    signal: AbortSignal.timeout(4000),
  });
  if (!response.ok) throw new Error("GitHub public calendar is unavailable.");

  const html = await response.text();
  const counts = new Map<string, number>();
  const tooltips = Array.from(html.matchAll(/<tool-tip\b[^>]*\sfor="(contribution-day-component-[\d-]+)"[^>]*>\s*([^<]*)/g));
  for (const [, id, label] of tooltips) {
    const match = /^(No|\d[\d,]*) contributions? on\s/.exec(label.trim());
    if (match) counts.set(id, match[1] === "No" ? 0 : Number(match[1].replaceAll(",", "")));
  }

  const days = Array.from(html.matchAll(/<td\b[^>]*\sdata-date="[\d-]+"[^>]*>/g), ([cell]) => {
    const date = /\sdata-date="([^"]+)"/.exec(cell)?.[1];
    const id = /\sid="(contribution-day-component-[\d-]+)"/.exec(cell)?.[1];
    return day({ date, count: id ? counts.get(id) : undefined }, "count");
  });
  const data = calendarData(days);
  const first = data.days[0]?.date;
  const last = data.days.at(-1)?.date;
  if (!first || !last || data.days.length < 365 || data.days.length > 372 ||
      Date.parse(last) - Date.parse(first) !== (data.days.length - 1) * 86_400_000) {
    throw new Error("Incomplete GitHub public calendar.");
  }
  return data;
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
      const data = calendarData(days);
      return { data, source: "platform", empty: data.totalContributions === 0 };
    } catch {
      // A failed or invalid primary response can fall back to the public calendar.
    }
  }

  try {
    const response = record(await fetchActivityJSON("https://github-contributions-api.jogruber.de/v4/" + encodeURIComponent(username) + "?y=last"));
    if (!Array.isArray(response?.contributions) || !response.contributions.length) throw new Error("Missing public calendar.");
    const data = calendarData(response.contributions.map((entry: unknown) => day(entry, "count")));
    return { data, source: "proxy", empty: data.totalContributions === 0 };
  } catch {
    const data = await publicGitHubCalendar();
    return { data, source: "platform", empty: data.totalContributions === 0 };
  }
});
