"use client";

import { site } from "@/content/site";

/** Infinite ticker. The list is doubled so the -50% translate loops seamlessly. */
export function Marquee() {
  const items = [...site.marquee, ...site.marquee];

  return (
    <div className="relative z-10 overflow-hidden border-y border-white/10 bg-white/[0.025] py-4 backdrop-blur-md">
      <div className="animate-marquee flex w-max items-center gap-8">
        {items.map((text, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="font-mono text-[0.72rem] tracking-[0.3em] text-haze/85 whitespace-nowrap">
              {text}
            </span>
            <span className="h-1 w-1 shrink-0 rotate-45 bg-gradient-to-br from-cyan-300 to-pink-400" />
          </span>
        ))}
      </div>
      {/* Fade the ends into the page */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-void to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-void to-transparent" />
    </div>
  );
}
