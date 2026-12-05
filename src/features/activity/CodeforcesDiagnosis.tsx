"use client";

import { STATS_CONFIG } from "@/data/stats";
import { ActivityCard } from "./ActivityCard";
import { useActivityData } from "./useActivityData";

type CodeforcesData = { currentRating: number | null; maxRating: number | null; rank: string | null };

function isCodeforces(data: unknown): data is CodeforcesData {
  if (!data || typeof data !== "object") return false;
  const fields = data as Record<string, unknown>;
  return fields.success === true &&
    (fields.currentRating === null || Number.isSafeInteger(fields.currentRating)) &&
    (fields.maxRating === null || Number.isSafeInteger(fields.maxRating)) &&
    (fields.rank === null || typeof fields.rank === "string");
}

export function CodeforcesDiagnosis() {
  const result = useActivityData("/api/codeforces", isCodeforces);
  const stats = result.status === "ready" ? result.data : null;
  return (
    <ActivityCard title="Codeforces" url={STATS_CONFIG.codeforces.profileUrl} state={result.status}
      details={result.status === "ready" ? result.details : undefined} emptyText="Codeforces has no rating for this profile yet.">
      {stats && (
        <>
          {stats.currentRating !== null && <p className="studio-stat-total"><strong>{stats.currentRating}</strong> current rating</p>}
          <dl className="studio-rating">
            {stats.rank && <div><dt>Rank</dt><dd className="capitalize">{stats.rank}</dd></div>}
            {stats.maxRating !== null && <div><dt>Peak rating</dt><dd>{stats.maxRating}</dd></div>}
          </dl>
        </>
      )}
    </ActivityCard>
  );
}
