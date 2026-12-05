"use client";

import { useCallback, useId, useMemo } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import type { Container, ISourceOptions } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";
import { motion, useAnimation } from "motion/react";
import { cn } from "@/lib/utils";

type ParticlesProps = {
  id?: string;
  className?: string;
  background?: string;
  particleSize?: number;
  minSize?: number;
  maxSize?: number;
  speed?: number;
  particleColor?: string;
  particleDensity?: number;
};

export function SparklesCore({
  id, className, background, minSize, maxSize, speed, particleColor, particleDensity,
}: ParticlesProps) {
  const generatedId = useId();
  const controls = useAnimation();
  const options = useMemo<ISourceOptions>(() => ({
    background: { color: { value: background || "#0d47a1" } },
    fullScreen: { enable: false, zIndex: 1 },
    fpsLimit: 120,
    detectRetina: true,
    interactivity: {
      events: { onClick: { enable: true, mode: "push" } },
      modes: { push: { quantity: 4 } },
    },
    particles: {
      color: { value: particleColor || "#ffffff" },
      move: { enable: true, direction: "none", speed: { min: 0.1, max: 1 }, outModes: { default: "out" } },
      number: { density: { enable: true, width: 400, height: 400 }, value: particleDensity || 120 },
      opacity: {
        value: { min: 0.1, max: 1 },
        animation: { enable: true, speed: speed || 4, sync: false, startValue: "random" },
      },
      shape: { type: "circle" },
      size: { value: { min: minSize || 1, max: maxSize || 3 } },
    },
  }), [background, minSize, maxSize, speed, particleColor, particleDensity]);

  const particlesLoaded = useCallback(async (container?: Container) => {
    if (container) await controls.start({ opacity: 1, transition: { duration: 1 } });
  }, [controls]);

  return (
    <motion.div animate={controls} className={cn("opacity-0", className)}>
      <ParticlesProvider init={loadSlim}>
        <Particles id={id || generatedId} className="h-full w-full" particlesLoaded={particlesLoaded} options={options} />
      </ParticlesProvider>
    </motion.div>
  );
}
