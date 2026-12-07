import Link from "next/link";
import Image from "next/image";
import { profileData } from "@/data/profile";
import styles from "./navigation.module.css";

export function Navigation() {
  return (
    <header className={styles.header} data-watcher-clearance>
      <div className={"site-container " + styles.nav}>
        <Link href="/" className={styles.brand} aria-label={profileData.name + " home"}>
          <Image
            src="/assets/Black%20Hole.png"
            alt=""
            width={50}
            height={50}
            unoptimized
          />
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/#work">Work</Link>
          <Link href="/#about">About</Link>
          <Link href="/#stats">Activity</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
