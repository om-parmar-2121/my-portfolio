import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { projectStories } from "@/data/project-stories";
import styles from "./work.module.css";

export function ProjectIndex({ projects, heading = "h3" }: { projects: ProjectItem[]; heading?: "h2" | "h3" }) {
  const Heading = heading;

  return (
    <ul className={styles.index}>
      {projects.map((project) => (
        <li className={styles.project} key={project.id}>
          <div className={styles.projectIdentity}>
            <p>{project.category}</p>
            <Heading className={styles.projectTitle}>
              <Link href={"/work/" + project.slug}>{project.title} <ArrowUpRight size={22} aria-hidden="true" /></Link>
            </Heading>
          </div>
          <div className={styles.projectDetails}>
            <p>{projectStories[project.slug]?.description ?? project.tagline}</p>
            <ul className={styles.stack} aria-label={project.title + " technology stack"}>
              {project.techStack.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          </div>
          <div className={styles.projectLinks}>
            {project.liveUrl && <a href={project.liveUrl}>Live demo<span className="sr-only"> for {project.title}</span> <ArrowUpRight size={14} aria-hidden="true" /></a>}
            <a href={project.githubUrl}>GitHub<span className="sr-only"> repository for {project.title}</span> <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </li>
      ))}
    </ul>
  );
}
