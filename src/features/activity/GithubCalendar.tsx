"use client";

import { useState, type KeyboardEvent } from "react";
import { STATS_CONFIG, type GitHubCalendarData } from "@/data/stats";
import { ActivityCard } from "./ActivityCard";
import { hasNumericFields, useActivityData } from "./useActivityData";

const dateLabel = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "UTC" });
const monthLabel = new Intl.DateTimeFormat("en-IN", { month: "short", timeZone: "UTC" });
const dayMs = 86_400_000;
const weekdays = [[1, "Mon"], [3, "Wed"], [5, "Fri"]] as const;
const levelLabels = ["0", "1–2", "3–5", "6–9", "10+"];

function dayDetails(day: GitHubCalendarData["days"][number]) {
  return `${dateLabel.format(new Date(day.date))} · ${day.count} ${day.count === 1 ? "contribution" : "contributions"}`;
}

function isCalendar(data: unknown): data is GitHubCalendarData {
  if (!hasNumericFields(data, ["totalContributions"]) || data.success !== true || !Array.isArray(data.days)) return false;
  return data.days.every((day: unknown) => hasNumericFields(day, ["count", "level"]) && Number(day.level) <= 4 &&
    typeof day.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(day.date) && Number.isFinite(Date.parse(day.date)));
}

function Heatmap({ days }: { days: GitHubCalendarData["days"] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const first = days[0].date;
  const last = days[days.length - 1].date;
  const detailsIndex = hoverIndex ?? selectedIndex;
  const selected = detailsIndex === null ? undefined : days[detailsIndex];
  const start = Date.parse(first) - new Date(first).getUTCDay() * dayMs;
  const cells = days.map(day => {
    const index = Math.round((Date.parse(day.date) - start) / dayMs);
    return { ...day, offset: index, week: Math.floor(index / 7), weekday: index % 7 };
  });
  const months = cells.filter((day, index) => index === 0 || day.date.slice(0, 7) !== cells[index - 1].date.slice(0, 7));
  const weeks = cells[cells.length - 1].week + 1;

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (!(event.target instanceof HTMLButtonElement)) return;
    const offset = cells[activeIndex].offset;
    const moves: Record<string, number> = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };
    const step = moves[event.key];
    if (step === undefined && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? cells.length - 1
      : cells.findIndex(day => day.offset === offset + step);
    if (next >= 0) event.currentTarget.querySelector<HTMLElement>(`[data-day-index="${next}"]`)?.focus();
  }

  return (
    <>
      <p className="studio-chart-note">
        <time dateTime={first}>{dateLabel.format(new Date(first))}</time>{" – "}
        <time dateTime={last}>{dateLabel.format(new Date(last))}</time>
      </p>
      <div className="studio-calendar-scroll" role="region" aria-label="Contribution calendar, scroll for all weeks">
        <div className="studio-calendar" role="group" aria-label="Daily contributions" aria-describedby="github-calendar-instructions"
          onKeyDown={navigate} onPointerLeave={() => setHoverIndex(null)}
          style={{ gridTemplateColumns: `2.15rem repeat(${weeks}, minmax(.92rem, 1fr))` }}>
          <p className="sr-only" id="github-calendar-instructions">Use arrow keys to move between days. Home and End go to the first and last day.</p>
          {months.filter((month, index) => !months[index + 1] || months[index + 1].week - month.week >= 3).map(month =>
            <span className="studio-calendar-label studio-calendar-month" aria-hidden="true" key={month.date} style={{ gridColumn: month.week + 2, gridRow: 1 }}>
              {monthLabel.format(new Date(month.date))}
            </span>)}
          {weekdays.map(([row, label]) =>
            <span className="studio-calendar-label" aria-hidden="true" key={label} style={{ gridColumn: 1, gridRow: row + 2 }}>{label}</span>)}
          {cells.map((day, index) => (
            <button type="button" className="studio-calendar-cell" key={day.date} data-level={day.level}
              data-day-index={index} data-selected={index === detailsIndex} tabIndex={index === activeIndex ? 0 : -1}
              aria-label={dayDetails(day)}
              onFocus={() => { setActiveIndex(index); setSelectedIndex(index); }}
              onPointerEnter={event => { if (event.pointerType !== "touch") setHoverIndex(index); }}
              onPointerLeave={() => setHoverIndex(null)}
              onClick={() => { setActiveIndex(index); setSelectedIndex(index); }}
              style={{ gridColumn: day.week + 2, gridRow: day.weekday + 2 }}
            />
          ))}
        </div>
      </div>
      <div className="studio-calendar-footer">
        <p className="studio-calendar-detail">{selected ? dayDetails(selected) : "Explore a day for its count."}</p>
        <div className="studio-calendar-legend" aria-label="Contribution levels from zero to ten or more">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((level) =>
            <span key={level} className="studio-calendar-cell" data-level={level}
              title={levelLabels[level] + " contributions"} aria-hidden="true" />)}
          <span>More</span>
        </div>
      </div>
    </>
  );
}

export function GithubCalendar() {
  const result = useActivityData("/api/github", isCalendar, 13_000);
  const calendar = result.status === "ready" ? result.data : null;
  return (
    <ActivityCard title="GitHub" url={STATS_CONFIG.github.profileUrl} state={result.status}
      details={result.status === "ready" ? result.details : undefined} emptyText="No contributions in the returned period.">
      {calendar && <>
        <p className="studio-stat-total"><strong>{calendar.totalContributions.toLocaleString("en-IN")}</strong> contributions</p>
        {calendar.days.length > 0 && <Heatmap days={calendar.days} />}
      </>}
    </ActivityCard>
  );
}
