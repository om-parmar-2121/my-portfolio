"use client";

import { STATS_CONFIG, type CodeforcesData } from "@/data/stats";
import { ActivityCard } from "./ActivityCard";
import { hasNumericFields, useActivityData } from "./useActivityData";

function isCodeforces(data: unknown): data is CodeforcesData {
  return hasNumericFields(data, ["totalSolved", "unrated", "unidentified"]) && data.success === true &&
    (data.currentRating === null || Number.isSafeInteger(data.currentRating)) &&
    typeof data.complete === "boolean" && Array.isArray(data.buckets) &&
    data.buckets.every(entry => hasNumericFields(entry, ["rating", "solved"]));
}

export function CodeforcesDiagnosis() {
  const result = useActivityData("/api/codeforces", isCodeforces, 25_000);
  const stats = result.status === "ready" ? result.data : null;
  const barMax = stats ? Math.max(1, stats.unrated, ...stats.buckets.map(bucket => bucket.solved)) : 1;
  const buckets = stats?.buckets.map(({ rating, solved }) => ({ label: String(rating), solved })) ?? [];
  if (stats) buckets.push({ label: "Unrated", solved: stats.unrated });

  return (
    <ActivityCard title="Codeforces" url={STATS_CONFIG.codeforces.profileUrl} state={result.status}
      details={result.status === "ready" ? result.details : undefined} emptyText="No accepted problems in the returned history.">
      {stats && <>
        <dl className="studio-codeforces-summary">
          <div><dt>Current rating</dt><dd>{stats.currentRating ?? "Unrated"}</dd></div>
          <div><dt>{stats.complete && stats.unidentified === 0 ? "Total unique solves" : "Unique solves in available data"}</dt><dd>{stats.totalSolved.toLocaleString("en-IN")}</dd></div>
        </dl>
        {!stats.complete && <p className="studio-chart-note">Counts cover the latest 4,000 submissions.</p>}
        {stats.unidentified > 0 && <p className="studio-chart-note">{stats.unidentified} accepted submissions skipped because the provider omitted a problem ID.</p>}
        <div className="studio-bucket-heading"><span>Problem rating</span><span>Solved</span></div>
        <div className="studio-bucket-scroll" data-lenis-prevent role="region" aria-label="Unique solves by Codeforces problem rating" tabIndex={0}>
          <ul className="studio-buckets">
            {buckets.map(({ label, solved }) => <li key={label}>
              <span>{label}</span>
              <progress max={barMax} value={solved} aria-hidden="true" />
              <strong>{solved.toLocaleString("en-IN")}</strong>
            </li>)}
          </ul>
        </div>
      </>}
    </ActivityCard>
  );
}
