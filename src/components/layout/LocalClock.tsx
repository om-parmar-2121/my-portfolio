"use client";

import { useEffect, useState } from "react";
import { GeistPixelGrid } from "geist/font/pixel/grid";
import { PixelHeading } from "@/components/ui/pixel-heading-character";

const format = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

export function LocalClock({ className = "editorial-clock", bare = false }: { className?: string; bare?: boolean }) {
  const [local, setLocal] = useState("");

  useEffect(() => {
    let timer: number;
    function update() {
      window.clearTimeout(timer);
      if (document.hidden) return;
      const now = Date.now();
      setLocal(format.format(now));
      timer = window.setTimeout(update, 60_000 - now % 60_000);
    }
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  const digits = (
    <PixelHeading as="span" mode="uniform" defaultFontIndex={1} staticFont
      showLabel={false} aria-hidden="true"
      className={GeistPixelGrid.className}>
      {local || "--:--"}
    </PixelHeading>
  );

  if (bare) {
    return (
      <time className={className} dateTime={local || undefined}
        aria-label={local ? `Ahmedabad local time, ${local}, India Standard Time` : "Loading Ahmedabad local time"}>
        {digits}
      </time>
    );
  }

  return (
    <div className={className}>
      <span>Ahmedabad time</span>
      <time dateTime={local || undefined} aria-label={local ? `Ahmedabad local time, ${local}, India Standard Time` : "Loading Ahmedabad local time"}>
        {digits}{local && " IST"}
      </time>
    </div>
  );
}
