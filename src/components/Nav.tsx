"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { nav, site } from "@/content/site";
import { useCoarseScrollProgress } from "@/hooks/useScrollStore";

export function Nav() {
  const progress = useCoarseScrollProgress();
  const [active, setActive] = useState<string>("about");
  const [open, setOpen] = useState(false);

  // Track which section owns the viewport centre
  useEffect(() => {
    const sections = nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <>
      {/* Scroll progress hairline */}
      <div className="fixed inset-x-0 top-0 z-[95] h-[2px] bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-cyan-300 via-violet-400 to-amber-300 transition-[width] duration-150 ease-out"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-[90] flex justify-center px-4 pt-4 sm:pt-6"
      >
        <nav className="glass glass-rim flex w-full max-w-3xl items-center justify-between gap-2 rounded-full px-3 py-2 sm:px-4">
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2 rounded-full px-2 py-1 font-display text-sm font-bold tracking-tight"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gradient-to-br from-cyan-300 to-violet-400" />
            </span>
            <span className="text-gradient">{site.nickname}</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 sm:flex">
            {nav.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  className={`relative block rounded-full px-3.5 py-1.5 text-[0.8rem] font-medium transition-colors ${
                    active === n.id ? "text-white" : "text-haze/70 hover:text-white"
                  }`}
                >
                  {active === n.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-white/12 ring-1 ring-inset ring-white/18"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {n.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={site.links.x}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full bg-white px-4 py-1.5 text-[0.78rem] font-semibold text-black transition-transform hover:scale-105 sm:block"
            >
              Follow
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="grid h-8 w-8 place-items-center rounded-full ring-1 ring-inset ring-white/20 sm:hidden"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 block h-[1.5px] w-4 bg-white transition-transform duration-300 ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-[1.5px] w-4 bg-white transition-transform duration-300 ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile sheet */}
      <motion.div
        initial={false}
        animate={open ? { opacity: 1, pointerEvents: "auto" } : { opacity: 0, pointerEvents: "none" }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[89] bg-black/70 backdrop-blur-xl sm:hidden"
        onClick={() => setOpen(false)}
      >
        <ul className="flex h-full flex-col items-center justify-center gap-2">
          {nav.map((n, i) => (
            <motion.li
              key={n.id}
              animate={open ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
              transition={{ delay: open ? i * 0.06 : 0, duration: 0.4 }}
            >
              <a
                href={`#${n.id}`}
                className="font-display text-3xl font-bold tracking-tight"
                onClick={() => setOpen(false)}
              >
                {n.label}
              </a>
            </motion.li>
          ))}
          <motion.li
            animate={open ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ delay: open ? nav.length * 0.06 : 0 }}
            className="mt-6"
          >
            <a
              href={site.links.x}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black"
            >
              Follow on X
            </a>
          </motion.li>
        </ul>
      </motion.div>
    </>
  );
}
