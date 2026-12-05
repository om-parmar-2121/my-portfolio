import type { ReactNode } from "react";
import { SlideLoader } from "@/components/ui/SlideLoader";
import type { ActivityDetails } from "./useActivityData";

const timestamp = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" });

export function ActivityCard({ title, url, state, details, emptyText, children }: {
  title: string;
  url: string;
  state: "loading" | "ready" | "unavailable";
  details?: ActivityDetails;
  emptyText: string;
  children?: ReactNode;
}) {
  return (
    <article className="studio-activity-card" data-state={state}>
      <div className="studio-activity-heading">
        <h3>{title}</h3>
        <a className="ui-link" href={url} aria-label={"View " + title + " profile"}>View profile</a>
      </div>
      {state === "loading" && <div className="studio-activity-pending"><SlideLoader label={"Loading " + title + " activity"} /><span aria-hidden="true">Loading activity</span></div>}
      {state === "unavailable" && <p className="activity-intro" role="status">Activity is unavailable here. Visit the profile for the latest data.</p>}
      {details && (
        <>
          <p className="studio-activity-source" role="status">
            {details.freshness === "cached" ? "Cached" : details.source === "platform" ? "Live" : "Fetched"}
            {details.source === "proxy" && " · Public proxy"}
            {details.stale && " · Refresh unavailable"}
            {" · "}<time dateTime={details.fetchedAt}>{timestamp.format(new Date(details.fetchedAt))} UTC</time>
          </p>
          {details.empty ? <p className="activity-intro">{emptyText}</p> : children}
        </>
      )}
    </article>
  );
}

export function ActivityBar({ label, value, total }: { label: string; value: number; total: number }) {
  const denominator = Math.max(1, total, value);
  return (
    <div className="studio-activity-bar">
      <div><span>{label}</span><strong>{value}{total > 0 && " / " + total}</strong></div>
      <progress max={denominator} value={Math.max(0, value)} aria-label={label} />
    </div>
  );
}
