"use client";

import Image from "next/image";
import { Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./tech-constellation.module.css";

const categories = [
  {
    title: "Frontend",
    tools: [
      ["React", "react"], ["Next.js", "nextjs"], ["Tailwind CSS", "tailwindcss"],
      ["HTML", "html5"], ["CSS", "css3"],
    ],
  },
  { title: "Backend", tools: [["Node.js", "nodejs"], ["Express.js", "express"]] },
  { title: "Databases", tools: [["MongoDB", "mongodb"], ["MySQL", "mysql"], ["Mongoose", "mongoose"]] },
  {
    title: "Languages",
    tools: [["JavaScript", "javascript"], ["TypeScript", "typescript"], ["C", "c"], ["C++", "cplusplus"]],
  },
  { title: "State & Auth", tools: [["Recoil", "recoil"], ["JWT", "jwt"]] },
  { title: "Developer Tools", tools: [["Git", "git"], ["GitHub", "github"], ["Postman", "postman"]] },
] as const;

const monochrome = new Set(["express", "github", "recoil", "jwt"]);

export function TechConstellation() {
  const grid = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<{ index: number; source: "hover" | "press" } | null>(null);
  const expanded = active !== null;

  useEffect(() => {
    if (!expanded) return;
    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !grid.current?.contains(event.target)) setActive(null);
    }
    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);
    }
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [expanded]);

  return (
    <section className="site-container editorial-section" id="skills" aria-labelledby="skills-title">
      <h2 id="skills-title" className="editorial-display">Technology <em>stack</em></h2>
      <ul ref={grid} className={styles.grid}>
        {categories.map(({ title, tools }, index) => {
          const open = active?.index === index;
          return (
            <li key={title} className={styles.card} data-open={open}
              onPointerEnter={event => {
                if (event.pointerType === "mouse" && window.matchMedia("(any-hover: hover)").matches) {
                  setActive(current => current?.index === index ? current : { index, source: "hover" });
                }
              }}
              onPointerLeave={() => setActive(current => current?.index === index && current.source === "hover" ? null : current)}>
              <button type="button" className={styles.trigger} aria-expanded={open} aria-controls={`skill-category-${index}`}
                onClick={() => setActive(current => current?.index === index ? null : { index, source: "press" })}
                onBlur={() => setActive(current => current?.index === index && current.source === "press" ? null : current)}>
                <span className={styles.title}>{title}</span>
                <Plus className={styles.indicator} size={21} aria-hidden="true" />
              </button>
              <div id={`skill-category-${index}`} className={styles.popup} hidden={!open}>
                <p aria-hidden="true">{title}</p>
                <ul className={styles.logos} aria-label={`${title} technologies`}>
                  {tools.map(([name, logo]) => (
                    <li key={logo}>
                      <Image src={`/technologies/${logo}.svg`} alt="" width={30} height={30}
                        className={monochrome.has(logo) ? styles.lightLogo : undefined} />
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
