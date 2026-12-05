"use client";

import { useEffect, useState } from "react";

const format = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

export function LocalClock() {
  const [local, setLocal] = useState("");

  useEffect(() => {
    let timer: number;
    function update() {
      window.clearTimeout(timer);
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

  return (
    <div className="editorial-clock">
      <span>Ahmedabad time</span>
      {local ? <time dateTime={local}>{local} IST</time> : <span aria-label="Local time loading">--:-- IST</span>}
    </div>
  );
}
