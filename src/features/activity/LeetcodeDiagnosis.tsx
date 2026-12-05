"use client";

import { STATS_CONFIG } from "@/data/stats";
import { ActivityBar, ActivityCard } from "./ActivityCard";
import { hasNumericFields, useActivityData } from "./useActivityData";

const fields = ["totalSolved", "easySolved", "totalEasy", "mediumSolved", "totalMedium", "hardSolved", "totalHard"] as const;
type LeetCodeData = Record<(typeof fields)[number], number>;

function isLeetCode(data: unknown): data is LeetCodeData {
  return hasNumericFields(data, [...fields]) && data.success === true;
}

export function LeetcodeDiagnosis() {
  const result = useActivityData("/api/leetcode", isLeetCode);
  const stats = result.status === "ready" ? result.data : null;
  return (
    <ActivityCard title="LeetCode" url={STATS_CONFIG.leetcode.profileUrl} state={result.status}
      details={result.status === "ready" ? result.details : undefined} emptyText="No solved problems are recorded for this profile yet.">
      {stats && (
        <>
          <p className="studio-stat-total"><strong>{stats.totalSolved}</strong> problems solved</p>
          <ActivityBar label="Easy" value={stats.easySolved} total={stats.totalEasy} />
          <ActivityBar label="Medium" value={stats.mediumSolved} total={stats.totalMedium} />
          <ActivityBar label="Hard" value={stats.hardSolved} total={stats.totalHard} />
        </>
      )}
    </ActivityCard>
  );
}
