import type { ReactNode } from "react";
import { Starfield } from "@/features/observatory/Starfield";
import styles from "@/features/observatory/observatory.module.css";
import { Footer } from "@/components/layout/Footer";
import { Navigation } from "@/components/layout/Navigation";
import { AnchorScroll } from "@/components/layout/AnchorScroll";

export default function PortfolioLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.preview}>
      <Starfield />
      <AnchorScroll />
      <Navigation />
      <main id="content">{children}</main>
      <Footer />
    </div>
  );
}
