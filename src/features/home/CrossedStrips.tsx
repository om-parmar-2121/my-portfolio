import styles from "./crossed-strips.module.css";

const tracks = [
  ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
  ["Data Structures", "Algorithms", "REST APIs", "Authentication", "Role-based Access", "State Management"],
];

export function CrossedStrips() {
  return (
    <div className={styles.crossing}>
      <p className="sr-only">{tracks.flat().join(", ")}</p>
      {tracks.map((terms) => (
        <div key={terms[0]} className={styles.band} aria-hidden="true">
          <div className={styles.track}>
            {[0, 1].map((copy) => (
              <div className={styles.repeat} key={copy}>
                {terms.map((term) => <span key={term}>{term}<i className={styles.star} /></span>)}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
