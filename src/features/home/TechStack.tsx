"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./tech-stack.module.css";

const technologies = [
  { name: "React", logo: "react", detail: "Built the analytics, budget, and transaction views in FinTrack." },
  { name: "JavaScript", logo: "javascript", detail: "Browser interactivity, event handling, and asynchronous programming." },
  { name: "TypeScript", logo: "typescript", detail: "Used across FinTrack’s React frontend and MERN architecture." },
  { name: "Node.js", logo: "nodejs", detail: "Runs the StaffSphere backend and its role-aware REST API." },
  { name: "Express.js", logo: "express", detail: "Built the FinTrack REST API and separated authentication from transaction logic.", light: true },
  { name: "MongoDB", logo: "mongodb", detail: "Stores FinTrack’s financial data using MongoDB Atlas." },
  { name: "Next.js", logo: "nextjs", detail: "Powers this portfolio’s pages and coding activity API routes." },
  { name: "HTML", logo: "html5", detail: "Semantic page structure, accessible forms, and native controls." },
  { name: "CSS", logo: "css3", detail: "Responsive layouts, focus states, and reduced-motion styles in this portfolio." },
  { name: "Tailwind CSS", logo: "tailwindcss", detail: "Used to style the interfaces in FinTrack and StaffSphere." },
  { name: "Recoil", logo: "recoil", detail: "Used atoms and selectors to share state and derive filtered values in FinTrack.", light: true },
  { name: "Mongoose", logo: "mongoose", detail: "Structured data models for administrator, faculty, and student workflows in the College Management System." },
  { name: "MySQL", logo: "mysql", detail: "Relational database schemas and SQL queries." },
  { name: "JWT", logo: "jwt", detail: "Used for authentication in StaffSphere alongside role-based access controls.", light: true },
  { name: "Postman", logo: "postman", detail: "Used for REST API requests in FinTrack and StaffSphere." },
  { name: "Git", logo: "git", detail: "Version control, branching, and tracking changes to source code." },
  { name: "GitHub", logo: "github", detail: "Hosts the source repositories for FinTrack and StaffSphere.", light: true },
  { name: "C", logo: "c", detail: "Procedural programming with pointers, arrays, and explicit memory management." },
  { name: "C++", logo: "cplusplus", detail: "Algorithm implementation and standard-library data structures." },
];

export function TechStack() {
  const [selected, setSelected] = useState(technologies[0]);
  const [hovered, setHovered] = useState<typeof selected>();
  const [focused, setFocused] = useState<typeof selected>();
  const active = hovered ?? focused ?? selected;

  return (
    <section className={`site-container ${styles.section}`} id="skills" aria-labelledby="skills-title">
      <h2 id="skills-title" className="editorial-display">Tech <em>Stack</em></h2>
      <ul className={styles.index}>
        {technologies.map(technology => (
          <li key={technology.logo}>
            <button type="button" aria-pressed={selected === technology} data-preview={active === technology}
              onPointerEnter={event => {
                if (event.pointerType === "mouse") setHovered(technology);
              }}
              onPointerLeave={() => setHovered(undefined)}
              onFocus={event => {
                if (event.currentTarget.matches(":focus-visible")) {
                  setHovered(undefined);
                  setFocused(technology);
                }
              }}
              onBlur={() => setFocused(undefined)}
              onClick={() => {
                setSelected(technology);
                setHovered(undefined);
                setFocused(undefined);
              }}>
              <Image src={`/technologies/${technology.logo}.svg`} alt="" width={20} height={20}
                unoptimized loading="eager" className={technology.light ? styles.light : undefined} />
              <span>{technology.name}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className={styles.detail} aria-live="polite" aria-atomic="true">
        <span aria-hidden="true" className={`${styles.watermark} ${active.light ? styles.light : ""}`}
          style={{ backgroundImage: `url("/technologies/${active.logo}.svg")` }} />
        <strong>{active.name}</strong>
        <p>{active.detail}</p>
      </div>
    </section>
  );
}
