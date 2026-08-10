"use client";

import { contact, site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { Reveal, RevealWords } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";

export function Contact() {
  return (
    <>
      <Section id="contact" eyebrow="05 — Say hi" auroraColors={["#86efac", "#22d3ee"]}>
        <div className="text-center">
          <h2 className="font-display text-[clamp(3rem,13vw,9rem)] font-bold leading-[0.85] tracking-[-0.05em]">
            <span className="text-gradient">
              <RevealWords text={contact.heading} />
            </span>
          </h2>
          <Reveal delay={0.12}>
            <p className="mx-auto mt-6 max-w-[44ch] text-[1rem] leading-relaxed text-haze">
              {contact.lede}
            </p>
          </Reveal>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-3">
          {contact.cards.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.09}>
              <TiltCard
                href={c.href}
                intensity={10}
                glow={
                  ["#22d3ee", "#a78bfa", "#f472b6"][i % 3] === "#22d3ee"
                    ? ["#22d3ee", "#86efac"]
                    : ["#a78bfa", "#f472b6"]
                }
              >
                <div className="glass glass-rim flex h-full flex-col justify-between gap-6 rounded-3xl p-6">
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.24em] text-haze/70">
                    {c.label}
                  </span>
                  <span className="flex items-end justify-between gap-3">
                    <span className="font-display text-lg font-bold tracking-tight break-all">
                      {c.value}
                    </span>
                    <span
                      aria-hidden
                      className="shrink-0 text-haze/40 transition-all duration-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    >
                      ↗
                    </span>
                  </span>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <footer className="relative z-10 border-t border-white/10 px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-[78rem] flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="font-mono text-[0.62rem] tracking-[0.18em] text-haze/55">
            © {new Date().getFullYear()} {site.name.toUpperCase()} — BUILT WITH ZO COMPUTER
          </p>
          <div className="flex items-center gap-5">
            <a
              href={site.links.x}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[0.62rem] tracking-[0.18em] text-haze/70 transition-colors hover:text-white"
            >
              X
            </a>
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[0.62rem] tracking-[0.18em] text-haze/70 transition-colors hover:text-white"
            >
              GITHUB
            </a>
            <a
              href={site.links.email}
              className="font-mono text-[0.62rem] tracking-[0.18em] text-haze/70 transition-colors hover:text-white"
            >
              EMAIL
            </a>
            <a
              href="#top"
              className="font-mono text-[0.62rem] tracking-[0.18em] text-haze/70 transition-colors hover:text-white"
            >
              ↑ TOP
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
