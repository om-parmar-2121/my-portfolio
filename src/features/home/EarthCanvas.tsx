"use client";

import { useEffect, useRef } from "react";
import createGlobe from "cobe";

export function EarthCanvas({ className, observatory = false }: { className: string; observatory?: boolean }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = host.current;
    if (!mount) return;
    const element = document.createElement("canvas");
    element.className = className;
    mount.append(element);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const density = Math.min(window.devicePixelRatio || 1, 1.5);
    const canvasSize = () => Math.max(1, Math.round(element.clientWidth));
    // Face the Indian Ocean so Africa and the Indian subcontinent share the lit hemisphere.
    let phi = observatory ? -2.36 : -1.25;
    let globe: ReturnType<typeof createGlobe>;
    try {
      globe = createGlobe(element, {
        devicePixelRatio: density,
        width: canvasSize(),
        height: canvasSize(),
        phi,
        theta: .20,
        dark: observatory ? 1 : 1.08,
        diffuse: 1.25,
        mapSamples: observatory ? 23000 : 12500,
        mapBrightness: 5,
        mapBaseBrightness: observatory ? .035 : .12,
        baseColor: observatory ? [.22, .47, .76] : [.24, .29, .39],
        markerColor: [1, 1, 1],
        glowColor: observatory ? [.1, .23, .46] : [.32, .48, .72],
        markers: [{ location: [23.0225, 72.5714], size: observatory ? .035 : .075 }],
      });
      if (!element.getContext("webgl2") && !element.getContext("webgl")) {
        globe.destroy();
        mount.replaceChildren();
        return;
      }
    } catch {
      mount.replaceChildren();
      return;
    }

    let visible = true;
    let frame = 0;
    let lastFrame = 0;
    const draw = () => {
      const size = canvasSize();
      globe.update({ width: size, height: size, phi });
    };
    const animate = (time: number) => {
      if (time - lastFrame >= 32) {
        phi += Math.min(time - lastFrame, 65) * (observatory ? .000035 : .00016);
        lastFrame = time;
        globe.update({ phi });
      }
      frame = requestAnimationFrame(animate);
    };
    const syncAnimation = () => {
      cancelAnimationFrame(frame);
      if (element.dataset.ready && visible && !document.hidden && !motion.matches) {
        lastFrame = performance.now();
        frame = requestAnimationFrame(animate);
      }
    };
    const resize = new ResizeObserver(draw);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncAnimation();
    });
    const onContextLost = () => {
      cancelAnimationFrame(frame);
      delete element.dataset.ready;
    };
    resize.observe(element);
    visibility.observe(element);
    motion.addEventListener("change", syncAnimation);
    document.addEventListener("visibilitychange", syncAnimation);
    element.addEventListener("webglcontextlost", onContextLost);
    draw();
    element.dataset.ready = "true";
    syncAnimation();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      motion.removeEventListener("change", syncAnimation);
      document.removeEventListener("visibilitychange", syncAnimation);
      element.removeEventListener("webglcontextlost", onContextLost);
      delete element.dataset.ready;
      globe.destroy();
      mount.replaceChildren();
    };
  }, [className, observatory]);

  return <div ref={host} style={{ width: "100%", height: "100%" }} aria-hidden="true" />;
}
