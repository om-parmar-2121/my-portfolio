"use client";

import { LoaderCircle, Music2, Pause, RotateCcw } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import styles from "./studio-bot.module.css";

const song = "Young And Beautiful";
const audioSource = "https://g4lc83zkmvefwphp.public.blob.vercel-storage.com/Lana%20Del%20Rey%20-%20Young%20And%20Beautiful.opus";

export function StudioBot() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "playing" | "error">("idle");
  const robot = useRef<HTMLButtonElement>(null);
  const eyes = useRef<HTMLSpanElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const request = useRef(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    function dismiss(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented || document.querySelector("dialog[open]")) return;
      event.preventDefault();
      setOpen(false);
      robot.current?.focus();
    }

    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [open]);

  function handleRobot() {
    const player = audio.current;
    if (!open && status === "idle" && player && !player.hasAttribute("src")) {
      player.preload = "metadata";
      player.src = audioSource;
    }
    setOpen(visible => !visible);
    if (reducedMotion) return;
    eyes.current?.getAnimations().forEach(animation => animation.cancel());
    eyes.current?.animate([{ transform: "scaleY(1)" }, { transform: "scaleY(.12)" }, { transform: "scaleY(1)" }], 320);
  }

  async function toggleSong() {
    const player = audio.current;
    if (!player) return;
    const attempt = ++request.current;
    if (!player.paused) {
      player.pause();
      setStatus("idle");
      return;
    }

    if (player.error) player.load();
    setStatus("loading");
    try {
      await player.play();
      if (attempt === request.current && !player.paused) setStatus("playing");
    } catch {
      if (attempt === request.current) setStatus("error");
    }
  }

  const action = { idle: "Play", loading: "Cancel loading", playing: "Pause", error: "Retry" }[status];

  return <div className={styles.widget}>
    <audio ref={audio} preload="none"
      onWaiting={event => { if (!event.currentTarget.paused) setStatus("loading"); }}
      onPlaying={event => { if (!event.currentTarget.paused) setStatus("playing"); }}
      onPause={event => { if (event.currentTarget.paused && !event.currentTarget.error) setStatus("idle"); }}
      onEnded={() => setStatus("idle")}
      onError={() => setStatus("error")} />
    <button type="button" ref={robot} className={styles.robot} aria-label="Robot music menu"
      aria-expanded={open} aria-controls="robot-music-control" onClick={handleRobot}>
      <span className={styles.eyes} ref={eyes} aria-hidden="true"><i /><i /></span>
    </button>

    <motion.div id="robot-music-control" className={styles.music} inert={!open}
      initial={false} animate={{ "--rise": open ? 0 : 1, opacity: open ? 1 : 0 }}
      transition={{ duration: reducedMotion ? 0 : .22, ease: "easeOut" }}>
      <button type="button" className={styles.glass} aria-label={action + " " + song} onClick={() => void toggleSong()}>
        {status === "loading" ? <LoaderCircle size={21} className={styles.spinner} aria-hidden="true" />
          : status === "playing" ? <Pause size={21} aria-hidden="true" />
          : status === "error" ? <RotateCcw size={21} aria-hidden="true" />
          : <Music2 size={21} aria-hidden="true" />}
      </button>
    </motion.div>
    <span role="status" className="sr-only">
      {open && status === "error" ? song + " is unavailable. Try again." : ""}
    </span>
  </div>;
}
