"use client";

import { useEffect, useRef } from "react";
import styles from "./observatory.module.css";

// Generate a repeatable sky tile on the server and client. Each layer animates as one surface.
function starTile(count: number, seed: number) {
  const sample = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const stars = Array.from({ length: count }, () => {
    const x = (sample() * 900).toFixed(1);
    const y = (sample() * 630).toFixed(1);
    const size = (.35 + sample() * .8).toFixed(2);
    const alpha = (.26 + sample() * .62).toFixed(2);
    return `<circle cx="${x}" cy="${y}" r="${size}" opacity="${alpha}"/>`;
  }).join("");
  const tile = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="630" viewBox="0 0 900 630"><g fill="#d8e6fa">${stars}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(tile)}")`;
}

const distant = starTile(190, 17);
const glints = starTile(36, 41);

export function Starfield() {
  const field = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sync = () => field.current?.toggleAttribute("data-paused", document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);
  return <div ref={field} aria-hidden="true" className={styles.sky}>
    <div style={{ backgroundImage: distant }} />
    <div style={{ backgroundImage: glints }} />
  </div>;
}
