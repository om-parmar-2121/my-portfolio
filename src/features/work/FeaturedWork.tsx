import Link from "next/link";
import { projectsData } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import styles from "./work.module.css";

export function FeaturedWork({ id = "work" }: { id?: string }) {
  return (
    <div className="site-container">
      <section className={styles.work} id={id} aria-labelledby={id + "-heading"} data-watcher-clearance>
        <div className={styles.workHeading} data-section-reveal>
          <h2 id={id + "-heading"}>Featured <em>work.</em></h2>
          <Link href="/work">Browse project archive</Link>
        </div>
        <div className={styles.grid}>
          {projectsData.filter((project) => project.featured).map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </section>
    </div>
  );
}
