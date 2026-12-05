import Image from "next/image";
import Link from "next/link";
import type { ProjectItem } from "@/data/projects";
import { projectStories } from "@/data/project-stories";
import styles from "./work.module.css";

export function ProjectCard({ project, compact = false }: { project: ProjectItem; compact?: boolean }) {
  const story = projectStories[project.slug];
  const caseUrl = "/work/" + project.slug;
  const Heading = compact ? "h2" : "h3";

  return (
    <article className={styles.card} data-tone={story?.tone ?? "wine"} data-compact={compact || undefined}>
      <Link className={styles.screenshot} href={caseUrl} aria-label={"Read the " + project.title + " case study"}>
        <Image src={project.heroImage} alt={story?.screenshotAlt ?? project.title + " application screenshot"} fill sizes="(max-width: 720px) 100vw, (max-width: 1250px) 50vw, 575px" />
      </Link>
      <div className={styles.cardCopy}>
        <p className={styles.label}>{project.category}</p>
        <Heading className={styles.projectTitle}><Link href={caseUrl}>{project.title}</Link></Heading>
        <p>{story?.description ?? project.tagline}</p>
        {story && <p className={styles.engineering}><strong>Engineering detail</strong>{story.engineering}</p>}
        <div className={styles.cardLinks}>
          <Link href={caseUrl}>Case study<span className="sr-only"> for {project.title}</span></Link>
          {project.liveUrl && <a href={project.liveUrl}>Live demo<span className="sr-only"> for {project.title}</span></a>}
          <a href={project.githubUrl}>Source code<span className="sr-only"> for {project.title}</span></a>
        </div>
      </div>
    </article>
  );
}
