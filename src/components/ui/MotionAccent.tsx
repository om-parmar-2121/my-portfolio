"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const SparklesCore = dynamic(() => import("./sparkles").then((module) => module.SparklesCore), { ssr: false });

export function MotionAccent({ className }: { className: string }) {
  const root = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = root.current;
    if (!target || typeof IntersectionObserver === "undefined") return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && !preference.matches));
    function followPreference() {
      observer.disconnect();
      if (preference.matches) setVisible(false);
      else observer.observe(target!);
    }
    followPreference();
    preference.addEventListener("change", followPreference);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", followPreference);
    };
  }, []);

  return (
    <span className={className} ref={root} aria-hidden="true">
      {visible && <SparklesCore className="h-full w-full" background="transparent" particleColor="#9CC7F5" particleDensity={30} minSize={.6} maxSize={1.7} speed={2} />}
    </span>
  );
}
