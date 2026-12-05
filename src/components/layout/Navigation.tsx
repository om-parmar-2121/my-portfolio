import Link from "next/link";
import { profileData } from "@/data/profile";
import { photos, tracks } from "@/data/playground";
import { ButtonLink } from "@/components/ui/Editorial";
import styles from "./navigation.module.css";

export function Navigation({ preview = false }: { preview?: boolean }) {
  return (
    <header className={styles.header} data-watcher-clearance>
      <div className={"site-container " + styles.nav}>
        <Link href={preview ? "#preview-top" : "/"} className={styles.brand}>
          <span aria-hidden="true">OP</span>{profileData.name}
        </Link>
        <nav aria-label={preview ? "Preview navigation" : "Main navigation"}>
          <Link href={preview ? "#preview-work" : "/#work"}>Work</Link>
          <Link href="/#about">About</Link>
          {!preview && <Link href="/#stats">Activity</Link>}
          {!preview && (photos.length > 0 || tracks.length > 0) && <Link href="/#playground">Playground</Link>}
          <Link href="/#contact">Contact</Link>
        </nav>
        <ButtonLink href={profileData.resumeUrl}>R&eacute;sum&eacute;</ButtonLink>
      </div>
    </header>
  );
}
