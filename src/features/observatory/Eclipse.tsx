import styles from "./observatory.module.css";
import { PhasesLoader } from "@/components/ui/PhasesLoader";

export function Eclipse({ arriving = false }: { arriving?: boolean }) {
  return (
    <div className={arriving ? styles.arrival : styles.loading}
      role={arriving ? undefined : "status"} aria-hidden={arriving || undefined}>
      <PhasesLoader label="" />
      {!arriving && <span className="sr-only">Loading Om Parmar’s portfolio</span>}
    </div>
  );
}
