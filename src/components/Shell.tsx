"use client";

import { SmoothScroll } from "./SmoothScroll";
import { Nav } from "./Nav";
import { Loader } from "./ui/Loader";
import { GlassCursor } from "./ui/GlassCursor";
import { Hero } from "./sections/Hero";
import { Marquee } from "./sections/Marquee";
import { About } from "./sections/About";
import { Zo } from "./sections/Zo";
import { Projects } from "./sections/Projects";
import { Mentor } from "./sections/Mentor";
import { Contact } from "./sections/Contact";
import { SceneLayer } from "./three/SceneLayer";

export function Shell() {
  return (
    <SmoothScroll>
      <Loader />
      <GlassCursor />
      <Nav />

      {/* Fixed 3D layer. Everything below scrolls over it. */}
      <SceneLayer />

      {/* Readability scrim — keeps text legible over the aurora */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[1] bg-gradient-to-b from-void/10 via-void/55 to-void/88"
      />

      <main className="relative z-10">
        <Hero />
        <Marquee />
        <About />
        <Zo />
        <Projects />
        <Mentor />
        <Contact />
      </main>
    </SmoothScroll>
  );
}
