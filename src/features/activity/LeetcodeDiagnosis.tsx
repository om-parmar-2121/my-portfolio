"use client";

import { difficulties, STATS_CONFIG, type LeetCodeData } from "@/data/stats";
import { ActivityCard } from "./ActivityCard";
import { hasNumericFields, useActivityData } from "./useActivityData";

function isLeetCode(data: unknown): data is LeetCodeData {
  if (!hasNumericFields(data, ["totalSolved"]) || data.success !== true) return false;
  const counts = data.difficulty as LeetCodeData["difficulty"] | undefined;
  const rating = data.contestRating as LeetCodeData["contestRating"] | undefined;
  return (rating?.status === "unrated" || rating?.status === "unavailable" ||
      (rating?.status === "rated" && Number.isFinite(rating.value))) &&
    difficulties.every(key => {
      const entry = counts?.[key];
      return hasNumericFields(entry, ["solved"]) &&
        (entry.available === null || (Number.isSafeInteger(entry.available) && entry.available > 0 && entry.available >= entry.solved));
    });
}

function DifficultyRings({ stats }: { stats: LeetCodeData }) {
  const rating = stats.contestRating;
  const ratingValue = rating.status === "rated"
    ? Math.round(rating.value).toLocaleString("en-IN")
    : rating.status === "unrated" ? "Unrated" : "Unavailable";

  return (
    <div className="studio-leetcode">
      <div className="studio-rings">
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <circle className="studio-ring-guide" cx="100" cy="100" r="97" />
          {difficulties.map((difficulty, index) => {
            const { solved, available } = stats.difficulty[difficulty];
            const radius = 89 - index * 14;
            return (
              <g key={difficulty} data-difficulty={difficulty} transform="rotate(-90 100 100)">
                <circle className="studio-ring-track" cx="100" cy="100" r={radius}
                  strokeDasharray={available === null ? "2 4" : undefined} />
                {available !== null && solved > 0 &&
                  <circle className="studio-ring-progress" cx="100" cy="100" r={radius} pathLength={100}
                    strokeDasharray={`${100 * solved / available} 100`} />}
              </g>
            );
          })}
        </svg>
        <span className="studio-ring-rating" aria-hidden="true" data-rated={rating.status === "rated"}>{ratingValue}</span>
      </div>
      <dl className="studio-leetcode-legend">
        {difficulties.map(difficulty => {
          const { solved, available } = stats.difficulty[difficulty];
          return <div key={difficulty} data-difficulty={difficulty}>
            <dt>{difficulty}</dt>
            <dd>{solved.toLocaleString("en-IN")} / {available?.toLocaleString("en-IN") ?? "total unavailable"}</dd>
          </div>;
        })}
        <div className="studio-contest-rating"><dt>Contest rating</dt><dd>{ratingValue}</dd></div>
      </dl>
    </div>
  );
}

export function LeetcodeDiagnosis() {
  const result = useActivityData("/api/leetcode", isLeetCode);
  const stats = result.status === "ready" ? result.data : null;
  return (
    <ActivityCard title="LeetCode" url={STATS_CONFIG.leetcode.profileUrl} state={result.status}
      details={result.status === "ready" ? result.details : undefined} emptyText="No solved problems are recorded for this profile yet.">
      {stats && <>
        <p className="studio-stat-total"><strong>{stats.totalSolved}</strong> problems solved</p>
        <DifficultyRings stats={stats} />
      </>}
    </ActivityCard>
  );
}
