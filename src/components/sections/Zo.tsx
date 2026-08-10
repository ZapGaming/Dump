"use client";

import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { zo } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { Reveal, RevealWords } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";

const ZoMonolith = dynamic(
  () => import("@/components/three/ZoMonolith").then((m) => m.ZoMonolith),
  { ssr: false, loading: () => <div className="aspect-square w-full" /> },
);

export function Zo() {
  return (
    <Section id="zo" eyebrow="02 — Favourite tool" auroraColors={["#22d3ee", "#f472b6"]}>
      {/* Headline block */}
      <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-center lg:gap-16">
        <div>
          <Reveal>
            <span className="glass glass-rim inline-flex items-center gap-2 rounded-full px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_#22d3ee]" />
              <span className="font-mono text-[0.6rem] tracking-[0.28em] text-haze">
                {zo.eyebrow.toUpperCase()}
              </span>
            </span>
          </Reveal>

          <h2 className="mt-6 font-display text-[clamp(2.8rem,9vw,6.5rem)] font-bold leading-[0.88] tracking-[-0.04em]">
            <span className="text-gradient">
              <RevealWords text={zo.heading} />
            </span>
          </h2>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[42ch] font-display text-[clamp(1.15rem,2.4vw,1.6rem)] font-medium leading-snug tracking-tight text-chalk">
              {zo.statement}
            </p>
          </Reveal>

          <div className="mt-6 max-w-[54ch] space-y-4">
            {zo.body.map((p, i) => (
              <Reveal key={i} delay={0.14 + i * 0.07}>
                <p className="text-[0.98rem] leading-[1.75] text-haze">{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.28}>
            <a
              href={zo.cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-cyan-300 via-violet-300 to-pink-300 px-7 py-3 text-sm font-bold text-black transition-transform hover:scale-[1.04]"
            >
              {zo.cta.label}
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <ZoMonolith />
        </Reveal>
      </div>

      {/* Feature tiles */}
      <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {zo.features.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.08}>
            <TiltCard glow={["#22d3ee", "#a78bfa"]} intensity={11}>
              <div className="glass glass-rim h-full rounded-3xl p-6">
                <span
                  aria-hidden
                  className="block text-2xl text-cyan-200 drop-shadow-[0_0_14px_rgba(34,211,238,0.6)]"
                >
                  {f.icon}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold tracking-tight">
                  {f.title}
                </h3>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-haze">{f.text}</p>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      {/* What I actually build with it */}
      <div className="mt-16">
        <Reveal>
          <h3 className="eyebrow mb-6">What I build with it</h3>
        </Reveal>
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {zo.uses.map((u, i) => (
            <motion.li
              key={u}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group flex items-center gap-5 py-4 transition-colors hover:bg-white/[0.03] sm:py-5"
            >
              <span className="font-mono text-[0.68rem] tabular-nums text-haze/50">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 text-[0.98rem] text-chalk/90 transition-transform duration-500 group-hover:translate-x-1.5 sm:text-[1.05rem]">
                {u}
              </span>
              <span
                aria-hidden
                className="text-haze/30 transition-all duration-500 group-hover:translate-x-1 group-hover:text-cyan-300"
              >
                →
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
