import { SectionTitle } from "@/components/ui/Editorial";
import { MotionAccent } from "@/components/ui/MotionAccent";
import { GithubCalendar } from "./GithubCalendar";
import { LeetcodeDiagnosis } from "./LeetcodeDiagnosis";
import { CodeforcesDiagnosis } from "./CodeforcesDiagnosis";
import "./activity.css";

export function DeveloperActivity() {
  return (
    <section id="stats" className="site-container editorial-section" aria-labelledby="stats-title">
      <div className="activity-header">
        <MotionAccent className="activity-sparkles" />
        <SectionTitle id="stats-title" aside={<p className="activity-intro">Repository contributions and competitive programming.</p>}>
          Developer <em>activity.</em>
        </SectionTitle>
      </div>
      <div className="activity-panels">
        <GithubCalendar />
        <div className="studio-stat-grid">
          <LeetcodeDiagnosis />
          <CodeforcesDiagnosis />
        </div>
      </div>
    </section>
  );
}
