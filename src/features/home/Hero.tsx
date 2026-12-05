import { profileData } from "@/data/profile";
import { ButtonLink } from "@/components/ui/Editorial";
import styles from "./hero.module.css";

const layers = [
  { code: "UI", label: "React interfaces", detail: "TypeScript" },
  { code: "API", label: "Express services", detail: "Node.js" },
  { code: "DB", label: "Data models", detail: "MongoDB" },
];

export function Hero({ workId = "work" }: { workId?: string }) {
  const [firstName, ...lastName] = profileData.name.split(" ");

  return (
    <section className={"site-container " + styles.hero} aria-labelledby="intro-title">
      <div className={styles.intro}>
        <p className={styles.kicker}>Full-stack MERN developer</p>
        <h1 id="intro-title">{firstName} <em>{lastName.join(" ")}.</em></h1>
        <p className={styles.lead}>I build web applications across the stack, from the interface to the data behind it.</p>
        <div className={styles.actions}>
          <ButtonLink href={"#" + workId} primary>Explore my work</ButtonLink>
          <ButtonLink href={profileData.resumeUrl}>View r&eacute;sum&eacute;</ButtonLink>
        </div>
        {profileData.status.available && <p className={styles.availability}><span aria-hidden="true" />{profileData.status.text}</p>}
      </div>

      <aside className={styles.stack} aria-label="Technologies I build with">
        <p>My stack</p>
        <ul>
          {layers.map(({ code, label, detail }) => (
            <li key={code}>
              <span className={styles.layerCode}>{code}</span>
              <span><strong>{label}</strong><small>{detail}</small></span>
            </li>
          ))}
        </ul>
      </aside>
    </section>
  );
}
