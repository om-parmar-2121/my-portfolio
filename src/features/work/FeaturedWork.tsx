import { projectsData } from "@/data/projects";
import { ProjectIndex } from "./ProjectIndex";
import styles from "./work.module.css";

export function FeaturedWork({ id = "work" }: { id?: string }) {
  return (
    <div className="site-container">
      <section className={styles.work} id={id} aria-labelledby={id + "-heading"} data-watcher-clearance>
        <div className={styles.workHeading} data-section-reveal>
          <h2 id={id + "-heading"}>Featured <em>work.</em></h2>
        </div>
        <ProjectIndex projects={projectsData.filter((project) => project.featured)} />
      </section>
    </div>
  );
}
