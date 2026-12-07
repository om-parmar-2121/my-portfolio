import { ArrowDown, Download } from "lucide-react";
import { LocalClock } from "@/components/layout/LocalClock";
import { profileData } from "@/data/profile";
import { EarthCanvas } from "@/features/home/EarthCanvas";
import styles from "./observatory.module.css";

function EarthDial() {
  return (
    <figure className={styles.instrument} aria-label="Earth and the local time in Ahmedabad">
      <div className={styles.dial}>
        <div aria-hidden="true" className={styles.scale} />
        <div aria-hidden="true" className={styles.path} />
        <div className={styles.earth} aria-hidden="true">
          <EarthCanvas className={styles.canvas} observatory />
        </div>
        <LocalClock bare className={styles.clock} />
      </div>
      <figcaption><span>Ahmedabad, India</span><i aria-hidden="true" />23.02° N &nbsp; 72.57° E</figcaption>
    </figure>
  );
}

export function ObservatoryHero() {
  return <section className={styles.hero} aria-labelledby="hero-name">
    <div className={styles.copy}>
      <p className={styles.role}><span aria-hidden="true" />Full-Stack MERN Developer</p>
      <h1 id="hero-name">Om <em>Parmar</em></h1>
      <p className={styles.intro}>I build full-stack web applications with React, TypeScript, Node.js, and MongoDB.</p>
      <div className={styles.actions}>
        <a href="#work">View Projects <ArrowDown size={16} aria-hidden="true" /></a>
        <a href={profileData.resumeUrl} download>Résumé <Download size={16} aria-hidden="true" /></a>
      </div>
    </div>
    <EarthDial />
    <div className={styles.footline}>
      <span className={styles.status}><i aria-hidden="true" />{profileData.status.text}</span>
    </div>
  </section>;
}
