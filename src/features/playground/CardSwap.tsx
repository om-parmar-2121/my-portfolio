"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import type { Photo } from "@/data/playground";
import styles from "./playground.module.css";

// Adapted from the supplied Card Swap: keep the cards mounted and change their stack slots.
export function CardSwap({ photos }: { photos: Photo[] }) {
  const [front, setFront] = useState(0);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const count = photos.length;
  if (!count) return <p>No photographs are available yet.</p>;

  const activeIndex = front % count;
  const selected = photos[activeIndex];
  const change = (step: number) => setFront((index) => (index % count + count + step) % count);

  function finishSwipe(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (start?.id !== event.pointerId) return;
    drag.current = null;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy)) change(dx < 0 ? 1 : -1);
  }

  return (
    <div
      onKeyDown={(event) => {
        if (count < 2 || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
        event.preventDefault();
        change(event.key === "ArrowRight" ? 1 : -1);
      }}
    >
      <div
        className={styles.stack}
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0 || count < 2) return;
          drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerUp={finishSwipe}
        onLostPointerCapture={() => { drag.current = null; }}
        onPointerCancel={() => { drag.current = null; }}
      >
        {photos.map((photo, index) => {
          const slot = (index - activeIndex + count) % count;
          return (
            <div
              key={photo.id}
              className={styles.photo}
              style={{ "--slot": Math.min(slot, 3), zIndex: count - slot } as CSSProperties}
              aria-hidden={slot > 0 ? true : undefined}
              data-back={slot > 2 ? true : undefined}
            >
              <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 700px) 90vw, 520px" draggable={false} />
            </div>
          );
        })}
      </div>
      <div className={styles.caption}>
        <div>
          <p role="status">{selected.caption}<span className="sr-only">Photo {activeIndex + 1} of {count}. {selected.alt}</span></p>
        </div>
        {count > 1 && (
          <div className={styles.controls}>
            <button type="button" className={styles.roundButton} aria-label="Previous photo" onClick={() => change(-1)}><ArrowLeft size={18} aria-hidden="true" /></button>
            <span aria-hidden="true">{activeIndex + 1} / {count}</span>
            <button type="button" className={styles.roundButton} aria-label="Next photo" onClick={() => change(1)}><ArrowRight size={18} aria-hidden="true" /></button>
          </div>
        )}
      </div>
    </div>
  );
}
