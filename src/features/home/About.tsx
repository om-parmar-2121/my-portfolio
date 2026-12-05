import { Label } from "@/components/ui/Editorial";
import { capabilities } from "@/data/capabilities";
import { profileData } from "@/data/profile";
import styles from "./about.module.css";

export function About() {
  const linkedin = profileData.socials.find((social) => social.name === "LinkedIn");

  return (
    <section className={styles.section} id="about" aria-labelledby="about-title">
      <div className="site-container editorial-section">
        <div className={styles.bio}>
          <div>
            <Label>About me</Label>
            <h2 className="editorial-display" id="about-title">How I <em>build.</em></h2>
            <p className={styles.location}>{profileData.location}</p>
            {linkedin && <a href={linkedin.url} className="ui-link">LinkedIn profile</a>}
          </div>
          <div className={styles.notes}>
            {profileData.bioParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
        <div id="skills" className={styles.capabilities}>
          <h3>Capabilities</h3>
          <div className={styles.grid}>
            {capabilities.map(({ title, description, tools }) => (
              <article key={title} className={"ui-card " + styles.capability}>
                <h4>{title}</h4>
                <p>{description}</p>
                <ul className="editorial-tags">{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
              </article>
            ))}
          </div>
          <details className={styles.inventory}>
            <summary>See all tools and languages</summary>
            <ul className="editorial-tags">
              {profileData.skillsList.map(({ name }) => <li key={name}>{name}</li>)}
            </ul>
          </details>
        </div>
      </div>
    </section>
  );
}
