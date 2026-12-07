"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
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
  const [elapsed, setElapsed] = useState(0);
  const [front, setFront] = useState(0);
  const [mediaDuration, setMediaDuration] = useState<number>();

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
      setElapsed(0);
      setMediaDuration(undefined);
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

  if (!tracks.length) return <p>No tracks are available yet.</p>;
  const index = front % tracks.length;
  const track = tracks[index];
  const status = playback?.id === track.id ? playback.status : null;
  const playing = status === "playing" || status === "loading";
  const duration = status && mediaDuration ? mediaDuration : track.durationSeconds;
  const change = (step: number) => setFront((value) => (value + tracks.length + step) % tracks.length);
  const otherTrack = playback?.status === "playing" && playback.id !== track.id
    ? tracks.find(item => item.id === playback.id) : null;

  return (
    <div onKeyDown={event => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      change(event.key === "ArrowRight" ? 1 : -1);
    }}>
      <audio
        ref={audio}
        preload="none"
        onLoadedMetadata={(event) => {
          const player = event.currentTarget;
          if (player.currentSrc === active.current?.url && Number.isFinite(player.duration)) setMediaDuration(player.duration);
        }}
        onTimeUpdate={(event) => {
          if (event.currentTarget.currentSrc === active.current?.url) setElapsed(event.currentTarget.currentTime);
        }}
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
      <div className={styles.musicStack} data-layered={tracks.length > 1}>
        <article className={styles.track} data-status={status ?? undefined}>
          <div className={styles.artwork}><Image src={track.artwork} alt="" sizes="84px" fill /></div>
          <div className={styles.trackInfo}>
            <h3>{track.title}</h3>
            <p>{track.artist}{duration ? " · " + formatDuration(duration) : ""}</p>
            <p>Full track</p>
            {status === "loading" && <p role="status">Loading audio&hellip;</p>}
            {status === "error" && <p className={styles.audioError} role="status">Couldn&rsquo;t play this track. Try again.</p>}
          </div>
          <button type="button" className={styles.roundButton} aria-label={(playing ? "Pause " : "Play ") + track.title} onClick={() => void toggle(track)}>
            {playing ? <Pause aria-hidden="true" size={18} fill="currentColor" /> : <Play aria-hidden="true" size={18} fill="currentColor" />}
          </button>
          {status && status !== "error" && duration && <progress className={styles.playbackProgress} aria-label={track.title + " playback progress"} max={duration} value={elapsed} />}
        </article>
      </div>
      <div className={styles.caption}>
        <p role="status" className="sr-only">Track {index + 1} of {tracks.length}: {track.title} by {track.artist}</p>
        {otherTrack && <p className={styles.nowPlaying}>Playing {otherTrack.title}</p>}
        <div className={styles.controls}>
          <button type="button" className={styles.roundButton} aria-label="Previous track" onClick={() => change(-1)}><ArrowLeft size={18} aria-hidden="true" /></button>
          <span aria-hidden="true">{index + 1} / {tracks.length}</span>
          <button type="button" className={styles.roundButton} aria-label="Next track" onClick={() => change(1)}><ArrowRight size={18} aria-hidden="true" /></button>
        </div>
      </div>
    </div>
  );
}
