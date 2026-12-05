import { SectionTitle } from "@/components/ui/Editorial";
import { photos, tracks } from "@/data/playground";
import { CardSwap } from "./CardSwap";
import { MusicCards } from "./MusicCards";
import styles from "./playground.module.css";

export function Playground() {
  if (!photos.length && !tracks.length) return null;

  return (
    <section id="playground" className="site-container editorial-section" aria-labelledby="playground-title" data-watcher-clearance>
      <SectionTitle id="playground-title">Playground.</SectionTitle>
      <div className={styles.grid}>
        {photos.length > 0 && <CardSwap photos={photos} />}
        {tracks.length > 0 && <MusicCards tracks={tracks} />}
      </div>
    </section>
  );
}
