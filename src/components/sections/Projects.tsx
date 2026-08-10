"use client";

import { projects } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { Reveal, RevealWords } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";

export function Projects() {
  return (
    <Section id="work" eyebrow="03 — Work" auroraColors={["#f9a8d4", "#818cf8"]}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-display text-[clamp(2.4rem,7vw,5rem)] font-bold leading-[0.9] tracking-[-0.04em]">
          <RevealWords text="Selected" />
          <br />
          <span className="text-gradient">
            <RevealWords text="builds" delay={0.1} />
          </span>
        </h2>
        <Reveal delay={0.15}>
          <p className="max-w-[34ch] text-[0.95rem] leading-relaxed text-haze">
            Things I&apos;ve shipped, broken, and rebuilt. Hover anything — the glass
            responds.
          </p>
        </Reveal>
      </div>

      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <li key={p.title}>
            <Reveal delay={(i % 3) * 0.09}>
              <TiltCard glow={p.colors} intensity={8} href={p.href}>
                <article className="glass glass-rim relative flex h-full min-h-[19rem] flex-col overflow-hidden rounded-3xl p-6">
                  {/* Colour wash unique to each project */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-[0.14] transition-opacity duration-500 group-hover:opacity-30"
                    style={{
                      background: `radial-gradient(120% 90% at 15% 0%, ${p.colors[0]}, transparent 60%), radial-gradient(110% 80% at 90% 100%, ${p.colors[1]}, transparent 62%)`,
                    }}
                  />

                  <header className="relative flex items-start justify-between gap-4">
                    <h3 className="font-display text-xl font-bold leading-tight tracking-tight sm:text-[1.35rem]">
                      {p.title}
                    </h3>
                    <span className="shrink-0 font-mono text-[0.62rem] tabular-nums tracking-wider text-haze/60">
                      {p.year}
                    </span>
                  </header>

                  {p.status && (
                    <span className="relative mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/8 px-2.5 py-1 ring-1 ring-inset ring-white/15">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: p.colors[0], boxShadow: `0 0 8px ${p.colors[0]}` }}
                      />
                      <span className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-haze">
                        {p.status}
                      </span>
                    </span>
                  )}

                  <p className="relative mt-4 flex-1 text-[0.88rem] leading-[1.7] text-haze">
                    {p.blurb}
                  </p>

                  <footer className="relative mt-5 flex flex-wrap items-center gap-1.5">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-white/6 px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-haze/85 ring-1 ring-inset ring-white/10"
                      >
                        {t}
                      </span>
                    ))}
                    {p.href && (
                      <span
                        aria-hidden
                        className="ml-auto text-haze/50 transition-all duration-400 group-hover:translate-x-1 group-hover:text-white"
                      >
                        ↗
                      </span>
                    )}
                  </footer>
                </article>
              </TiltCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
