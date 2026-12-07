"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export function AnchorScroll() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;

    const header = document.querySelector("header");
    const measure = () => document.documentElement.style.setProperty("--header-height", (header?.offsetHeight || 0) + "px");
    const observer = new ResizeObserver(measure);
    if (header) observer.observe(header);
    measure();

    function configure() {
      stop?.();
      stop = undefined;
      if (motion.matches) return;

      const lenis = new Lenis({ autoRaf: true, smoothWheel: false, duration: .48 });

      function follow(event: MouseEvent) {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
        if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
        const url = new URL(link.href);
        if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search || !url.hash) return;
        let id: string;
        try { id = decodeURIComponent(url.hash.slice(1)); } catch { return; }
        const target = document.getElementById(id);
        if (!target) return;

        event.preventDefault();
        if (location.hash !== url.hash) history.pushState(null, "", url.hash);

        const destination = target.id === "top" ? document.querySelector<HTMLElement>("header a") : target;
        if (destination) {
          if (!destination.matches("a[href], [tabindex]")) {
            destination.tabIndex = -1;
            destination.addEventListener("blur", () => destination.removeAttribute("tabindex"), { once: true });
          }
          destination.focus({ preventScroll: true });
        }
        lenis.resize();
        lenis.scrollTo(target);
      }

      document.addEventListener("click", follow, true);
      stop = () => {
        document.removeEventListener("click", follow, true);
        lenis.destroy();
      };
    }

    configure();
    motion.addEventListener("change", configure);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--header-height");
      motion.removeEventListener("change", configure);
      stop?.();
    };
  }, []);

  return null;
}
