import type { ReactNode } from "react";
import { PhasesLoader } from "@/components/ui/PhasesLoader";
import type { ActivityDetails } from "./useActivityData";

export function ActivityCard({ title, url, state, details, emptyText, children }: {
  title: "GitHub" | "LeetCode" | "Codeforces";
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
        <a className="studio-profile-mark" href={url} aria-label={"View " + title + " profile"} title={title + " profile"}>
          <span aria-hidden="true" style={{ maskImage: `url("/technologies/${title.toLowerCase()}.svg")` }} />
        </a>
      </div>
      {state === "loading" && <div className="studio-activity-pending"><PhasesLoader label={"Loading " + title + " activity"} /><span aria-hidden="true">Loading activity</span></div>}
      {state === "unavailable" && <p className="activity-intro" role="status">Activity is unavailable here. Visit the profile for the latest data.</p>}
      {details && (
        <>
          {details.stale && <p className="studio-chart-note" role="status">Showing saved activity. Refresh unavailable.</p>}
          {details.empty && <p className="activity-intro">{emptyText}</p>}
          {children}
        </>
      )}
    </article>
  );
}
