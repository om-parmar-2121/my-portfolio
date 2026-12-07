"use client";

import { useRef, type PointerEvent } from "react";
import styles from "./footer.module.css";

// Adapted from Aceternity's Text Hover Effect for the custom OM-DEV letter paths.
export function FooterWordmark() {
  const highlight = useRef<SVGRadialGradientElement>(null);

  function moveHighlight(event: PointerEvent<SVGSVGElement>) {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const svg = event.currentTarget;
    const bounds = svg.getBoundingClientRect();
    const { width, height } = svg.viewBox.baseVal;
    highlight.current?.setAttribute("cx", String((event.clientX - bounds.left) * width / bounds.width));
    highlight.current?.setAttribute("cy", String((event.clientY - bounds.top) * height / bounds.height));
  }

  return (
    <svg viewBox="0 0 1200 178.4" role="img" aria-label="OM-DEV" onPointerMove={moveHighlight}>
      <defs>
        <path id="footer-lettering" vectorEffect="non-scaling-stroke" d="M97 2C37 2 2 37 2 100s35 98 95 98 95-35 95-98S157 2 97 2Zm0 40c34 0 51 21 51 58s-17 58-51 58-51-21-51-58 17-58 51-58ZM217 198V2h46l61 92 61-92h46v196h-40V68l-67 99-67-99v130ZM459 86h92v30h-92ZM580 2h74c64 0 105 39 105 98s-41 98-105 98h-74Zm43 39v118h28c41 0 64-22 64-59s-23-59-64-59ZM787 2h163v38H830v39h105v37H830v44h120v38H787ZM979 2h46l64 152 63-152h46l-85 196h-48Z" />
        <linearGradient id="footer-outline">
          <stop stopColor="var(--interactive)" />
          <stop offset="1" stopColor="var(--gold)" />
        </linearGradient>
        <linearGradient id="footer-light">
          <stop stopColor="white" stopOpacity="0" />
          <stop offset=".5" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id="footer-sweep" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="200">
          <rect className={styles.sweep} width="360" height="200" fill="url(#footer-light)" />
        </mask>
        <radialGradient id="footer-pointer-light" ref={highlight} gradientUnits="userSpaceOnUse" cx="600" cy="90" r="185">
          <stop stopColor="white" />
          <stop offset=".25" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="footer-hover" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="200">
          <rect width="1200" height="200" fill="url(#footer-pointer-light)" />
        </mask>
      </defs>
      <use className={styles.outline} href="#footer-lettering" fill="none" stroke="url(#footer-outline)" />
      <use className={styles.light} href="#footer-lettering" fill="none" stroke="url(#footer-outline)" mask="url(#footer-sweep)" />
      <use className={styles.hoverLight} href="#footer-lettering" fill="none" stroke="url(#footer-outline)" mask="url(#footer-hover)" />
    </svg>
  );
}
