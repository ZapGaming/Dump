"use client";

import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  id: string;
  eyebrow?: string;
  children: ReactNode;
  /** Two colours for the ambient blobs behind this section */
  auroraColors?: [string, string];
  className?: string;
};

/** Shared section shell: consistent rhythm, eyebrow, and ambient lighting. */
export function Section({
  id,
  eyebrow,
  children,
  auroraColors = ["#a78bfa", "#22d3ee"],
  className = "",
}: Props) {
  return (
    <section
      id={id}
      className={`relative z-10 mx-auto w-full max-w-[78rem] scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32 ${className}`}
    >
      {/* Ambient lighting, tinted per section */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-visible">
        <div
          className="aurora animate-float-slow left-[-10%] top-[8%] h-[26rem] w-[26rem]"
          style={{ background: auroraColors[0] }}
        />
        <div
          className="aurora animate-float-slow right-[-8%] bottom-[10%] h-[22rem] w-[22rem]"
          style={{ background: auroraColors[1], animationDelay: "-8s" }}
        />
      </div>

      {eyebrow && (
        <Reveal>
          <div className="mb-8 flex items-center gap-4">
            <span className="eyebrow">{eyebrow}</span>
            <span className="h-px flex-1 bg-gradient-to-r from-white/25 to-transparent" />
          </div>
        </Reveal>
      )}

      {children}
    </section>
  );
}
