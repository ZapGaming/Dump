"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/content/site";

function RotatingWord() {
  const [i, setI] = useState(0);

  // Longest word reserves the box so the line never reflows mid-swap.
  const widest = useMemo(
    () => site.hotwords.reduce((a, b) => (b.length > a.length ? b : a)),
    [],
  );

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % site.hotwords.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      <span
        aria-hidden
        className="invisible col-start-1 row-start-1 whitespace-nowrap"
      >
        {widest}
      </span>

      {/* Default (sync) mode keeps both words as static grid items in the same
          cell, so the outgoing one slides out under the clip mask. popLayout
          would absolutely position it, and the mask would eat it entirely. */}
      <AnimatePresence initial={false}>
        <motion.span
          key={i}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="col-start-1 row-start-1 whitespace-nowrap"
        >
          <span className="text-gradient">{site.hotwords[i]}</span>
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center px-5 pt-24 text-center"
    >
      {/* Local scrim: the knot is bright and busy right where the copy sits */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[42rem] w-[62rem] max-w-[130vw] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, rgba(5,4,10,0.82), rgba(5,4,10,0.55) 55%, transparent 78%)",
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.75, ease: [0.16, 1, 0.3, 1] }}
        className="glass glass-rim mb-7 flex items-center gap-2.5 rounded-full px-4 py-1.5"
      >
        <span className="animate-pulse-ring h-1.5 w-1.5 rounded-full bg-violet-300" />
        <span className="font-mono text-[0.63rem] tracking-[0.28em] text-haze">
          ZO COMPUTER AMBASSADOR
        </span>
      </motion.div>

      <h1 className="font-display text-[clamp(3rem,13vw,10rem)] font-bold leading-[0.85] tracking-[-0.045em]">
        {site.name.split(" ").map((word, wi) => (
          <span key={wi} className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
            <motion.span
              className="block"
              initial={{ y: "108%" }}
              animate={{ y: "0%" }}
              transition={{
                duration: 1.15,
                delay: 1.75 + wi * 0.11,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 2.15, ease: [0.16, 1, 0.3, 1] }}
        className="mt-7 font-display text-[clamp(1.05rem,2.6vw,1.7rem)] font-medium tracking-tight text-chalk/90"
      >
        Builds with AI. <RotatingWord />
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 2.3, ease: [0.16, 1, 0.3, 1] }}
        className="mt-5 max-w-[46ch] text-pretty text-[0.98rem] leading-relaxed text-haze"
      >
        {site.tagline}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 2.45, ease: [0.16, 1, 0.3, 1] }}
        className="mt-9 flex flex-wrap items-center justify-center gap-3"
      >
        <a
          href="#work"
          className="group relative overflow-hidden rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.04]"
        >
          <span className="relative z-10">See the work</span>
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-cyan-300 via-violet-300 to-pink-300 transition-transform duration-500 group-hover:translate-x-0" />
        </a>
        <a
          href="#zo"
          className="glass glass-rim rounded-full px-7 py-3 text-sm font-semibold transition-transform hover:scale-[1.04]"
        >
          Why Zo Computer
        </a>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.9, duration: 1 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-9 w-[22px] items-start justify-center rounded-full ring-1 ring-inset ring-white/25 p-1.5">
          <motion.span
            className="block h-1.5 w-1 rounded-full bg-white/70"
            animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
