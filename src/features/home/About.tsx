import { ArrowUpRight } from "lucide-react";
import { profileData } from "@/data/profile";
import { AboutStatement } from "./AboutStatement";
import styles from "./about.module.css";

export function About() {
  const linkedin = profileData.socials.find(({ name }) => name === "LinkedIn");

  return (
    <section className={styles.section} id="about" aria-labelledby="about-title" data-watcher-clearance>
      <div className={"site-container " + styles.layout}>
        <div className={styles.sidebar}>
          <h2 id="about-title">About</h2>
          <p>{profileData.location}</p>
          {linkedin && <a href={linkedin.url} className="ui-link">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>}
        </div>
        <AboutStatement />
      </div>
    </section>
  );
}
