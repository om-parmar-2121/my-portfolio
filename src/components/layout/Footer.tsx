import Link from "next/link";
import { profileData } from "@/data/profile";
import { LocalClock } from "./LocalClock";
import styles from "./footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer} data-watcher-clearance>
      <div className={"site-container " + styles.inner}>
        <div>
          <Link href="/" className={styles.name}>{profileData.name}</Link>
          <div className={styles.location}>
            <p>{profileData.location}</p>
            <LocalClock />
          </div>
          {profileData.status.available && <p>{profileData.status.text}</p>}
        </div>
        <nav aria-label="Footer navigation">
          <Link className="ui-link" href="/work">Projects</Link>
          <a className="ui-link" href={profileData.resumeUrl}>R&eacute;sum&eacute;</a>
          <a className="ui-link" href="#top">Back to top</a>
        </nav>
      </div>
    </footer>
  );
}
