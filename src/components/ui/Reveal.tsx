"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  /** Fire once and stay revealed (default) or replay on every entry */
  once?: boolean;
};

/** Scroll-triggered entrance. Respects prefers-reduced-motion. */
export function Reveal({ children, delay = 0, y = 28, className, once = true }: Props) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, margin: "-12% 0px -12% 0px" }}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Splits a line into words and staggers them up from behind a clip mask.
 *
 * The scroll trigger lives on the *outer* element on purpose: an
 * IntersectionObserver accounts for ancestor `overflow: hidden`, so observing
 * the translated word itself would never fire — it starts fully outside its
 * own clip box. Variants propagate the state down instead.
 */
export function RevealWords({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  const words = text.split(" ");

  if (reduced) return <span className={className}>{text}</span>;

  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "-8% 0px -8% 0px" }}
    >
      {words.map((w, i) => (
        // The negative margin buys back the space the padding adds, so
        // descenders clear the clip mask without changing the line box.
        <span
          key={i}
          className="inline-block overflow-hidden align-bottom pb-[0.16em] -mb-[0.16em]"
        >
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "110%", opacity: 0 },
              shown: { y: "0%", opacity: 1 },
            }}
            transition={{
              duration: 0.9,
              delay: delay + i * 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {/* A trailing regular space collapses inside an inline-block —
                the words would run together without a non-breaking one. */}
            {w}
            {i < words.length - 1 ? "\u00a0" : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
