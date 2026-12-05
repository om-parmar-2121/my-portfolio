import type { CSSProperties } from "react";

interface SlideLoaderProps {
  label?: string;
  size?: number;
  className?: string;
}

export function SlideLoader({
  label = "Loading...",
  size = 48,
  className = "",
}: SlideLoaderProps) {
  return (
    <span
      role={label ? "status" : undefined}
      aria-hidden={label ? undefined : true}
      className={`inline-flex flex-col items-center justify-center gap-3 ${className}`}
    >
      <span
        aria-hidden="true"
        className="slide-loader"
        style={{ width: size, height: size, color: "#6FFC00" }}
      >
        {[0, 1, 2].map((index) => (
          <span
            key={index}
            className="slide-loader-dot"
            style={{ "--slide-index": index } as CSSProperties}
          />
        ))}
      </span>
      {label && <span className="sr-only">{label}</span>}
    </span>
  );
}
