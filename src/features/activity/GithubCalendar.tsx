"use client";

import { STATS_CONFIG, type GitHubCalendarData } from "@/data/stats";
import { ActivityCard } from "./ActivityCard";
import { hasNumericFields, useActivityData } from "./useActivityData";

function isCalendar(data: unknown): data is GitHubCalendarData {
  if (!hasNumericFields(data, ["totalContributions"]) || data.success !== true || !Array.isArray(data.days)) return false;
  return data.days.every((day: unknown) => hasNumericFields(day, ["count", "level"]) && typeof day.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(day.date));
}

export function GithubCalendar() {
  const result = useActivityData("/api/github", isCalendar);
  const calendar = result.status === "ready" ? result.data : null;
  const days = calendar?.days ?? [];
  const firstDay = days[0]?.date;
  const offset = firstDay ? new Date(firstDay).getUTCDay() : 0;
  return (
    <ActivityCard title="GitHub" url={STATS_CONFIG.github.profileUrl} state={result.status}
      details={result.status === "ready" ? result.details : undefined} emptyText="No contributions appeared in the returned calendar.">
      {calendar && (
        <>
          <p className="studio-stat-total"><strong>{calendar.totalContributions.toLocaleString("en-IN")}</strong> contributions in the past year</p>
          {days.length > 0 && (
            <div className="studio-calendar-scroll" tabIndex={0} aria-label="Contribution calendar, scroll to see all weeks">
              <div className="studio-calendar" aria-hidden="true">
                {Array.from({ length: offset }, (_, index) => <span key={"pad-" + index} />)}
                {days.map((day) => <span key={day.date} data-level={Math.min(4, Math.max(0, day.level))} title={day.date + ": " + day.count + " contributions"} />)}
              </div>
            </div>
          )}
        </>
      )}
    </ActivityCard>
  );
}
