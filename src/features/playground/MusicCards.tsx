"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Track } from "@/data/playground";
import styles from "./playground.module.css";

type Status = "loading" | "playing" | "paused" | "error";
type Playback = { id: string; status: Status };

function formatDuration(seconds: number) {
  const whole = Math.max(0, Math.floor(seconds));
  return Math.floor(whole / 60) + ":" + String(whole % 60).padStart(2, "0");
}

export function MusicCards({ tracks }: { tracks: Track[] }) {
  const audio = useRef<HTMLAudioElement>(null);
  const active = useRef<{ id: string; url: string } | null>(null);
  const session = useRef({ request: 0, timeout: undefined as number | undefined });
  const [playback, setPlayback] = useState<Playback | null>(null);

  useEffect(() => {
    const player = audio.current;
    const currentSession = session.current;
    return () => {
      currentSession.request++;
      window.clearTimeout(currentSession.timeout);
      player?.pause();
    };
  }, []);

  function report(id: string, status: Status) {
    window.clearTimeout(session.current.timeout);
    setPlayback({ id, status });
  }

  function startLoading(id: string) {
    report(id, "loading");
    const currentSession = session.current;
    const token = currentSession.request;
    currentSession.timeout = window.setTimeout(() => {
      if (currentSession.request !== token) return;
      currentSession.request++;
      audio.current?.pause();
      report(id, "error");
    }, 12_000);
  }

  async function toggle(track: Track) {
    const player = audio.current;
    if (!player) return;

    const token = ++session.current.request;
    if (active.current?.id === track.id && (!player.paused || playback?.status === "loading")) {
      player.pause();
      report(track.id, "paused");
      return;
    }

    if (active.current?.id !== track.id || player.error) {
      player.pause();
      player.src = track.src;
      active.current = { id: track.id, url: player.src };
      player.load();
    }

    startLoading(track.id);
    try {
      await player.play();
      if (session.current.request === token && !player.paused) report(track.id, "playing");
    } catch {
      if (session.current.request === token) report(track.id, "error");
    }
  }

  if (!tracks.length) return null;

  return (
    <section className={styles.mediaPanel} aria-labelledby="music-title">
      <h3 id="music-title">On repeat</h3>
      <audio
        ref={audio}
        preload="none"
        onWaiting={(event) => {
          const track = active.current;
          if (track && event.currentTarget.currentSrc === track.url && !event.currentTarget.paused) startLoading(track.id);
        }}
        onPlaying={(event) => {
          const track = active.current;
          if (track && event.currentTarget.currentSrc === track.url && !event.currentTarget.paused) report(track.id, "playing");
        }}
        onEnded={(event) => {
          const track = active.current;
          if (track && event.currentTarget.currentSrc === track.url && event.currentTarget.ended) report(track.id, "paused");
        }}
        onError={(event) => {
          const track = active.current;
          if (track && event.currentTarget.error) report(track.id, "error");
        }}
      />
      <ul className={styles.tracks}>
        {tracks.map((track) => {
          const status = playback?.id === track.id ? playback.status : null;
          const playing = status === "playing" || status === "loading";
          return (
            <li key={track.id} className={styles.track} data-status={status ?? undefined}>
              <div className={styles.artwork}><Image src={track.artwork} alt="" sizes="60px" fill /></div>
              <div className={styles.trackInfo}>
                <h4>{track.title}</h4>
                <p>{track.artist} <span aria-hidden="true">&middot;</span> {formatDuration(track.durationSeconds)}</p>
                {status === "loading" && <p role="status">Loading audio&hellip;</p>}
                {status === "error" && <p className={styles.audioError} role="status">Couldn&rsquo;t play this track. Try again.</p>}
              </div>
              <button type="button" className={"ui-button ui-button-icon " + styles.trackButton} aria-label={(playing ? "Pause " : "Play ") + track.title} onClick={() => void toggle(track)}>
                {playing ? <Pause aria-hidden="true" size={18} fill="currentColor" /> : <Play aria-hidden="true" size={18} fill="currentColor" />}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
