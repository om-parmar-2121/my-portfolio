"use client";

import { useEffect, useState } from "react";
import { Watcher } from "./Watcher";
import "./Watcher.css";

export function StudioBot() {
  const [dismissed, setDismissed] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const areas = document.querySelectorAll("[data-watcher-clearance]");
    const inline = window.matchMedia("(max-width: 800px), (hover: none)");
    let observer: IntersectionObserver | undefined;

    function observeCorner() {
      observer?.disconnect();
      if (inline.matches || typeof IntersectionObserver === "undefined") {
        setBlocked(false);
        return;
      }
      const overlaps = new Set<Element>();
      const top = Math.max(0, document.documentElement.clientHeight - 190);
      const left = Math.max(0, document.documentElement.clientWidth - 260);
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) overlaps.add(entry.target);
          else overlaps.delete(entry.target);
        }
        setBlocked(overlaps.size > 0);
      }, { rootMargin: "-" + top + "px 0px 0px -" + left + "px" });
      areas.forEach((area) => observer?.observe(area));
    }

    observeCorner();
    window.addEventListener("resize", observeCorner);
    inline.addEventListener("change", observeCorner);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", observeCorner);
      inline.removeEventListener("change", observeCorner);
    };
  }, []);

  return (
    <aside className="studio-bot" aria-label="Portfolio robot" hidden={blocked}>
      {!blocked && !dismissed && <Watcher follow={35} bounce={18} size={100} shape="Cube" eyes="Slant" within="body" />}
      <button className="studio-bot-toggle" type="button" aria-expanded={!dismissed} onClick={() => setDismissed((value) => !value)}>
        {dismissed ? "Show robot" : "Hide robot"}
      </button>
    </aside>
  );
}
