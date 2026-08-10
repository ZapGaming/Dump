"use client";

import { about, site } from "@/content/site";
import { Reveal, RevealWords } from "@/components/ui/Reveal";
import { SkillConstellation } from "./SkillConstellation";
import { Section } from "@/components/ui/Section";

export function About() {
  return (
    <Section id="about" eyebrow="01 — Who" auroraColors={["#7dd3fc", "#a78bfa"]}>
      <div className="grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:items-start lg:gap-20">
        <div>
          <h2 className="font-display text-[clamp(2.4rem,6.5vw,4.6rem)] font-bold leading-[0.92] tracking-[-0.035em]">
            <RevealWords text="Hi, I'm" />{" "}
            <span className="text-gradient">
              <RevealWords text={site.nickname} delay={0.12} />
            </span>
          </h2>

          <div className="mt-8 max-w-[58ch] space-y-5">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.08 * i}>
                <p className="text-[1.01rem] leading-[1.75] text-haze">{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.25}>
            <dl className="mt-10 grid grid-cols-3 gap-3">
              {about.stats.map((s) => (
                <div
                  key={s.label}
                  className="glass glass-rim rounded-2xl px-4 py-5 text-center"
                >
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block font-display text-2xl font-bold tracking-tight text-gradient sm:text-3xl">
                      {s.value}
                    </span>
                    <span className="mt-1.5 block font-mono text-[0.56rem] uppercase leading-tight tracking-[0.18em] text-haze/70">
                      {s.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:sticky lg:top-28">
          <SkillConstellation />
        </Reveal>
      </div>
    </Section>
  );
}
