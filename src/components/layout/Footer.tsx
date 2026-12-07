import { FooterWordmark } from "./FooterWordmark";
import styles from "./footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer} data-watcher-clearance>
      <div className={"site-container " + styles.mark}>
        <FooterWordmark />
      </div>
    </footer>
  );
}
