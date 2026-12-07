"use client";

import { Phases } from "loading-dev";

export function PhasesLoader({
  label = "Loading...",
  size = 48,
  className = "",
}: { label?: string; size?: number; className?: string }) {
  return (
    <span role={label ? "status" : undefined} aria-hidden={label ? undefined : true}
      className={`inline-flex items-center justify-center ${className}`}>
      <Phases size={size} />
      {label && <span className="sr-only">{label}</span>}
    </span>
  );
}
