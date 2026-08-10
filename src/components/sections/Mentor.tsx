"use client";

import { motion } from "motion/react";
import { mentor } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { Reveal, RevealWords } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";

function List({
  title,
  items,
  accent,
  marker,
}: {
  title: string;
  items: readonly string[];
  accent: string;
  marker: string;
}) {
  return (
    <TiltCard glow={[accent, "#ffffff"]} intensity={6}>
      <div className="glass glass-rim h-full rounded-3xl p-7">
        <h3 className="flex items-center gap-2.5 font-display text-base font-bold tracking-tight">
          <span
            className="grid h-6 w-6 place-items-center rounded-full text-[0.7rem] font-black text-black"
            style={{ background: accent }}
          >
            {marker}
          </span>
          {title}
        </h3>
        <ul className="mt-5 space-y-3.5">
          {items.map((item, i) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="flex gap-3 text-[0.9rem] leading-relaxed text-haze"
            >
              <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full" style={{ background: accent }} />
              {item}
            </motion.li>
          ))}
        </ul>
      </div>
    </TiltCard>
  );
}

export function Mentor() {
  return (
    <Section id="mentor" eyebrow="04 — Open call" auroraColors={["#fbbf24", "#a78bfa"]}>
      <div className="relative overflow-hidden rounded-[2rem]">
        {/* Animated conic sheen behind the whole block */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-[-40%] -z-10 opacity-[0.18] blur-[110px]"
          style={{
            background:
              "conic-gradient(from 0deg, #fbbf24, #f472b6, #a78bfa, #22d3ee, #fbbf24)",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
        />

        <div className="glass glass-rim rounded-[2rem] px-6 py-12 sm:px-12 sm:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <span className="eyebrow">{mentor.eyebrow}</span>
            </Reveal>

            <h2 className="mt-5 font-display text-[clamp(2.2rem,7vw,4.8rem)] font-bold leading-[0.92] tracking-[-0.04em]">
              <RevealWords text="I'm looking for a" />{" "}
              <span className="text-gradient">
                <RevealWords text="mentor" delay={0.2} />
              </span>
            </h2>

            <Reveal delay={0.12}>
              <p className="mx-auto mt-6 max-w-[46ch] font-display text-[clamp(1.05rem,2.2vw,1.4rem)] font-medium leading-snug tracking-tight text-chalk/95">
                {mentor.lede}
              </p>
            </Reveal>

            <div className="mx-auto mt-6 max-w-[58ch] space-y-4">
              {mentor.body.map((p, i) => (
                <Reveal key={i} delay={0.16 + i * 0.07}>
                  <p className="text-[0.96rem] leading-[1.75] text-haze">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            <Reveal delay={0.1}>
              <List
                title="What I want to learn"
                items={mentor.wants}
                accent="#7dd3fc"
                marker="?"
              />
            </Reveal>
            <Reveal delay={0.18}>
              <List
                title="What I bring"
                items={mentor.offers}
                accent="#fbbf24"
                marker="!"
              />
            </Reveal>
          </div>

          <Reveal delay={0.24}>
            <div className="mt-12 flex flex-col items-center gap-4">
              <a
                href={mentor.cta.href}
                className="group relative overflow-hidden rounded-full bg-white px-9 py-4 font-display text-base font-bold text-black transition-transform hover:scale-[1.04]"
              >
                <span className="relative z-10">{mentor.cta.label}</span>
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-amber-200 via-pink-200 to-violet-200 transition-transform duration-500 group-hover:translate-x-0" />
              </a>
              <p className="font-mono text-[0.6rem] tracking-[0.2em] text-haze/60">
                NO PITCH DECK REQUIRED — JUST REPLY
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
