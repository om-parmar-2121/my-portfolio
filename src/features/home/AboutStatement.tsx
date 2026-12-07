"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import styles from "./about.module.css";

export function AboutStatement() {
  const statement = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: statement, offset: ["start 92%", "end 60%"] });
  const intro = useTransform(scrollYProgress, [0, .35], ["var(--sky-muted)", "var(--starlight)"]);
  const craft = useTransform(scrollYProgress, [.25, .68], ["var(--sky-muted)", "var(--starlight)"]);
  const scope = useTransform(scrollYProgress, [.58, 1], ["var(--sky-muted)", "var(--starlight)"]);

  return (
    <p ref={statement} className={styles.statement}>
      <motion.span style={{ color: intro }}>I’m a Computer Engineering undergraduate who builds full-stack web applications.</motion.span>{" "}
      <motion.span style={{ color: craft }}>I work across <em>the whole application,</em></motion.span>{" "}
      <motion.span style={{ color: scope }}>from React interfaces to Express APIs, authentication, and MongoDB.</motion.span>
    </p>
  );
}
