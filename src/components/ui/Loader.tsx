"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/content/site";

/**
 * Curtain that holds until the first paint settles. It is time-based rather
 * than asset-based on purpose — the 3D layer streams in behind it and we
 * never want the page held hostage by a slow GPU.
 */
export function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const DURATION = 1500;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      // ease-out so it decelerates into 100
      setProgress(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // Dismissal is on a timer, not on the rAF chain: the 3D layer booting up
    // can starve animation frames, and the curtain must never outlive its
    // welcome because the GPU had a bad second.
    const dismiss = setTimeout(() => setDone(true), DURATION + 220);

    document.documentElement.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(dismiss);
      document.documentElement.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (done) document.documentElement.style.overflow = "";
  }, [done]);

  return (
    <AnimatePresence>
      {/* Every property the exit animates is declared up front. Without a
          resolvable start value the exit never reports complete, so
          AnimatePresence keeps the curtain mounted — an invisible full-screen
          div that swallows clicks and inflates the layout viewport. */}
      {!done && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-[#05040a]"
          initial={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
          animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
          exit={{ opacity: 0, filter: "blur(18px)", scale: 1.04 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative flex flex-col items-center gap-7 px-8">
            <motion.div
              className="font-display text-[clamp(2rem,7vw,4.5rem)] font-bold leading-none tracking-tight"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-gradient">{site.nickname}</span>
            </motion.div>

            <div className="h-px w-[min(72vw,22rem)] overflow-hidden bg-white/12">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-300 via-violet-400 to-pink-400"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="font-mono text-[0.65rem] tracking-[0.4em] text-haze/70">
              {String(progress).padStart(3, "0")} — LOADING GLASS
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
