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
  { left: "5%", size: 3, color: "#F5C156", opacity: 0.55, duration: "18s", delay: "-4s", drift: "26px" },
  { left: "11%", size: 2, color: "#5CC0D4", opacity: 0.45, duration: "22s", delay: "-11s", drift: "-20px" },
  { left: "17%", size: 3.5, color: "#F5C156", opacity: 0.5, duration: "25s", delay: "-2s", drift: "30px" },
  { left: "23%", size: 2.5, color: "#FFF7EB", opacity: 0.35, duration: "19s", delay: "-15s", drift: "-24px" },
  { left: "29%", size: 3, color: "#5CC0D4", opacity: 0.5, duration: "21s", delay: "-7s", drift: "22px" },
  { left: "34%", size: 2, color: "#F5C156", opacity: 0.42, duration: "16s", delay: "-9s", drift: "-18px" },
  { left: "41%", size: 4, color: "#F5C156", opacity: 0.48, duration: "26s", delay: "-18s", drift: "34px" },
  { left: "47%", size: 2.5, color: "#5CC0D4", opacity: 0.44, duration: "20s", delay: "-5s", drift: "-26px" },
  { left: "53%", size: 3, color: "#FFF7EB", opacity: 0.36, duration: "23s", delay: "-13s", drift: "20px" },
  { left: "59%", size: 2, color: "#F5C156", opacity: 0.48, duration: "17s", delay: "-3s", drift: "-28px" },
  { left: "64%", size: 3.5, color: "#5CC0D4", opacity: 0.52, duration: "24s", delay: "-16s", drift: "25px" },
  { left: "70%", size: 2.5, color: "#F5C156", opacity: 0.46, duration: "19s", delay: "-8s", drift: "-22px" },
  { left: "75%", size: 3, color: "#FFF7EB", opacity: 0.38, duration: "28s", delay: "-20s", drift: "28px" },
  { left: "81%", size: 2, color: "#5CC0D4", opacity: 0.46, duration: "16s", delay: "-6s", drift: "-19px" },
  { left: "86%", size: 3.5, color: "#F5C156", opacity: 0.52, duration: "22s", delay: "-14s", drift: "24px" },
  { left: "91%", size: 2.5, color: "#5CC0D4", opacity: 0.44, duration: "20s", delay: "-10s", drift: "-25px" },
  { left: "96%", size: 3, color: "#F5C156", opacity: 0.45, duration: "24s", delay: "-1s", drift: "18px" },
  { left: "14%", size: 2, color: "#C96524", opacity: 0.45, duration: "21s", delay: "-19s", drift: "22px" },
  { left: "56%", size: 2.5, color: "#C96524", opacity: 0.4, duration: "23s", delay: "-12s", drift: "-22px" },
  { left: "88%", size: 2, color: "#FFF7EB", opacity: 0.35, duration: "18s", delay: "-7s", drift: "20px" },
];

/**
 * Full-viewport ambient atmospheric canvas with drifting aurora pools, a sweeping light ribbon, and rising sparks.
 */
export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
    >
      {/* Subtle architectural coordinate mesh across the backdrop */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(245, 193, 86, 0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(92, 192, 212, 0.45) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)",
        }}
      />

      {/* Drifting amber & teal nebula pools */}
      <div
        className="animate-orb-a absolute -left-32 top-[12%] h-[420px] w-[420px] rounded-full opacity-[0.11] blur-[110px] mix-blend-screen sm:h-[520px] sm:w-[520px]"
        style={{
          background:
            "radial-gradient(circle, rgba(245, 193, 86, 0.85) 0%, rgba(201, 101, 36, 0.38) 45%, transparent 72%)",
        }}
      />
      <div
        className="animate-orb-b absolute -right-32 top-[48%] h-[440px] w-[440px] rounded-full opacity-[0.12] blur-[110px] mix-blend-screen sm:h-[560px] sm:w-[560px]"
        style={{
          background:
            "radial-gradient(circle, rgba(92, 192, 212, 0.85) 0%, rgba(23, 50, 61, 0.45) 50%, transparent 72%)",
        }}
      />
      <div
        className="animate-orb-a absolute bottom-[-10%] left-[28%] h-[380px] w-[380px] rounded-full opacity-[0.09] blur-[115px] mix-blend-screen"
        style={{
          animationDelay: "-9s",
          background:
            "radial-gradient(circle, rgba(201, 101, 36, 0.8) 0%, rgba(245, 193, 86, 0.3) 50%, transparent 74%)",
        }}
      />

      {/* Sweeping diagonal light ribbon */}
      <div
        className="animate-beam-sweep absolute -top-1/3 left-0 h-[160vh] w-[220px] mix-blend-screen blur-3xl"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(245, 193, 86, 0.08), rgba(92, 192, 212, 0.06), transparent)",
        }}
      />

      {/* Luminous floating dust motes & sparks */}
      {PARTICLES.map((particle, idx) => {
        const style = {
          left: particle.left,
          bottom: "-4vh",
          width: `${particle.size}px`,
          height: `${particle.size}px`,
          backgroundColor: particle.color,
          boxShadow: `0 0 ${particle.size * 3}px ${particle.color}`,
          "--p-opacity": String(particle.opacity),
          "--p-duration": particle.duration,
          "--p-delay": particle.delay,
          "--p-drift": particle.drift,
        } as CSSProperties;

        return (
          <span
            key={idx}
            style={style}
            className="animate-particle-rise absolute rounded-full"
          />
        );
      })}
    </div>
  );
}
