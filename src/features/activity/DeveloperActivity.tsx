import { SectionTitle } from "@/components/ui/Editorial";
import { GithubCalendar } from "./GithubCalendar";
import { LeetcodeDiagnosis } from "./LeetcodeDiagnosis";
import { CodeforcesDiagnosis } from "./CodeforcesDiagnosis";
import "./activity.css";

export function DeveloperActivity() {
  return (
    <section id="stats" className="site-container editorial-section" aria-labelledby="stats-title">
      <SectionTitle id="stats-title" aside={<p className="activity-intro">Repository contributions and competitive programming.</p>}>
        Developer <em>activity.</em>
      </SectionTitle>
      <div className="activity-board">
        <GithubCalendar />
        <div className="studio-stat-grid">
          <LeetcodeDiagnosis />
          <CodeforcesDiagnosis />
        </div>
      </div>
    </section>
  );
}
