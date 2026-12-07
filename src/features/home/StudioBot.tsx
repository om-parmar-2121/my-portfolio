"use client";

import { Minus, Plus, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { photos, tracks } from "@/data/playground";
import { CardSwap } from "@/features/playground/CardSwap";
import { MusicCards } from "@/features/playground/MusicCards";
import styles from "@/features/playground/playground.module.css";

const sections = ["Gallery", "Music"] as const;
type Section = (typeof sections)[number];

export function StudioBot() {
  const pathname = usePathname();
  return <PlaygroundLauncher key={pathname} />;
}

function PlaygroundLauncher() {
  const dialog = useRef<HTMLDialogElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [mini, setMini] = useState(false);
  const [section, setSection] = useState<Section>("Gallery");

  useEffect(() => {
    const robot = launcher.current;
    function updateVisibility() {
      robot?.toggleAttribute("data-paused", document.hidden);
    }

    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  function show() {
    if (!dialog.current || dialog.current.open) return;
    dialog.current.showModal();
    setOpen(true);
    dialog.current.querySelector<HTMLElement>('[aria-selected="true"]')?.focus();
  }

  function close() {
    const panel = dialog.current;
    panel?.querySelector("audio")?.pause();
    panel?.close();
  }

  function handleClose() {
    setOpen(false);
    launcher.current?.focus({ preventScroll: true });
  }

  function handleTabs(event: KeyboardEvent<HTMLDivElement>) {
    const next = event.key === "Home" ? "Gallery" : event.key === "End" ? "Music"
      : event.key === "ArrowLeft" || event.key === "ArrowRight"
        ? section === "Gallery" ? "Music" : "Gallery" : null;
    if (!next) return;
    event.preventDefault();
    setSection(next);
    event.currentTarget.querySelector<HTMLElement>(`[data-section="${next}"]`)?.focus();
  }

  return (
    <>
      <button type="button" ref={launcher} className={styles.robot} aria-label="Open Playground robot"
        aria-haspopup="dialog" aria-expanded={open} data-mini={mini} onClick={show}>
        <span className={styles.face} aria-hidden="true"><i /><i /></span>
      </button>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby="media-title" data-lenis-prevent
        onClose={handleClose}
        onCancel={event => { event.preventDefault(); close(); }}
        onClick={event => { if (event.target === event.currentTarget) close(); }}>
        <div className={styles.dialogSurface}>
          <div className={styles.dialogHeader}>
            <h2 id="media-title">Playground</h2>
            <div className={styles.controls}>
              <button type="button" className={styles.roundButton} aria-label={mini ? "Restore robot size" : "Minimise robot"}
                onClick={() => { setMini(!mini); close(); }}>
                {mini ? <Plus size={18} aria-hidden="true" /> : <Minus size={18} aria-hidden="true" />}
              </button>
              <button type="button" className={styles.roundButton} aria-label="Close Playground" onClick={close}>
                <X size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className={styles.tabs} role="tablist" aria-label="Playground sections" onKeyDown={handleTabs}>
            {sections.map(name => (
              <button key={name} type="button" role="tab" id={`media-tab-${name}`} data-section={name}
                aria-selected={section === name} aria-controls={`media-panel-${name}`}
                tabIndex={section === name ? 0 : -1} onClick={() => setSection(name)}>{name}</button>
            ))}
          </div>
          <div className={styles.mediaPanel} role="tabpanel" id="media-panel-Gallery" aria-labelledby="media-tab-Gallery" hidden={section !== "Gallery"}>
            {open && <CardSwap photos={photos} />}
          </div>
          <div className={styles.mediaPanel} role="tabpanel" id="media-panel-Music" aria-labelledby="media-tab-Music" hidden={section !== "Music"}>
            {open && <MusicCards tracks={tracks} />}
          </div>
        </div>
      </dialog>
    </>
  );
}
