import Image from "next/image";
import Link from "next/link";
import { ButtonLink, Label } from "@/components/ui/Editorial";
import { projectStories } from "@/data/project-stories";
import type { ProjectItem } from "@/data/projects";
import styles from "./work.module.css";

export function CaseStudy({ project }: { project: ProjectItem }) {
  const story = projectStories[project.slug];
  return (
    <article className={"site-container editorial-page " + styles.caseStudy}>
      <Link href="/work" className={"ui-link " + styles.caseBack}>All projects</Link>
      <div className={styles.caseHeader}>
        <div>
          <Label>{project.category}</Label>
          <h1 className="editorial-display">{project.title}</h1>
          <p className="editorial-intro">{story?.description ?? project.tagline}</p>
          <div className="editorial-actions">
            {project.liveUrl && <ButtonLink href={project.liveUrl} primary>Open live project</ButtonLink>}
            <ButtonLink href={project.githubUrl}>Source on GitHub</ButtonLink>
          </div>
        </div>
        <dl className={styles.metadata}>
          <div><dt>Role</dt><dd>{project.role}</dd></div>
          <div><dt>Year</dt><dd>{project.year}</dd></div>
        </dl>
      </div>

      <figure className={styles.caseFigure} data-tone={story?.tone ?? "wine"}>
        <div className={styles.caseVisual}>
          <Image src={project.heroImage} alt={story?.screenshotAlt ?? project.title + " application screenshot"} fill sizes="(max-width: 1080px) 92vw, 992px" />
        </div>
        <figcaption>
          <span>{story?.screenshotAlt ?? project.title + " application screenshot"}</span>
          <a className="ui-link" href={project.heroImage}>Full-size screenshot</a>
        </figcaption>
      </figure>

      <div className={styles.caseBody}>
        <aside>
          <h2>On this page</h2>
          <nav aria-label="Case study sections">
            <a href="#problem">The problem</a>
            <a href="#contribution">My contribution</a>
            {story && <a href="#workflows">Key workflows</a>}
            <a href="#decision">Technical decision</a>
          </nav>
        </aside>
        <div>
          <section id="problem"><h2>The problem</h2><p>{project.challenge}</p></section>
          <section id="contribution"><h2>My contribution</h2><p>{story?.contribution ?? project.solution}</p></section>
          {story && (
            <section id="workflows">
              <h2>Key workflows</h2>
              <ol className={styles.workflows}>
                {story.workflows.map(({ label, description }) => (
                  <li key={label}><h3>{label}</h3><p>{description}</p></li>
                ))}
              </ol>
            </section>
          )}
          <section id="decision" className={styles.decision}>
            <h2>Technical decision</h2>
            {story && <h3>{story.decision.title}</h3>}
            <p>{story?.decision.rationale ?? project.solution}</p>
          </section>
          <section aria-labelledby="case-stack">
            <h2 id="case-stack">Technology stack</h2>
            <ul className="editorial-tags">{project.techStack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
          </section>
        </div>
      </div>
    </article>
  );
}
