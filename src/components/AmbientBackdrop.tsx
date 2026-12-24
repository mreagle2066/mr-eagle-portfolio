"use client";

import type { CSSProperties } from "react";

interface ParticleSpec {
  left: string;
  size: number;
  color: string;
  opacity: number;
  duration: string;
  delay: string;
  drift: string;
}

const PARTICLES: ParticleSpec[] = [
  { left: "6%", size: 3, color: "#F5C156", opacity: 0.5, duration: "16s", delay: "-3s", drift: "24px" },
  { left: "14%", size: 2.5, color: "#5CC0D4", opacity: 0.42, duration: "20s", delay: "-10s", drift: "-18px" },
  { left: "22%", size: 3.5, color: "#F5C156", opacity: 0.48, duration: "22s", delay: "-2s", drift: "26px" },
  { left: "31%", size: 2.5, color: "#FFF7EB", opacity: 0.34, duration: "18s", delay: "-13s", drift: "-20px" },
  { left: "39%", size: 3, color: "#5CC0D4", opacity: 0.46, duration: "19s", delay: "-6s", drift: "22px" },
  { left: "48%", size: 3.5, color: "#F5C156", opacity: 0.48, duration: "24s", delay: "-16s", drift: "-22px" },
  { left: "57%", size: 2.5, color: "#FFF7EB", opacity: 0.36, duration: "17s", delay: "-8s", drift: "18px" },
  { left: "66%", size: 3.5, color: "#5CC0D4", opacity: 0.48, duration: "21s", delay: "-14s", drift: "-24px" },
  { left: "75%", size: 3, color: "#F5C156", opacity: 0.46, duration: "18s", delay: "-5s", drift: "22px" },
  { left: "83%", size: 2.5, color: "#5CC0D4", opacity: 0.42, duration: "20s", delay: "-11s", drift: "-18px" },
  { left: "90%", size: 3, color: "#F5C156", opacity: 0.48, duration: "23s", delay: "-1s", drift: "20px" },
  { left: "95%", size: 2.5, color: "#C96524", opacity: 0.42, duration: "19s", delay: "-9s", drift: "-16px" },
];

/**
 * Lightweight GPU-only ambient background layer (pure radial gradients + transform-only particles, zero CSS blur filters).
 */
export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
    >
      {/* Subtle architectural coordinate mesh */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(245, 193, 86, 0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(92, 192, 212, 0.4) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Smooth zero-blur drifting aurora pools */}
      <div
        className="animate-orb-a absolute -left-36 top-[10%] h-[520px] w-[520px] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(245, 193, 86, 0.09) 0%, rgba(201, 101, 36, 0.04) 42%, transparent 70%)",
        }}
      />
      <div
        className="animate-orb-b absolute -right-36 top-[45%] h-[540px] w-[540px] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(92, 192, 212, 0.09) 0%, rgba(23, 50, 61, 0.05) 45%, transparent 70%)",
        }}
      />

      {/* Sweeping zero-blur diagonal light ribbon */}
      <div
        className="animate-beam-sweep absolute -top-1/3 left-0 h-[160vh] w-[200px] will-change-transform"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(245, 193, 86, 0.045), rgba(92, 192, 212, 0.035), transparent)",
        }}
      />

      {/* Luminous floating sparks (transform + opacity only) */}
      {PARTICLES.map((particle, idx) => {
        const style = {
          left: particle.left,
          bottom: "-4vh",
          width: `${particle.size}px`,
          height: `${particle.size}px`,
          backgroundColor: particle.color,
          "--p-opacity": String(particle.opacity),
          "--p-duration": particle.duration,
          "--p-delay": particle.delay,
          "--p-drift": particle.drift,
        } as CSSProperties;

        return (
          <span
            key={idx}
            style={style}
            className="animate-particle-rise absolute rounded-full will-change-transform"
          />
        );
      })}
    </div>
  );
}
