"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "motion/react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Max tilt in degrees */
  intensity?: number;
  /** Two hex colours for the glow that blooms behind the card on hover */
  glow?: [string, string];
  as?: "div" | "article" | "li";
  href?: string;
};

/**
 * A glass panel that tilts toward the cursor, tracks a specular spotlight,
 * and lifts a coloured glow behind itself. The whole "shiny glass" feel of
 * the site comes from this component plus the .glass utility.
 */
export function TiltCard({
  children,
  className = "",
  intensity = 9,
  glow = ["#a78bfa", "#22d3ee"],
  href,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const springCfg = { stiffness: 180, damping: 20, mass: 0.6 };
  const rotateX = useSpring(useTransform(my, [0, 1], [intensity, -intensity]), springCfg);
  const rotateY = useSpring(useTransform(mx, [0, 1], [-intensity, intensity]), springCfg);

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || reduced) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    mx.set(px);
    my.set(py);
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
  }

  function handleLeave() {
    mx.set(0.5);
    my.set(0.5);
  }

  const inner = (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={reduced ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`group relative isolate ${className}`}
      whileHover={reduced ? undefined : { scale: 1.015 }}
      transition={{ type: "spring", stiffness: 240, damping: 22 }}
    >
      {/* Coloured bloom behind the glass */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-60"
        style={{
          background: `radial-gradient(60% 60% at 30% 25%, ${glow[0]}, transparent 70%), radial-gradient(60% 60% at 75% 80%, ${glow[1]}, transparent 70%)`,
        }}
      />
      {/* Specular spotlight that follows the pointer */}
      <div
        aria-hidden
        className="spotlight pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {children}
    </motion.div>
  );

  const wrapperClass = "[perspective:1200px]";

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={`block ${wrapperClass}`}
      >
        {inner}
      </a>
    );
  }

  return <div className={wrapperClass}>{inner}</div>;
}
